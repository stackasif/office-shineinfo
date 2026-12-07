
"use client";

import { useEffect, useState } from "react";
import {
  Settings,
  Bell,
  ShieldCheck,
  LockKeyhole,
  Globe,
  Mail,
  CalendarCheck,
  Megaphone,
  Eye,
  EyeOff,
  Save,
  CheckCircle2,
  Info,
  User
} from "lucide-react";

import Sidebar from "../../../features/brands/components/dashboard/Sidebar";
import DashboardHeader from "../../../features/brands/components/dashboard/DashboardHeader";

const STORAGE_KEY = "krevo-account-settings";

const defaultSettings = {
  language: "English",
  timezone: "Asia/Kolkata",
  bookingUpdates: true,
  emailNotifications: true,
  marketingEmails: false,
  profileVisibility: true,
  activityStatus: false,
};

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
        checked ? "bg-[#77746C]" : "bg-[#C9C5B8]"
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
          checked ? "left-6" : "left-1"
        }`}
      />
    </button>
  );
}

function SettingRow({
  icon: Icon,
  title,
  description,
  checked,
  onChange,
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#DAD7CB] py-5 last:border-0">
      <div className="flex min-w-0 items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6E3D6]">
          <Icon size={17} className="text-[#77746C]" />
        </div>

        <div>
          <p className="text-sm font-medium">{title}</p>
          <p className="mt-1 text-xs leading-5 text-[#77746C]">
            {description}
          </p>
        </div>
      </div>

      <Toggle checked={checked} onChange={onChange} />
    </div>
  );
}

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6E3D6]">
        <Icon size={19} className="text-[#555149]" />
      </div>

      <div>
        <h2 className="text-base font-semibold">{title}</h2>
        <p className="mt-1 text-xs text-[#77746C]">{description}</p>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [settings, setSettings] = useState(defaultSettings);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      try {
        // Load persisted browser state after hydration.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSettings({
          ...defaultSettings,
          ...JSON.parse(saved),
        });
      } catch {
        console.error("Unable to load settings.");
      }
    }
  }, []);

  function updateSetting(name, value) {
    setSettings((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
  }

  function handleSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      setMessage("Your settings have been saved successfully.");

      setTimeout(() => setMessage(""), 3000);
    } catch {
      setMessage("Unable to save settings. Please try again.");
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

          {/* Page Heading */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold">Settings</h1>
            <p className="mt-2 text-sm text-[#77746C]">
              Manage your account preferences, notifications and privacy.
            </p>
          </div>

          {/* Success Message */}
          {message && (
            <div className="mb-6 flex items-center gap-2 rounded-xl border border-[#B8C8B5] bg-[#E6EDE3] px-4 py-3 text-sm text-[#426047]">
              <CheckCircle2 size={18} />
              {message}
            </div>
          )}

          {/* Account Preferences */}
          <section className="mb-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">
            <SectionHeading
              icon={Settings}
              title="Account Preferences"
              description="Customize your KREVO experience."
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="text-xs font-medium">Language</label>

                <select
                  value={settings.language}
                  onChange={(e) =>
                    updateSetting("language", e.target.value)
                  }
                  className="mt-2 w-full rounded-xl border border-[#DAD7CB] bg-[#F7F6F0] px-4 py-3 text-sm outline-none focus:border-[#77746C]"
                >
                  <option value="English">English</option>
                  <option value="Hindi">Hindi</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium">Timezone</label>

                <select
                  value={settings.timezone}
                  onChange={(e) =>
                    updateSetting("timezone", e.target.value)
                  }
                  className="mt-2 w-full rounded-xl border border-[#DAD7CB] bg-[#F7F6F0] px-4 py-3 text-sm outline-none focus:border-[#77746C]"
                >
                  <option value="Asia/Kolkata">
                    India Standard Time (IST)
                  </option>
                  <option value="Asia/Dubai">Dubai (GST)</option>
                  <option value="Europe/London">London (GMT)</option>
                  <option value="America/New_York">
                    New York (EST)
                  </option>
                </select>
              </div>
            </div>
          </section>

          {/* Notifications */}
          <section className="mb-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">
            <SectionHeading
              icon={Bell}
              title="Notifications"
              description="Choose which updates you want to receive."
            />

            <SettingRow
              icon={CalendarCheck}
              title="Booking Updates"
              description="Get notified when your booking request is approved, rejected or updated."
              checked={settings.bookingUpdates}
              onChange={(value) =>
                updateSetting("bookingUpdates", value)
              }
            />

            <SettingRow
              icon={Mail}
              title="Email Notifications"
              description="Receive important account and booking updates through email."
              checked={settings.emailNotifications}
              onChange={(value) =>
                updateSetting("emailNotifications", value)
              }
            />

            <SettingRow
              icon={Megaphone}
              title="Promotional Emails"
              description="Receive product announcements, offers and platform updates."
              checked={settings.marketingEmails}
              onChange={(value) =>
                updateSetting("marketingEmails", value)
              }
            />
          </section>

          {/* Privacy */}
          <section className="mb-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">
            <SectionHeading
              icon={ShieldCheck}
              title="Privacy"
              description="Manage how your business information is displayed."
            />

            <SettingRow
              icon={Eye}
              title="Business Profile Visibility"
              description="Allow your business profile to be visible to creators on KREVO."
              checked={settings.profileVisibility}
              onChange={(value) =>
                updateSetting("profileVisibility", value)
              }
            />

            <SettingRow
              icon={EyeOff}
              title="Activity Status"
              description="Allow others to see when your account is active."
              checked={settings.activityStatus}
              onChange={(value) =>
                updateSetting("activityStatus", value)
              }
            />
          </section>

          {/* Security */}
          <section className="mb-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">
            <SectionHeading
              icon={LockKeyhole}
              title="Security"
              description="Keep your account safe and secure."
            />

            <div className="rounded-xl border border-[#DAD7CB] bg-[#E6E3D6] p-4">
              <div className="flex items-start gap-3">
                <LockKeyhole
                  size={19}
                  className="mt-0.5 shrink-0 text-[#77746C]"
                />

                <div>
                  <p className="text-sm font-medium">Password & Login</p>

                  <p className="mt-1 text-xs leading-5 text-[#77746C]">
                    Password changes and login security will be available
                    once KREVO authentication is connected.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Account Management */}
          <section className="mb-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">
            <SectionHeading
              icon={User}
              title="Account Management"
              description="Manage your KREVO account."
            />

            <div className="rounded-xl border border-[#DAD7CB] bg-[#E6E3D6] p-4">
              <p className="text-sm font-medium">Account Actions</p>

              <p className="mt-1 text-xs leading-5 text-[#77746C]">
                Account logout and deletion will be connected to the
                authentication system.
              </p>
            </div>
          </section>

          {/* Save Button */}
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

          <p className="mt-5 text-center text-[11px] text-[#99958B]">
            KREVO Account Settings
          </p>

        </main>
      </div>
    </div>
  );
}
