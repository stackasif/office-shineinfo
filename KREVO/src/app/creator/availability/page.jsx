"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";

export default function CreatorAvailabilityPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [isAvailable, setIsAvailable] = useState(true);
  const [weeklyCapacity, setWeeklyCapacity] = useState(3);
  const [turnaroundDays, setTurnaroundDays] = useState(5);
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      if (!firebaseUser) return;
      try {
        const token = await getIdToken();
        const res = await fetch("/api/creators/availability", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const result = await res.json();
          if (result.success && result.data) {
            setIsAvailable(result.data.isAvailable ?? true);
            setWeeklyCapacity(result.data.weeklyCapacity ?? 3);
            setTurnaroundDays(result.data.turnaroundDays ?? 5);
            setNotes(result.data.notes || "");
          }
        }
      } catch (err) {
        console.error("Failed to load availability:", err);
      }
    }
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  async function handleSave(event) {
    event.preventDefault();
    setMessage("");
    try {
      const token = await getIdToken();
      const res = await fetch("/api/creators/availability", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          isAvailable,
          weeklyCapacity: Number(weeklyCapacity),
          turnaroundDays: Number(turnaroundDays),
          notes,
        }),
      });
      const result = await res.json();
      setMessage(result.message || "Availability updated.");
    } catch {
      setMessage("Unable to update availability.");
    }
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Availability &amp; Schedule</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Let brands and KREVO Admin know when you can accept new collaborations.
        </p>
      </div>

      {message && (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] px-4 py-3 text-xs text-[#22201E]">
          {message}
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-6"
      >
        <div className="flex items-center justify-between rounded-xl border border-[#D4D0C3] bg-[#F7F6F0] p-4">
          <div>
            <p className="text-sm font-medium text-[#22201E]">Accepting New Requests</p>
            <p className="text-xs text-[#777368]">
              Turn off if you are booked or taking a break.
            </p>
          </div>
          <input
            type="checkbox"
            checked={isAvailable}
            onChange={(e) => setIsAvailable(e.target.checked)}
            className="h-5 w-5 accent-[#22201E]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium">Weekly Campaign Capacity</label>
            <input
              type="number"
              min={1}
              max={20}
              value={weeklyCapacity}
              onChange={(e) => setWeeklyCapacity(e.target.value)}
              className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-sm outline-none focus:border-[#22201E]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium">Typical Delivery (Days)</label>
            <input
              type="number"
              min={1}
              max={30}
              value={turnaroundDays}
              onChange={(e) => setTurnaroundDays(e.target.value)}
              className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-sm outline-none focus:border-[#22201E]"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium">Schedule Notes</label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g., Available Monday–Friday for shoots."
            className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-sm outline-none focus:border-[#22201E]"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#22201E] px-5 py-2.5 text-xs font-medium text-[#F1EFE6] hover:bg-[#3A3834]"
        >
          <Save size={14} /> Save Availability
        </button>
      </form>
    </div>
  );
}
