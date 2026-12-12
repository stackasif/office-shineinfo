"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, XCircle, ShieldCheck } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";

export default function AdminCreatorVerificationPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function loadVerifications() {
    setLoading(true);
    try {
      const token = firebaseUser ? await getIdToken() : null;
      const res = await fetch("/api/verification?type=creator", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.ok) {
        const result = await res.json();
        if (result.success) setRequests(result.data || []);
      }
    } catch (err) {
      console.error("Failed to load creator verifications:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    Promise.resolve().then(() => loadVerifications());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  async function handleDecision(id, status) {
    setMessage("");
    try {
      const token = firebaseUser ? await getIdToken() : null;
      const res = await fetch("/api/verification", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ id, status }),
      });
      const result = await res.json();
      setMessage(result.message || `Updated to ${status}.`);
      loadVerifications();
    } catch {
      setMessage("Failed to update verification.");
    }
  }

  return (
    <div className="space-y-6 pb-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Creator Verification</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Review creator identity and social profile verification requests.
        </p>
      </div>

      {message && (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] px-4 py-3 text-xs text-[#22201E]">
          {message}
        </div>
      )}

      {loading ? (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-8 text-xs text-[#777368]">
          Loading verification queue...
        </div>
      ) : requests.length === 0 ? (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-10 text-center">
          <ShieldCheck size={28} className="mx-auto text-[#777368]" />
          <p className="mt-2 text-xs text-[#777368]">
            No pending creator verification requests.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {requests.map((item) => (
            <div
              key={item._id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-sm font-semibold text-[#22201E]">
                  {item.applicantName || "Creator"} ({item.status})
                </p>
                <p className="mt-1 text-xs text-[#777368]">
                  {item.instagramUrl || item.notes || "Submitted for review"}
                </p>
              </div>
              {item.status === "Pending" && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleDecision(item._id, "Verified")}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#39734D] px-3 py-1.5 text-xs font-medium text-white"
                  >
                    <CheckCircle2 size={14} /> Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDecision(item._id, "Rejected")}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#B34D45] px-3 py-1.5 text-xs font-medium text-white"
                  >
                    <XCircle size={14} /> Reject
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
