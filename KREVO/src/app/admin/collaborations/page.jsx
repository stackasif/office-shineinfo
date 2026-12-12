"use client";

import { useEffect, useState } from "react";
import { Handshake } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";

export default function AdminCollaborationsPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [collaborations, setCollaborations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const token = firebaseUser ? await getIdToken() : null;
        const res = await fetch("/api/collaborations", {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        if (res.ok) {
          const result = await res.json();
          if (result.success) setCollaborations(result.data || []);
        }
      } catch (err) {
        console.error("Failed to load collaborations:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  return (
    <div className="space-y-6 pb-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Collaborations</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Monitor ongoing and completed brand-creator collaborations.
        </p>
      </div>

      {loading ? (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-8 text-xs text-[#777368]">
          Loading collaborations...
        </div>
      ) : collaborations.length === 0 ? (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-10 text-center">
          <Handshake size={28} className="mx-auto text-[#777368]" />
          <p className="mt-2 text-xs text-[#777368]">No collaborations recorded yet.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-[#D4D0C3] bg-[#F1EFE6]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#D4D0C3] bg-[#E3E0D5] text-[#777368]">
                <tr>
                  <th className="px-4 py-3 font-medium">Campaign</th>
                  <th className="px-4 py-3 font-medium">Brand</th>
                  <th className="px-4 py-3 font-medium">Creator</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Deadline</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D4D0C3]">
                {collaborations.map((c) => (
                  <tr key={c._id}>
                    <td className="px-4 py-3 font-medium text-[#22201E]">{c.title}</td>
                    <td className="px-4 py-3 text-[#777368]">{c.brandName || "—"}</td>
                    <td className="px-4 py-3 text-[#777368]">{c.creatorName || "—"}</td>
                    <td className="px-4 py-3">{c.status}</td>
                    <td className="px-4 py-3 text-[#777368]">
                      {c.deadline
                        ? new Date(c.deadline).toLocaleDateString("en-IN")
                        : "Flexible"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
