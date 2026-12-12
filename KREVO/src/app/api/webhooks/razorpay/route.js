import { ok, fail } from "@/lib/api-response";
import { connectDB } from "@/lib/mongodb";
import { verifyRazorpayWebhookSignature } from "@/lib/razorpay";
import Payment from "@/models/Payment";
import { PAYMENT_STATUS } from "@/constants";

export async function POST(request) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get("x-razorpay-signature");

    if (!verifyRazorpayWebhookSignature(rawBody, signature)) {
      return fail("Invalid webhook signature.", 401);
    }

    const payload = JSON.parse(rawBody);
    const eventId = request.headers.get("x-razorpay-event-id") || `${payload.event}_${Date.now()}`;
    const paymentEntity = payload.payload?.payment?.entity;

    if (!paymentEntity?.order_id) {
      return ok(null, "Webhook acknowledged.");
    }

    await connectDB();
    const existing = await Payment.findOne({ razorpayOrderId: paymentEntity.order_id });
    if (!existing) {
      return ok(null, "Order not tracked locally.");
    }

    // Idempotency check
    if (existing.webhookProcessedEvents.includes(eventId)) {
      return ok(null, "Webhook event already processed.");
    }

    if (payload.event === "payment.captured") {
      existing.status = PAYMENT_STATUS.CAPTURED;
      existing.razorpayPaymentId = paymentEntity.id;
    } else if (payload.event === "payment.failed") {
      existing.status = PAYMENT_STATUS.FAILED;
    } else if (payload.event === "refund.processed") {
      existing.status = PAYMENT_STATUS.REFUNDED;
    }

    existing.webhookProcessedEvents.push(eventId);
    await existing.save();

    return ok(null, "Webhook processed.");
  } catch (error) {
    return fail(error.message || "Webhook processing failed.", 500);
  }
}
