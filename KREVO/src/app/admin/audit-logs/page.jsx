"use client";

import { useEffect, useState } from "react";
import { ClipboardList } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";

export default function AdminAuditLogsPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const token = firebaseUser ? await getIdToken() : null;
        const res = await fetch("/api/admin/audit-logs", {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        if (res.ok) {
          const result = await res.json();
          if (result.success) setLogs(result.data || []);
        }
      } catch (err) {
        console.error("Failed to load audit logs:", err);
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
        <h2 className="text-2xl font-semibold text-[#22201E]">Audit Logs</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Track important administrative actions and status changes.
        </p>
      </div>

      {loading ? (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-8 text-xs text-[#777368]">
          Loading audit logs...
        </div>
      ) : logs.length === 0 ? (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-10 text-center">
          <ClipboardList size={28} className="mx-auto text-[#777368]" />
          <p className="mt-2 text-xs text-[#777368]">No audit log entries recorded yet.</p>
        </div>
      ) : (
        <div className="divide-y divide-[#D4D0C3] rounded-xl border border-[#D4D0C3] bg-[#F1EFE6]">
          {logs.map((log) => (
            <div key={log._id} className="flex items-center justify-between px-4 py-3 text-xs">
              <div>
                <p className="font-medium text-[#22201E]">{log.action}</p>
                <p className="text-[#777368]">{log.details}</p>
              </div>
              <span className="text-[11px] text-[#969184]">
                {new Date(log.createdAt).toLocaleString("en-IN")}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
