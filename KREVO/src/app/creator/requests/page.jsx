"use client";

import { useEffect, useState } from "react";
import { Check, X, CalendarDays } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";

export default function CreatorRequestsPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function loadRequests() {
    if (!firebaseUser) {
      setLoading(false);
      return;
    }
    try {
      const token = await getIdToken();
      const res = await fetch("/api/requests", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const result = await res.json();
        if (result.success) setRequests(result.data || []);
      }
    } catch (err) {
      console.error("Failed to load requests:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    Promise.resolve().then(() => loadRequests());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  async function respondToRequest(requestId, action) {
    setMessage("");
    const rejectionReason =
      action === "reject"
        ? window.prompt("Optional reason for declining this request:") || "Not available"
        : "";

    try {
      const token = await getIdToken();
      const res = await fetch(`/api/requests/${requestId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          creatorAction: action,
          rejectionReason,
        }),
      });
      const result = await res.json();
      setMessage(result.message || "Response recorded.");
      loadRequests();
    } catch {
      setMessage("Unable to submit response.");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Collaboration Requests</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Review campaign requests coordinated by KREVO Admin and accept or decline.
        </p>
      </div>

      {message && (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] px-4 py-3 text-xs text-[#22201E]">
          {message}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-8 text-xs text-[#777368]">
          Loading requests...
        </div>
      ) : requests.length === 0 ? (
        <div className="rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-10 text-center text-xs text-[#777368]">
          No collaboration requests received yet.
        </div>
      ) : (
        <div className="space-y-4">
          {requests.map((req) => (
            <div
              key={req._id}
              className="rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-5"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <span className="rounded-full bg-[#ECEAE2] px-2.5 py-1 text-[11px] font-medium text-[#22201E]">
                    {req.status}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-[#22201E]">
                    {req.campaignTitle || req.selectedService?.name || "Campaign Request"}
                  </h3>
                  <p className="mt-1 text-xs text-[#777368]">
                    Brand: {req.brandName || "Brand Partner"} • Service:{" "}
                    {req.selectedService?.name}
                  </p>
                  {req.campaignBrief && (
                    <p className="mt-2 text-xs text-[#22201E]">{req.campaignBrief}</p>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs text-[#777368]">
                  <CalendarDays size={14} />
                  <span>
                    {req.requestedDeadline
                      ? new Date(req.requestedDeadline).toLocaleDateString("en-IN")
                      : "Flexible deadline"}
                  </span>
                </div>
              </div>

              {(req.status === "New" || req.status === "Under Review") && (
                <p className="mt-4 border-t border-[#E3E0D5] pt-3 text-[11px] text-[#777368]">
                  Pending KREVO Admin review before you can accept or decline.
                </p>
              )}

              {(req.status === "Awaiting Creator Response" ||
                req.status === "Approved for Coordination") && (
                <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E3E0D5] pt-4">
                  <button
                    type="button"
                    onClick={() => respondToRequest(req._id, "accept")}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#39734D] px-3.5 py-2 text-xs font-medium text-white hover:opacity-90"
                  >
                    <Check size={14} /> Accept &amp; Start Collaboration
                  </button>
                  <button
                    type="button"
                    onClick={() => respondToRequest(req._id, "reject")}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#B34D45]/40 bg-[#B34D45]/10 px-3.5 py-2 text-xs font-medium text-[#B34D45] hover:bg-[#B34D45]/20"
                  >
                    <X size={14} /> Decline
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
