// ==========================================
// KREVO - Razorpay Configuration (STRICTLY TEST MODE)
// ==========================================

import crypto from "crypto";
import Razorpay from "razorpay";

export function isRazorpayConfigured() {
  return Boolean(
    process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
  );
}

export function getRazorpayClient() {
  if (!isRazorpayConfigured()) {
    throw new Error(
      "Razorpay Test Mode keys are not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to .env.local."
    );
  }

  // Safety guard: ensure live keys are never accidentally used without explicit approval
  if (!process.env.RAZORPAY_KEY_ID.startsWith("rzp_test_")) {
    throw new Error(
      "Safety check: Only Razorpay Test Mode keys (rzp_test_...) are permitted at this stage."
    );
  }

  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
}

export function verifyRazorpaySignature({ orderId, paymentId, signature }) {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return false;

  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  return expected === signature;
}

export function verifyRazorpayWebhookSignature(rawBody, signature) {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!webhookSecret || !signature) return false;

  const expected = crypto
    .createHmac("sha256", webhookSecret)
    .update(rawBody)
    .digest("hex");

  return expected === signature;
}
