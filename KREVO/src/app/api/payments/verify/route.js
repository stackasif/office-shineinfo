import { ok, fail } from "@/lib/api-response";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { isRazorpayConfigured, verifyRazorpaySignature } from "@/lib/razorpay";
import Payment from "@/models/Payment";
import Notification from "@/models/Notification";
import Creator from "@/models/Creator";
import { ROLES, PAYMENT_STATUS } from "@/constants";

export async function POST(request) {
  try {
    const user = await requireRole(request, [ROLES.BRAND]);
    const { orderId, paymentId, signature, mode } = await request.json();

    if (!orderId) {
      return fail("Order ID is required.", 400);
    }

    const isDemoOrder = mode === "demo" || orderId.startsWith("demo_order_");

    if (!isDemoOrder && isRazorpayConfigured()) {
      if (!paymentId || !signature) {
        return fail("Missing payment verification parameters.", 400);
      }
      const isValid = verifyRazorpaySignature({ orderId, paymentId, signature });
      if (!isValid) {
        return fail("Invalid Razorpay payment signature.", 400);
      }
    }

    await connectDB();
    const finalPaymentId =
      paymentId || `demo_pay_${Date.now().toString(36).toUpperCase()}`;

    const payment = await Payment.findOneAndUpdate(
      { razorpayOrderId: orderId, brandUserId: user._id },
      {
        $set: {
          razorpayPaymentId: finalPaymentId,
          status: PAYMENT_STATUS.CAPTURED,
        },
      },
      { new: true }
    ).lean();

    if (!payment) {
      return fail("Payment record not found.", 404);
    }

    // Notify creator if they have a linked user account
    const creator = await Creator.findById(payment.creatorId).lean();
    if (creator?.userId) {
      await Notification.create({
        recipientUserId: creator.userId,
        title: "Payment Recorded (Demo)",
        message: `₹${Number(payment.amount).toLocaleString("en-IN")} payment was completed in Demo Mode.`,
        type: "payment",
        relatedEntityId: String(payment._id),
      });
    }

    return ok(payment, "Payment completed successfully (Demo Mode).");
  } catch (error) {
    return fail(error.message || "Payment verification failed.", error.statusCode || 500);
  }
}
