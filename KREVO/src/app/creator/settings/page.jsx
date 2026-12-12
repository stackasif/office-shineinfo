"use client";

import { useState } from "react";
import { Save } from "lucide-react";

export default function CreatorSettingsPage() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [publicProfile, setPublicProfile] = useState(true);
  const [message, setMessage] = useState("");

  function handleSave(event) {
    event.preventDefault();
    setMessage("Preferences saved.");
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Creator Settings</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Manage your notification and profile visibility preferences.
        </p>
      </div>

      {message && (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] px-4 py-3 text-xs text-[#39734D]">
          {message}
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-6"
      >
        <label className="flex items-center justify-between rounded-xl border border-[#D4D0C3] bg-[#F7F6F0] p-4">
          <div>
            <p className="text-sm font-medium text-[#22201E]">Email Notifications</p>
            <p className="text-xs text-[#777368]">Receive updates for new campaign requests.</p>
          </div>
          <input
            type="checkbox"
            checked={emailNotifications}
            onChange={(e) => setEmailNotifications(e.target.checked)}
            className="h-5 w-5 accent-[#22201E]"
          />
        </label>

        <label className="flex items-center justify-between rounded-xl border border-[#D4D0C3] bg-[#F7F6F0] p-4">
          <div>
            <p className="text-sm font-medium text-[#22201E]">Public Discovery Visibility</p>
            <p className="text-xs text-[#777368]">Allow verified brands to discover your profile.</p>
          </div>
          <input
            type="checkbox"
            checked={publicProfile}
            onChange={(e) => setPublicProfile(e.target.checked)}
            className="h-5 w-5 accent-[#22201E]"
          />
        </label>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#22201E] px-5 py-2.5 text-xs font-medium text-[#F1EFE6] hover:bg-[#3A3834]"
        >
          <Save size={14} /> Save Preferences
        </button>
      </form>
    </div>
  );
}
