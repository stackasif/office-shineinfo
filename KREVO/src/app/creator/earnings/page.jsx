"use client";

import { useEffect, useState } from "react";
import { Wallet, Info } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";

export default function CreatorEarningsPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    async function loadPayments() {
      if (!firebaseUser) return;
      try {
        const token = await getIdToken();
        const res = await fetch("/api/payments/history", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const result = await res.json();
          if (result.success) setPayments(result.data || []);
        }
      } catch (err) {
        console.error("Failed to load payment history:", err);
      }
    }
    loadPayments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  const totalEarned = payments
    .filter((p) => p.status === "captured")
    .reduce((sum, p) => sum + (p.amount || 0), 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Earnings &amp; Payouts</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Track collaboration payments (Razorpay Test Mode).
        </p>
      </div>

      <div className="flex items-start gap-2.5 rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-4 text-xs text-[#777368]">
        <Info size={16} className="mt-0.5 shrink-0 text-[#22201E]" />
        <span>
          Payments are currently running in <strong>Razorpay Test Mode</strong>. No real money is processed.
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-6">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#777368]">Total Captured (Test Mode)</p>
            <Wallet size={18} className="text-[#777368]" />
          </div>
          <p className="mt-3 text-2xl font-semibold text-[#22201E]">
            ₹{totalEarned.toLocaleString("en-IN")}
          </p>
        </div>

        <div className="rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-6">
          <p className="text-xs text-[#777368]">Total Transactions</p>
          <p className="mt-3 text-2xl font-semibold text-[#22201E]">{payments.length}</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6]">
        <div className="border-b border-[#D4D0C3] px-5 py-4">
          <h3 className="text-sm font-semibold text-[#22201E]">Transaction History</h3>
        </div>
        {payments.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#777368]">
            No payment records found yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#D4D0C3] bg-[#ECEAE2] text-[#777368]">
                <tr>
                  <th className="px-4 py-3 font-medium">Order ID</th>
                  <th className="px-4 py-3 font-medium">Amount</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E0D5]">
                {payments.map((payment) => (
                  <tr key={payment._id}>
                    <td className="px-4 py-3 font-mono">{payment.razorpayOrderId}</td>
                    <td className="px-4 py-3 font-medium">
                      ₹{Number(payment.amount).toLocaleString("en-IN")}
                    </td>
                    <td className="px-4 py-3 capitalize">{payment.status}</td>
                    <td className="px-4 py-3 text-[#777368]">
                      {new Date(payment.createdAt).toLocaleDateString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
