"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";

export default function AdminDisputesPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [disputes, setDisputes] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadDisputes() {
    setLoading(true);
    try {
      const token = firebaseUser ? await getIdToken() : null;
      const res = await fetch("/api/admin/disputes", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.ok) {
        const result = await res.json();
        if (result.success) setDisputes(result.data || []);
      }
    } catch (err) {
      console.error("Failed to load disputes:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    Promise.resolve().then(() => loadDisputes());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  async function resolveDispute(id) {
    try {
      const token = firebaseUser ? await getIdToken() : null;
      await fetch("/api/admin/disputes", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ id, status: "Resolved" }),
      });
      loadDisputes();
    } catch (err) {
      console.error("Resolve dispute failed:", err);
    }
  }

  return (
    <div className="space-y-6 pb-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Disputes &amp; Issues</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Mediate and resolve campaign or deliverable issues reported by users.
        </p>
      </div>

      {loading ? (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-8 text-xs text-[#777368]">
          Loading disputes...
        </div>
      ) : disputes.length === 0 ? (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-10 text-center">
          <AlertTriangle size={28} className="mx-auto text-[#777368]" />
          <p className="mt-2 text-xs text-[#777368]">No open disputes right now.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {disputes.map((d) => (
            <div
              key={d._id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-sm font-semibold text-[#22201E]">
                  {d.title} ({d.status})
                </p>
                <p className="mt-1 text-xs text-[#777368]">{d.description}</p>
              </div>
              {d.status !== "Resolved" && (
                <button
                  type="button"
                  onClick={() => resolveDispute(d._id)}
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
