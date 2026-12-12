"use client";

import { useEffect, useState } from "react";
import { Send, CalendarDays } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";

export default function CreatorCollaborationsPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [collaborations, setCollaborations] = useState([]);
  const [deliverableUrls, setDeliverableUrls] = useState({});
  const [message, setMessage] = useState("");

  async function loadCollaborations() {
    if (!firebaseUser) return;
    try {
      const token = await getIdToken();
      const res = await fetch("/api/collaborations", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const result = await res.json();
        if (result.success) setCollaborations(result.data || []);
      }
    } catch (err) {
      console.error("Failed to load collaborations:", err);
    }
  }

  useEffect(() => {
    Promise.resolve().then(() => loadCollaborations());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  async function submitDeliverable(collabId) {
    const url = deliverableUrls[collabId]?.trim();
    if (!url) return;
    setMessage("");
    try {
      const token = await getIdToken();
      const res = await fetch(`/api/collaborations/${collabId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: "Deliverables Submitted",
          submittedContentUrl: url,
        }),
      });
      const result = await res.json();
      setMessage(result.message || "Deliverable submitted.");
      loadCollaborations();
    } catch {
      setMessage("Error submitting deliverable.");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Active Collaborations</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Track ongoing brand campaigns and submit final deliverables.
        </p>
      </div>

      {message && (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] px-4 py-3 text-xs text-[#22201E]">
          {message}
        </div>
      )}

      {collaborations.length === 0 ? (
        <div className="rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-10 text-center text-xs text-[#777368]">
          No active collaborations yet.
        </div>
      ) : (
        <div className="space-y-4">
          {collaborations.map((collab) => (
            <div
              key={collab._id}
              className="rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-5"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <span className="rounded-full bg-[#ECEAE2] px-2.5 py-1 text-[11px] font-medium text-[#22201E]">
                    {collab.status}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-[#22201E]">
                    {collab.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#777368]">
                    Deliverables: {collab.deliverables || "As per brief"}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs text-[#777368]">
                  <CalendarDays size={14} />
                  {collab.deadline
                    ? new Date(collab.deadline).toLocaleDateString("en-IN")
                    : "Flexible"}
                </span>
              </div>

              {collab.status !== "Completed" && (
                <div className="mt-4 flex flex-col gap-2 border-t border-[#E3E0D5] pt-4 sm:flex-row">
                  <input
                    type="url"
                    value={deliverableUrls[collab._id] || ""}
                    onChange={(e) =>
                      setDeliverableUrls((prev) => ({
                        ...prev,
                        [collab._id]: e.target.value,
                      }))
                    }
                    placeholder="Paste deliverable link (Google Drive / Cloudinary URL)"
                    className="flex-1 rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-xs outline-none focus:border-[#22201E]"
                  />
                  <button
                    type="button"
                    onClick={() => submitDeliverable(collab._id)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#22201E] px-4 py-2 text-xs font-medium text-[#F1EFE6] hover:bg-[#3A3834]"
                  >
                    <Send size={14} /> Submit Deliverable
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
