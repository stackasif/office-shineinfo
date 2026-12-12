"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";

export default function CreatorSupportPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    try {
      const token = firebaseUser ? await getIdToken() : null;
      const res = await fetch("/api/support", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ subject, description, role: "creator" }),
      });
      const result = await res.json();
      if (result.success) {
        setSubject("");
        setDescription("");
        setMessage("Support ticket submitted! Our team will respond shortly.");
      } else {
        setMessage(result.message || "Could not submit ticket.");
      }
    } catch {
      setMessage("Error submitting support ticket.");
    }
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Help &amp; Support</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Need assistance with verification, collaborations, or payouts? Send us a ticket.
        </p>
      </div>

      {message && (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] px-4 py-3 text-xs text-[#22201E]">
          {message}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-6"
      >
        <div>
          <label className="mb-1.5 block text-xs font-medium">Subject</label>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g., Verification status question"
            className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-sm outline-none focus:border-[#22201E]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium">Message</label>
          <textarea
            rows={4}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your issue..."
            className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-sm outline-none focus:border-[#22201E]"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#22201E] px-5 py-2.5 text-xs font-medium text-[#F1EFE6] hover:bg-[#3A3834]"
        >
          <Send size={14} /> Submit Ticket
        </button>
      </form>
    </div>
  );
}
