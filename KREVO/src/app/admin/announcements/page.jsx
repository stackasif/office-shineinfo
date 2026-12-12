"use client";

import { useEffect, useState } from "react";
import { Megaphone, Plus } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";

export default function AdminAnnouncementsPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [announcements, setAnnouncements] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [audience, setAudience] = useState("all");
  const [message, setMessage] = useState("");

  async function loadAnnouncements() {
    try {
      const token = firebaseUser ? await getIdToken() : null;
      const res = await fetch("/api/admin/announcements", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.ok) {
        const result = await res.json();
        if (result.success) setAnnouncements(result.data || []);
      }
    } catch (err) {
      console.error("Failed to load announcements:", err);
    }
  }

  useEffect(() => {
    Promise.resolve().then(() => loadAnnouncements());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  async function handleCreate(event) {
    event.preventDefault();
    setMessage("");
    try {
      const token = firebaseUser ? await getIdToken() : null;
      const res = await fetch("/api/admin/announcements", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ title, body, audience }),
      });
      const result = await res.json();
      if (result.success) {
        setTitle("");
        setBody("");
        setMessage("Announcement published.");
        loadAnnouncements();
      } else {
        setMessage(result.message || "Could not publish announcement.");
      }
    } catch {
      setMessage("Error publishing announcement.");
    }
  }

  return (
    <div className="max-w-3xl space-y-6 pb-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Announcements</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Broadcast platform updates to Brands, Creators, or everyone.
        </p>
      </div>

      {message && (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] px-4 py-3 text-xs text-[#22201E]">
          {message}
        </div>
      )}

      <form
        onSubmit={handleCreate}
        className="space-y-4 rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Announcement title"
            className="sm:col-span-2 rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-xs outline-none focus:border-[#22201E]"
          />
          <select
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            className="rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-xs outline-none focus:border-[#22201E]"
          >
            <option value="all">All Users</option>
            <option value="brand">Brands Only</option>
            <option value="creator">Creators Only</option>
          </select>
        </div>
        <textarea
          rows={3}
          required
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Announcement message..."
          className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-xs outline-none focus:border-[#22201E]"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#22201E] px-4 py-2 text-xs font-medium text-[#F1EFE6]"
        >
          <Plus size={14} /> Publish Announcement
        </button>
      </form>

      <div className="space-y-3">
        {announcements.length === 0 ? (
          <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-8 text-center">
            <Megaphone size={24} className="mx-auto text-[#777368]" />
            <p className="mt-2 text-xs text-[#777368]">No announcements published yet.</p>
          </div>
        ) : (
          announcements.map((a) => (
            <div
              key={a._id}
              className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[#22201E]">{a.title}</p>
                <span className="rounded-full bg-[#E3E0D5] px-2.5 py-0.5 text-[10px] uppercase text-[#777368]">
                  {a.audience}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#777368]">{a.body}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
