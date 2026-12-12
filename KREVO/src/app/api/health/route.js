import { ok } from "@/lib/api-response";
import { connectDB } from "@/lib/mongodb";
import { isFirebaseAdminConfigured } from "@/lib/firebase-admin";
import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { isRazorpayConfigured } from "@/lib/razorpay";

export async function GET() {
  let dbStatus = "not_configured";
  if (process.env.MONGODB_URI) {
    try {
      await connectDB();
      dbStatus = "connected";
    } catch (err) {
      dbStatus = `error: ${err.message}`;
    }
  }

  return ok(
    {
      database: dbStatus,
      firebaseAdmin: isFirebaseAdminConfigured() ? "configured" : "not_configured",
      cloudinary: isCloudinaryConfigured() ? "configured" : "not_configured",
      razorpayTestMode: isRazorpayConfigured() ? "configured" : "not_configured",
    },
    "KREVO API health check"
  );
}
