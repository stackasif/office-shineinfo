"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import NotificationBell from "@/components/shared/NotificationBell";
import { useAuth } from "@/features/auth/AuthContext";

const pageTitles = {
  "/creator": "Creator Home",
  "/creator/profile": "My Profile",
  "/creator/portfolio": "Portfolio Management",
  "/creator/services": "Services & Pricing",
  "/creator/requests": "Collaboration Requests",
  "/creator/collaborations": "Active Collaborations",
  "/creator/availability": "Availability & Schedule",
  "/creator/earnings": "Earnings",
  "/creator/settings": "Settings",
  "/creator/help-and-support": "Help & Support",
};

export default function CreatorHeader({ onMenuClick }) {
  const pathname = usePathname();
  const { displayName, avatarInitial, avatarUrl } = useAuth();
  const pageTitle = pageTitles[pathname] || "Creator Studio";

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
            href="/creator/profile"
            className="flex items-center gap-2 rounded-full p-1.5 transition hover:bg-[#E6E3D6]"
          >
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
          </Link>
        </div>
      </div>
    </header>
  );
}
