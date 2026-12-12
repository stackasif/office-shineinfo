import { ok, fail } from "@/lib/api-response";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { getRazorpayClient, isRazorpayConfigured } from "@/lib/razorpay";
import Collaboration from "@/models/Collaboration";
import Payment from "@/models/Payment";
import { ROLES, PAYMENT_STATUS } from "@/constants";

export async function POST(request) {
  try {
    const user = await requireRole(request, [ROLES.BRAND]);
    const body = await request.json();
    await connectDB();

    const collab = await Collaboration.findById(body.collaborationId).lean();
    if (!collab || String(collab.brandUserId) !== String(user._id)) {
      return fail("Collaboration not found.", 404);
    }

    const amountInRupees = Number(body.amount || collab.budget || 1000);
    if (amountInRupees <= 0) {
      return fail("Invalid payment amount.", 400);
    }

    // Use Razorpay Test Mode if keys are configured, otherwise Demo Payment Mode
    if (isRazorpayConfigured()) {
      const razorpay = getRazorpayClient();
      const order = await razorpay.orders.create({
        amount: Math.round(amountInRupees * 100),
        currency: "INR",
        receipt: `krv_${String(collab._id).slice(-8)}`,
      });

      await Payment.create({
        collaborationId: collab._id,
        brandUserId: user._id,
        creatorId: collab.creatorId,
        razorpayOrderId: order.id,
        amount: amountInRupees,
        currency: "INR",
        status: PAYMENT_STATUS.CREATED,
        isTestMode: true,
      });

      return ok(
        {
          mode: "razorpay_test",
          orderId: order.id,
          amount: amountInRupees,
          currency: "INR",
          keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID,
        },
        "Razorpay Test Mode order created.",
        201
      );
    }

    // Demo Payment Mode (no Razorpay keys required)
    const demoOrderId = `demo_order_${Date.now().toString(36).toUpperCase()}`;

    await Payment.create({
      collaborationId: collab._id,
      brandUserId: user._id,
      creatorId: collab.creatorId,
      razorpayOrderId: demoOrderId,
      amount: amountInRupees,
      currency: "INR",
      status: PAYMENT_STATUS.CREATED,
      isTestMode: true,
    });

    return ok(
      {
        mode: "demo",
        orderId: demoOrderId,
        amount: amountInRupees,
        currency: "INR",
      },
      "Demo payment order created.",
      201
    );
  } catch (error) {
    return fail(error.message || "Failed to create payment order.", error.statusCode || 500);
  }
}
