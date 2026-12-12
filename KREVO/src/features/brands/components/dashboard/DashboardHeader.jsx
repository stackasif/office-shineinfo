"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import NotificationBell from "@/components/shared/NotificationBell";
import { useAuth } from "@/features/auth/AuthContext";

const pageTitles = {
  "/dashboard": "Home",
  "/dashboard/discover-creators": "Discover Creators",
  "/dashboard/my-lists": "My Lists",
  "/dashboard/requests": "My Requests",
  "/dashboard/collaborations": "Collaborations",
  "/dashboard/business-profile": "Business Profile",
  "/dashboard/settings": "Settings",
  "/dashboard/help-and-support": "Help & Support",
};

export default function DashboardHeader({ onMenuClick }) {
  const pathname = usePathname();
  const { displayName, avatarInitial, avatarUrl } = useAuth();

  let pageTitle = pageTitles[pathname] || "Dashboard";

  // Creator Profile Dynamic Route
  if (pathname.startsWith("/dashboard/creators/")) {
    pageTitle = "Creator Profile";
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-30 h-16 border-b border-[#DAD7CB] bg-[#F7F6F0]/90 backdrop-blur-xl lg:left-[238px]">
      <div className="flex h-full items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            aria-label="Open menu"
            className="rounded-lg p-2 text-[#77746C] hover:bg-[#ECEAE2] lg:hidden"
          >
            <Menu size={20} />
          </button>

          <h1 className="text-sm font-semibold text-[#22201E]">{pageTitle}</h1>
        </div>

        <div className="flex items-center gap-4">
          <NotificationBell variant="light" />

          <Link
            href="/dashboard/business-profile"
            className="flex cursor-pointer items-center gap-3 rounded-full transition"
          >
            <div className="flex items-center gap-2 hover:bg-[#E6E3D6] p-2.5 rounded-full transition">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#22201E] text-xs font-medium text-white">
                {avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatarUrl}
                    alt={displayName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  avatarInitial
                )}
              </div>

              <span className="hidden text-xs font-medium text-[#22201E] sm:block">
                {displayName}
              </span>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
