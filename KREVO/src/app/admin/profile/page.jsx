"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, ShieldCheck, Save, Settings } from "lucide-react";
import { updateProfile } from "firebase/auth";
import { useAuth } from "@/features/auth/AuthContext";

export default function AdminProfilePage() {
  const router = useRouter();
  const { firebaseUser, user, logout, getIdToken, refreshProfile } = useAuth();

  const [name, setName] = useState(user?.name || firebaseUser?.displayName || "KREVO Admin");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSaveName(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    if (!name.trim()) {
      setError("Name cannot be empty.");
      return;
    }

    setSaving(true);
    try {
      if (firebaseUser) {
        await updateProfile(firebaseUser, { displayName: name.trim() });
        const token = await getIdToken();
        const res = await fetch("/api/admin/account", {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ name: name.trim() }),
        });
        const result = await res.json();
        if (!res.ok || !result.success) {
          throw new Error(result.message || "Unable to update profile.");
        }
        await refreshProfile();
      }
      setMessage("Admin profile updated successfully.");
    } catch (err) {
      setError(err.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    await logout();
    router.push("/login");
  }

  return (
    <div className="max-w-2xl space-y-6 pb-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Admin Profile</h2>
        <p className="mt-1 text-xs text-[#777368]">
          View and update your Super Admin profile details.
        </p>
      </div>

      {message && (
        <div className="rounded-xl border border-[#39734D]/30 bg-[#39734D]/10 px-4 py-3 text-xs text-[#39734D]">
          {message}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-[#B34D45]/30 bg-[#B34D45]/10 px-4 py-3 text-xs text-[#B34D45]">
          {error}
        </div>
      )}

      <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D4D0C3] pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#22201E] text-white">
              <ShieldCheck size={22} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#22201E]">
                {user?.name || "KREVO Super Admin"}
              </p>
              <p className="text-xs text-[#777368]">
                {user?.email || firebaseUser?.email || "demo@admin.com"}
              </p>
            </div>
          </div>

          <span className="rounded-full bg-[#39734D]/15 px-3 py-1 text-[11px] font-medium text-[#39734D]">
            Super Admin • Active
          </span>
        </div>

        <form onSubmit={handleSaveName} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#22201E]">
              Admin Display Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2.5 text-sm outline-none focus:border-[#22201E]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#22201E]">
              Registered Email
            </label>
            <input
              type="email"
              disabled
              value={user?.email || firebaseUser?.email || ""}
              className="w-full rounded-lg border border-[#D4D0C3] bg-[#E3E0D5] px-3 py-2.5 text-sm text-[#777368]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#22201E] px-5 py-2.5 text-xs font-medium text-[#F1EFE6] hover:bg-[#3A3834] disabled:opacity-60"
            >
              <Save size={14} /> {saving ? "Saving..." : "Save Profile"}
            </button>

            <Link
              href="/admin/account-settings"
              className="inline-flex items-center gap-2 rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-4 py-2.5 text-xs font-medium text-[#22201E] hover:bg-[#E3E0D5]"
            >
              <Settings size={14} /> Change Email &amp; Password
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-lg border border-[#B34D45]/30 bg-[#B34D45]/10 px-4 py-2.5 text-xs font-medium text-[#B34D45] hover:bg-[#B34D45]/20"
            >
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
