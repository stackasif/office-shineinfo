import { ok, fail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Notification from "@/models/Notification";

export async function GET(request) {
  try {
    const user = await requireAuth(request);
    await connectDB();

    const notifications = await Notification.find({ recipientUserId: user._id })
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();

    const unreadCount = notifications.filter((n) => !n.isRead).length;
    return ok({ notifications, unreadCount }, "Notifications retrieved.");
  } catch (error) {
    return fail(error.message || "Failed to load notifications.", error.statusCode || 500);
  }
}

export async function PATCH(request) {
  try {
    const user = await requireAuth(request);
    const body = await request.json();
    await connectDB();

    if (body.markAll) {
      await Notification.updateMany(
        { recipientUserId: user._id, isRead: false },
        { $set: { isRead: true } }
      );
    } else if (body.id) {
      await Notification.updateOne(
        { _id: body.id, recipientUserId: user._id },
        { $set: { isRead: true } }
      );
    }

    return ok(null, "Notifications marked as read.");
  } catch (error) {
    return fail(error.message || "Failed to update notifications.", error.statusCode || 500);
  }
}
