"use client";

import { useState } from "react";
import { Save } from "lucide-react";

export default function AdminSettingsPage() {
  const [marketplaceName, setMarketplaceName] = useState("KREVO");
  const [supportEmail, setSupportEmail] = useState("support@krevo.in");
  const [razorpayMode] = useState("Test Mode");
  const [message, setMessage] = useState("");

  function handleSave(event) {
    event.preventDefault();
    setMessage("Platform settings saved.");
  }

  return (
    <div className="max-w-2xl space-y-6 pb-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Platform Settings</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Configure core marketplace settings and payment mode status.
        </p>
      </div>

      {message && (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] px-4 py-3 text-xs text-[#39734D]">
          {message}
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-6"
      >
        <div>
          <label className="mb-1.5 block text-xs font-medium">Marketplace Name</label>
          <input
            type="text"
            value={marketplaceName}
            onChange={(e) => setMarketplaceName(e.target.value)}
            className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-sm outline-none focus:border-[#22201E]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium">Support Email</label>
          <input
            type="email"
            value={supportEmail}
            onChange={(e) => setSupportEmail(e.target.value)}
            className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-sm outline-none focus:border-[#22201E]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium">Razorpay Environment</label>
          <input
            type="text"
            disabled
            value={razorpayMode}
            className="w-full rounded-lg border border-[#D4D0C3] bg-[#E3E0D5] px-3 py-2 text-sm text-[#777368]"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#22201E] px-5 py-2.5 text-xs font-medium text-[#F1EFE6]"
        >
          <Save size={14} /> Save Settings
        </button>
      </form>
    </div>
  );
}
