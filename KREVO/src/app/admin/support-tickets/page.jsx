"use client";

import { useEffect, useState } from "react";
import { Headset, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";

export default function AdminSupportTicketsPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadTickets() {
    setLoading(true);
    try {
      const token = firebaseUser ? await getIdToken() : null;
      const res = await fetch("/api/support", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.ok) {
        const result = await res.json();
        if (result.success) setTickets(result.data || []);
      }
    } catch (err) {
      console.error("Failed to load tickets:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    Promise.resolve().then(() => loadTickets());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  async function updateTicketStatus(id, status) {
    try {
      const token = firebaseUser ? await getIdToken() : null;
      await fetch("/api/support", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ id, status }),
      });
      loadTickets();
    } catch (err) {
      console.error("Failed to update ticket:", err);
    }
  }

  return (
    <div className="space-y-6 pb-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Support Tickets</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Respond to help requests submitted by Brands and Creators.
        </p>
      </div>

      {loading ? (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-8 text-xs text-[#777368]">
          Loading support tickets...
        </div>
      ) : tickets.length === 0 ? (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-10 text-center">
          <Headset size={28} className="mx-auto text-[#777368]" />
          <p className="mt-2 text-xs text-[#777368]">No support tickets yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tickets.map((ticket) => (
            <div
              key={ticket._id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-sm font-semibold text-[#22201E]">
                  {ticket.subject}{" "}
                  <span className="ml-2 rounded-full bg-[#E3E0D5] px-2 py-0.5 text-[10px] font-medium">
                    {ticket.status}
                  </span>
                </p>
                <p className="mt-1 text-xs text-[#777368]">{ticket.description}</p>
              </div>
              {ticket.status !== "Resolved" && (
                <button
                  type="button"
                  onClick={() => updateTicketStatus(ticket._id, "Resolved")}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#39734D] px-3 py-1.5 text-xs font-medium text-white"
                >
                  <CheckCircle2 size={14} /> Mark Resolved
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
