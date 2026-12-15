"use client";

import { useState } from "react";
import { Save, Lock, Eye, EyeOff, CheckCircle2, AlertCircle } from "lucide-react";
import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  updateEmail,
  updatePassword,
} from "firebase/auth";
import { useAuth } from "@/features/auth/AuthContext";

export default function AdminSettingsPage() {
  const { firebaseUser, user, getIdToken, refreshProfile } = useAuth();

  const [marketplaceName, setMarketplaceName] = useState("KREVO");
  const [supportEmail, setSupportEmail] = useState("support@krevo.in");
  const [razorpayMode] = useState("Demo Mode (No Razorpay Keys)");
  const [message, setMessage] = useState("");

  // Admin Account Security (Email & Password change)
  const [currentPassword, setCurrentPassword] = useState("");
  const [newEmail, setNewEmail] = useState(user?.email || firebaseUser?.email || "");
  const [newPassword, setNewPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [securitySaving, setSecuritySaving] = useState(false);
  const [securityError, setSecurityError] = useState("");
  const [securitySuccess, setSecuritySuccess] = useState("");

  function handleSave(event) {
    event.preventDefault();
    setMessage("Platform settings saved.");
  }

  async function handleAccountUpdate(event) {
    event.preventDefault();
    setSecurityError("");
    setSecuritySuccess("");

    if (!firebaseUser || !firebaseUser.email) {
      setSecurityError("Please sign in as Admin first.");
      return;
    }

    if (!currentPassword) {
      setSecurityError("Please enter your current password to confirm changes.");
      return;
    }

    const trimmedEmail = newEmail.trim().toLowerCase();
    const wantsEmailChange = trimmedEmail && trimmedEmail !== firebaseUser.email.toLowerCase();
    const wantsPasswordChange = newPassword.length > 0;

    if (!wantsEmailChange && !wantsPasswordChange) {
      setSecurityError("Enter a new email or a new password to update.");
      return;
    }

    if (wantsPasswordChange && newPassword.length < 8) {
      setSecurityError("New password must be at least 8 characters.");
      return;
    }

    setSecuritySaving(true);
    try {
      // Re-authenticate with current password before changing email or password
      const credential = EmailAuthProvider.credential(
        firebaseUser.email,
        currentPassword
      );
      await reauthenticateWithCredential(firebaseUser, credential);

      if (wantsEmailChange) {
        await updateEmail(firebaseUser, trimmedEmail);
        const token = await getIdToken();
        await fetch("/api/admin/account", {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ email: trimmedEmail }),
        });
      }

      if (wantsPasswordChange) {
        await updatePassword(firebaseUser, newPassword);
      }

      await refreshProfile();
      setCurrentPassword("");
      setNewPassword("");
      setSecuritySuccess("Admin credentials updated successfully.");
    } catch (err) {
      const code = err?.code || "";
      if (code === "auth/wrong-password" || code === "auth/invalid-credential") {
        setSecurityError("Current password is incorrect.");
      } else if (code === "auth/email-already-in-use") {
        setSecurityError("This email is already in use by another account.");
      } else if (code === "auth/requires-recent-login") {
        setSecurityError("Please log out, sign in again, and retry.");
      } else {
        setSecurityError(err.message || "Unable to update admin credentials.");
      }
    } finally {
      setSecuritySaving(false);
    }
  }

  return (
    <div className="max-w-2xl space-y-6 pb-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Platform Settings</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Configure core marketplace settings and update your Admin login credentials.
        </p>
      </div>

      {/* Admin Email & Password Change Card */}
      <form
        onSubmit={handleAccountUpdate}
        className="space-y-4 rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock size={16} className="text-[#22201E]" />
            <h3 className="text-sm font-semibold text-[#22201E]">
              Admin Account Security
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowPasswords((prev) => !prev)}
            className="inline-flex items-center gap-1 text-xs text-[#777368] hover:text-[#22201E]"
          >
            {showPasswords ? <EyeOff size={14} /> : <Eye size={14} />}
            {showPasswords ? "Hide" : "Show"} passwords
          </button>
        </div>

        {securityError && (
          <div className="flex items-start gap-2 rounded-lg border border-[#B34D45]/30 bg-[#B34D45]/10 px-3 py-2 text-xs text-[#B34D45]">
            <AlertCircle size={15} className="mt-0.5 shrink-0" />
            <span>{securityError}</span>
          </div>
        )}

        {securitySuccess && (
          <div className="flex items-start gap-2 rounded-lg border border-[#39734D]/30 bg-[#39734D]/10 px-3 py-2 text-xs text-[#39734D]">
            <CheckCircle2 size={15} className="mt-0.5 shrink-0" />
            <span>{securitySuccess}</span>
          </div>
        )}

        <div>
          <label className="mb-1.5 block text-xs font-medium">Admin Email</label>
          <input
            type="email"
            required
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            placeholder="demo@admin.com"
            className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2.5 text-sm outline-none focus:border-[#22201E]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium">
              Current Password <span className="text-[#B34D45]">*</span>
            </label>
            <input
              type={showPasswords ? "text" : "password"}
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2.5 text-sm outline-none focus:border-[#22201E]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium">
              New Password (min 8 chars, optional)
            </label>
            <input
              type={showPasswords ? "text" : "password"}
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Leave blank to keep current"
              className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2.5 text-sm outline-none focus:border-[#22201E]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={securitySaving}
          className="inline-flex items-center gap-2 rounded-lg bg-[#22201E] px-5 py-2.5 text-xs font-medium text-[#F1EFE6] hover:bg-[#3A3834] disabled:opacity-60"
        >
          <Save size={14} />
          {securitySaving ? "Updating..." : "Update Email / Password"}
        </button>
      </form>

      {/* General Platform Settings */}
      {message && (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] px-4 py-3 text-xs text-[#39734D]">
          {message}
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-6"
      >
        <h3 className="text-sm font-semibold text-[#22201E]">General Settings</h3>
        <div>
          <label className="mb-1.5 block text-xs font-medium">Marketplace Name</label>
          <input
            type="text"
            value={marketplaceName}
            onChange={(e) => setMarketplaceName(e.target.value)}
            className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2.5 text-sm outline-none focus:border-[#22201E]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium">Support Email</label>
          <input
            type="email"
            value={supportEmail}
            onChange={(e) => setSupportEmail(e.target.value)}
            className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2.5 text-sm outline-none focus:border-[#22201E]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium">Payment Mode</label>
          <input
            type="text"
            disabled
            value={razorpayMode}
            className="w-full rounded-lg border border-[#D4D0C3] bg-[#E3E0D5] px-3 py-2.5 text-sm text-[#777368]"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#22201E] px-5 py-2.5 text-xs font-medium text-[#F1EFE6]"
        >
          <Save size={14} /> Save Settings
        </button>
      </form>
    </div>
  );
}
