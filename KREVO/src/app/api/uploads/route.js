import { ok, fail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { getCloudinary } from "@/lib/cloudinary";
import { UPLOAD_LIMITS } from "@/constants";

export async function POST(request) {
  try {
    await requireAuth(request);

    const formData = await request.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") || "krevo/uploads");

    if (!file || typeof file.arrayBuffer !== "function") {
      return fail("No file provided.", 400);
    }

    const isImage = UPLOAD_LIMITS.ALLOWED_IMAGE_TYPES.includes(file.type);
    const isVideo = UPLOAD_LIMITS.ALLOWED_VIDEO_TYPES.includes(file.type);

    if (!isImage && !isVideo) {
      return fail("Unsupported file type. Upload JPG, PNG, WEBP, MP4, MOV, or WEBM.", 400);
    }

    const maxSize = isVideo
      ? UPLOAD_LIMITS.MAX_VIDEO_SIZE_BYTES
      : UPLOAD_LIMITS.MAX_IMAGE_SIZE_BYTES;

    if (file.size > maxSize) {
      return fail(
        `File too large. Max allowed size is ${isVideo ? "50MB" : "5MB"}.`,
        400
      );
    }

    const cloudinary = getCloudinary();
    const buffer = Buffer.from(await file.arrayBuffer());

    const uploaded = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: isVideo ? "video" : "image",
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      stream.end(buffer);
    });

    return ok(
      {
        url: uploaded.secure_url,
        publicId: uploaded.public_id,
        resourceType: uploaded.resource_type,
      },
      "File uploaded successfully.",
      201
    );
  } catch (error) {
    return fail(error.message || "File upload failed.", error.statusCode || 500);
  }
}
