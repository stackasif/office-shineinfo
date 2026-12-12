"use client";

import { useState } from "react";
import { X, CreditCard, Smartphone, Building2, CheckCircle2, ShieldCheck } from "lucide-react";

const METHODS = [
  { id: "upi", label: "UPI (Demo)", desc: "Google Pay, PhonePe, Paytm", icon: Smartphone },
  { id: "card", label: "Card (Demo)", desc: "Visa, Mastercard, RuPay", icon: CreditCard },
  { id: "netbanking", label: "Netbanking (Demo)", desc: "HDFC, ICICI, SBI", icon: Building2 },
];

export default function DemoPaymentModal({ collaboration, getIdToken, onClose, onSuccess }) {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState(String(collaboration.budget || 5000));
  const [method, setMethod] = useState("upi");
  const [upiId, setUpiId] = useState("brand@demo");
  const [orderId, setOrderId] = useState("");
  const [paymentId, setPaymentId] = useState("");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  async function handleCreateOrder(event) {
    event.preventDefault();
    setError("");
    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0) {
      setError("Please enter a valid amount greater than ₹0.");
      return;
    }

    setProcessing(true);
    try {
      const token = await getIdToken();
      const res = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          collaborationId: collaboration._id,
          amount: numericAmount,
        }),
      });
      const result = await res.json();
      if (!res.ok || !result.success) {
        setError(result.message || "Could not start demo payment.");
        return;
      }
      setOrderId(result.data.orderId);
      setStep(2);
    } catch {
      setError("Network error while creating payment order.");
    } finally {
      setProcessing(false);
    }
  }

  async function handleConfirmPayment() {
    setError("");
    setProcessing(true);
    try {
      const token = await getIdToken();
      const res = await fetch("/api/payments/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          orderId,
          mode: "demo",
        }),
      });
      const result = await res.json();
      if (!res.ok || !result.success) {
        setError(result.message || "Could not complete demo payment.");
        return;
      }
      setPaymentId(result.data.razorpayPaymentId || "demo_pay");
      setStep(3);
      if (onSuccess) onSuccess(result.data);
    } catch {
      setError("Network error while confirming demo payment.");
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] text-[#22201E] shadow-xl">
        <div className="flex items-center justify-between border-b border-[#D4D0C3] bg-[#ECEAE2] px-5 py-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#777368]">
              Demo Checkout • Step {step} of 3
            </p>
            <h3 className="text-sm font-semibold text-[#22201E]">
              {collaboration.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#777368] hover:bg-[#D4D0C3]/40"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5">
          {error && (
            <div className="mb-4 rounded-xl border border-[#B34D45]/30 bg-[#B34D45]/10 px-3 py-2 text-xs text-[#B34D45]">
              {error}
            </div>
          )}

          {step === 1 && (
            <form onSubmit={handleCreateOrder} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#22201E]">
                  Enter Payment Amount (₹ INR)
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3.5 py-2.5 text-base font-semibold text-[#22201E] outline-none focus:border-[#22201E]"
                />
                <p className="mt-1 text-[11px] text-[#777368]">
                  Creator: {collaboration.creatorName || "Assigned Creator"}
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-xl bg-[#ECEAE2] p-3 text-[11px] text-[#777368]">
                <ShieldCheck size={16} className="shrink-0 text-[#39734D]" />
                <span>
                  Demo Payment Mode: No real money will be charged.
                </span>
              </div>

              <button
                type="submit"
                disabled={processing}
                className="w-full rounded-lg bg-[#22201E] py-2.5 text-xs font-medium text-[#F1EFE6] hover:bg-[#3A3834] disabled:opacity-60"
              >
                {processing ? "Creating Order..." : "Continue to Payment Method"}
              </button>
            </form>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-xl bg-[#ECEAE2] px-4 py-3">
                <span className="text-xs text-[#777368]">Payable Amount</span>
                <span className="text-base font-semibold text-[#22201E]">
                  ₹{Number(amount).toLocaleString("en-IN")}
                </span>
              </div>

              <div className="space-y-2">
                {METHODS.map((item) => {
                  const Icon = item.icon;
                  const active = method === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMethod(item.id)}
                      className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                        active
                          ? "border-[#22201E] bg-[#ECEAE2]"
                          : "border-[#D4D0C3] bg-[#F7F6F0]"
                      }`}
                    >
                      <Icon size={18} className="text-[#22201E]" />
                      <div>
                        <p className="text-xs font-semibold text-[#22201E]">{item.label}</p>
                        <p className="text-[11px] text-[#777368]">{item.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {method === "upi" && (
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-[#777368]">
                    Demo UPI ID
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-xs outline-none focus:border-[#22201E]"
                  />
                </div>
              )}

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/3 rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] py-2.5 text-xs font-medium text-[#22201E]"
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={processing}
                  onClick={handleConfirmPayment}
                  className="w-2/3 rounded-lg bg-[#39734D] py-2.5 text-xs font-medium text-white hover:opacity-90 disabled:opacity-60"
                >
                  {processing ? "Processing..." : `Pay ₹${Number(amount).toLocaleString("en-IN")} (Demo)`}
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 py-2 text-center">
              <CheckCircle2 size={36} className="mx-auto text-[#39734D]" />
              <div>
                <h4 className="text-base font-semibold text-[#22201E]">
                  Demo Payment Successful!
                </h4>
                <p className="mt-1 text-xs text-[#777368]">
                  ₹{Number(amount).toLocaleString("en-IN")} recorded in your payment history.
                </p>
              </div>

              <div className="rounded-xl border border-[#D4D0C3] bg-[#F7F6F0] p-3 text-left text-[11px] text-[#777368]">
                <p>
                  Order ID: <span className="font-mono text-[#22201E]">{orderId}</span>
                </p>
                <p className="mt-1">
                  Payment ID: <span className="font-mono text-[#22201E]">{paymentId}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-lg bg-[#22201E] py-2.5 text-xs font-medium text-[#F1EFE6]"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
