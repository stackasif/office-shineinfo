
"use client";

import { useEffect, useState } from "react";
import {
  Settings,
  Globe,
  Mail,
  ShieldCheck,
  Save,
  CheckCircle2,
} from "lucide-react";

import Sidebar from "../../../features/brands/components/dashboard/Sidebar";
import DashboardHeader from "../../../features/brands/components/dashboard/DashboardHeader";

const STORAGE_KEY = "krevo-account-settings";

const defaultSettings = {
  timezone: "Asia/Kolkata",
  emailNotifications: true,
  profileVisibility: true,
};

export default function SettingsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [settings, setSettings] = useState(defaultSettings);
  const [message, setMessage] = useState("");

  useEffect(() => {
    Promise.resolve().then(() => {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        try {
          setSettings({
            ...defaultSettings,
            ...JSON.parse(saved),
          });
        } catch {
          console.error("Unable to load settings.");
        }
      }
    });
  }, []);

  function updateSetting(name, value) {
    setSettings((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  }

  function handleSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      setMessage("Preferences saved successfully.");

      setTimeout(() => setMessage(""), 3000);
    } catch {
      setMessage("Unable to save preferences. Please try again.");
    }
  }

  return (
    <div className="min-h-screen bg-[#E6E3D6] text-[#22201E]">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="min-h-screen lg:pl-[238px]">
        <DashboardHeader
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <main className="px-4 pb-12 pt-24 sm:px-6 lg:px-8">

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold">
              Settings
            </h1>

            <p className="mt-2 text-sm text-[#77746C]">
              Manage your account preferences.
            </p>
          </div>

          {/* Success Message */}
          {message && (
            <div className="mb-6 flex items-center gap-2 rounded-xl border border-[#B8C8B5] bg-[#E6EDE3] px-4 py-3 text-sm text-[#426047]">
              <CheckCircle2 size={18} />
              {message}
            </div>
          )}

          {/* Preferences */}
          <section className="mb-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">

            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6E3D6]">
                <Settings size={19} />
              </div>

              <div>
                <h2 className="text-base font-semibold">
                  Preferences
                </h2>

                <p className="mt-1 text-xs text-[#77746C]">
                  Customize your regional settings.
                </p>
              </div>
            </div>

            <div className="max-w-xl">
              <label className="flex items-center gap-2 text-xs font-medium">
                <Globe size={15} />
                Timezone
              </label>

              <select
                value={settings.timezone}
                onChange={(e) =>
                  updateSetting("timezone", e.target.value)
                }
                className="mt-2 w-full rounded-xl border border-[#DAD7CB] bg-[#F7F6F0] px-4 py-3 text-sm outline-none transition focus:border-[#77746C]"
              >
                <option value="Asia/Kolkata">
                  India Standard Time (IST)
                </option>
                <option value="Asia/Dubai">
                  Dubai (GST)
                </option>
                <option value="Europe/London">
                  London (GMT)
                </option>
                <option value="America/New_York">
                  New York (EST)
                </option>
              </select>
            </div>
          </section>

          {/* Notifications */}
          <section className="mb-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">

            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6E3D6]">
                <Mail size={19} />
              </div>

              <div>
                <h2 className="text-base font-semibold">
                  Notifications
                </h2>

                <p className="mt-1 text-xs text-[#77746C]">
                  Manage your email notification preferences.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium">
                  Email Notifications
                </p>

                <p className="mt-1 text-xs leading-5 text-[#77746C]">
                  Receive important booking and account updates through email.
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={settings.emailNotifications}
                onClick={() =>
                  updateSetting(
                    "emailNotifications",
                    !settings.emailNotifications
                  )
                }
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                  settings.emailNotifications
                    ? "bg-[#77746C]"
                    : "bg-[#C9C5B8]"
                }`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                    settings.emailNotifications
                      ? "left-6"
                      : "left-1"
                  }`}
                />
              </button>
            </div>
          </section>

          {/* Privacy */}
          <section className="mb-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">

            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6E3D6]">
                <ShieldCheck size={19} />
              </div>

              <div>
                <h2 className="text-base font-semibold">
                  Privacy
                </h2>

                <p className="mt-1 text-xs text-[#77746C]">
                  Control your business profile visibility.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium">
                  Business Profile Visibility
                </p>

                <p className="mt-1 text-xs leading-5 text-[#77746C]">
                  Allow your business profile to be visible to creators on KREVO.
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={settings.profileVisibility}
                onClick={() =>
                  updateSetting(
                    "profileVisibility",
                    !settings.profileVisibility
                  )
                }
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                  settings.profileVisibility
                    ? "bg-[#77746C]"
                    : "bg-[#C9C5B8]"
                }`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                    settings.profileVisibility
                      ? "left-6"
                      : "left-1"
                  }`}
                />
              </button>
            </div>
          </section>

          {/* Save */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleSave}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#22201E] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#3A3834] sm:w-auto"
            >
              <Save size={16} />
              Save Preferences
            </button>
          </div>

        </main>
      </div>
    </div>
  );
}
