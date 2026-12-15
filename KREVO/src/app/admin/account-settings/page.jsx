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

export default function AdminAccountSettingsPage() {
  const { firebaseUser, user, getIdToken, refreshProfile } = useAuth();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newEmail, setNewEmail] = useState(user?.email || firebaseUser?.email || "");
  const [newPassword, setNewPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleAccountUpdate(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!firebaseUser || !firebaseUser.email) {
      setError("Please sign in as Admin first.");
      return;
    }

    if (!currentPassword) {
      setError("Please enter your current password to confirm changes.");
      return;
    }

    const trimmedEmail = newEmail.trim().toLowerCase();
    const wantsEmailChange =
      trimmedEmail && trimmedEmail !== firebaseUser.email.toLowerCase();
    const wantsPasswordChange = newPassword.length > 0;

    if (!wantsEmailChange && !wantsPasswordChange) {
      setError("Enter a new email or a new password to update.");
      return;
    }

    if (wantsPasswordChange && newPassword.length < 8) {
      setError("New password must be at least 8 characters.");
      return;
    }

    setSaving(true);
    try {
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
      setSuccess("Admin email/password updated successfully.");
    } catch (err) {
      const code = err?.code || "";
      if (code === "auth/wrong-password" || code === "auth/invalid-credential") {
        setError("Current password is incorrect.");
      } else if (code === "auth/email-already-in-use") {
        setError("This email is already in use by another account.");
      } else if (code === "auth/requires-recent-login") {
        setError("Please log out, sign in again, and retry.");
      } else {
        setError(err.message || "Unable to update admin credentials.");
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-2xl space-y-6 pb-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Account Settings</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Update your Admin login email and password securely.
        </p>
      </div>

      <form
        onSubmit={handleAccountUpdate}
        className="space-y-4 rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock size={16} className="text-[#22201E]" />
            <h3 className="text-sm font-semibold text-[#22201E]">
              Change Email &amp; Password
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

        {error && (
          <div className="flex items-start gap-2 rounded-lg border border-[#B34D45]/30 bg-[#B34D45]/10 px-3 py-2 text-xs text-[#B34D45]">
            <AlertCircle size={15} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="flex items-start gap-2 rounded-lg border border-[#39734D]/30 bg-[#39734D]/10 px-3 py-2 text-xs text-[#39734D]">
            <CheckCircle2 size={15} className="mt-0.5 shrink-0" />
            <span>{success}</span>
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
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-[#22201E] px-5 py-2.5 text-xs font-medium text-[#F1EFE6] hover:bg-[#3A3834] disabled:opacity-60"
        >
          <Save size={14} />
          {saving ? "Updating..." : "Update Email / Password"}
        </button>
      </form>
    </div>
  );
}
