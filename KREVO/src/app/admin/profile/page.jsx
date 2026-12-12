"use client";

import { useRouter } from "next/navigation";
import { LogOut, ShieldCheck } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";

export default function AdminProfilePage() {
  const router = useRouter();
  const { user, logout } = useAuth();

  async function handleLogout() {
    await logout();
    router.push("/login");
  }

  return (
    <div className="max-w-xl space-y-6 pb-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Admin Profile</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Super Admin account details and session controls.
        </p>
      </div>

      <div className="space-y-4 rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#22201E] text-white">
            <ShieldCheck size={22} />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#22201E]">
              {user?.name || "KREVO Super Admin"}
            </p>
            <p className="text-xs text-[#777368]">{user?.email || "admin@krevo.in"}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-4 py-2 text-xs font-medium text-[#22201E] hover:bg-[#E3E0D5]"
        >
          <LogOut size={14} /> Sign Out
        </button>
      </div>
    </div>
  );
}
