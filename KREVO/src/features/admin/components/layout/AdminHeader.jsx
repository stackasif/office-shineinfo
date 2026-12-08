
"use client";

import { usePathname } from "next/navigation";

import {
  Bell,
  Menu,
  ChevronRight,
  Search,
  UserCircle,
} from "lucide-react";

const pageDetails = {
  "/admin": {
    section: "Overview",
    title: "Dashboard",
  },
  "/admin/brands": {
    section: "User Management",
    title: "Brands",
  },
  "/admin/creators": {
    section: "User Management",
    title: "Creators",
  },
  "/admin/creator-verification": {
    section: "Verification",
    title: "Creator Verification",
  },
  "/admin/brand-verification": {
    section: "Verification",
    title: "Brand Verification",
  },
  "/admin/campaign-requests": {
    section: "Marketplace Operations",
    title: "Campaign Requests",
  },
  "/admin/collaborations": {
    section: "Marketplace Operations",
    title: "Collaborations",
  },
  "/admin/disputes": {
    section: "Marketplace Operations",
    title: "Disputes & Issues",
  },
  "/admin/categories": {
    section: "Content Management",
    title: "Categories & Niches",
  },
  "/admin/featured-creators": {
    section: "Content Management",
    title: "Featured Creators",
  },
  "/admin/homepage-content": {
    section: "Content Management",
    title: "Homepage Content",
  },
  "/admin/support-tickets": {
    section: "Communication",
    title: "Support Tickets",
  },
  "/admin/announcements": {
    section: "Communication",
    title: "Announcements",
  },
  "/admin/analytics": {
    section: "Analytics & System",
    title: "Marketplace Analytics",
  },
  "/admin/audit-logs": {
    section: "Analytics & System",
    title: "Audit Logs",
  },
  "/admin/settings": {
    section: "Analytics & System",
    title: "Platform Settings",
  },
  "/admin/profile": {
    section: "Account",
    title: "Admin Profile",
  },
  "/admin/account-settings": {
    section: "Account",
    title: "Account Settings",
  },
};

export default function AdminHeader({ onMenuClick }) {
  const pathname = usePathname();

  const currentPage = pageDetails[pathname] || {
    section: "Admin",
    title: "Dashboard",
  };

  return (
    <header className="sticky top-0 z-20 flex h-[74px] items-center justify-between border-b border-[#D4D0C3] bg-[#E6E3D6] px-4 sm:px-6 lg:px-8">
      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-3">
        {/* Mobile Menu Button */}
        <button
          onClick={onMenuClick}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#22201E] transition hover:bg-[#DCD9CE] lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu size={20} />
        </button>

        {/* Breadcrumb */}
        <div className="min-w-0">
          <div className="mb-1 hidden items-center gap-2 text-[10px] text-[#969184] sm:flex">
            <span>Admin</span>
            <ChevronRight size={12} />
            <span>{currentPage.section}</span>
          </div>

          <h1 className="truncate text-[15px] font-semibold text-[#22201E] sm:text-[17px]">
            {currentPage.title}
          </h1>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        {/* Search */}
        <button
          className="flex h-9 w-9 items-center justify-center rounded-lg text-[#777368] transition hover:bg-[#DCD9CE] hover:text-[#22201E]"
          aria-label="Search"
        >
          <Search size={18} />
        </button>

        {/* Notifications */}
        <button
          className="relative flex h-9 w-9 items-center justify-center rounded-lg text-[#777368] transition hover:bg-[#DCD9CE] hover:text-[#22201E]"
          aria-label="Notifications"
        >
          <Bell size={19} />

          <span className="absolute right-[7px] top-[6px] h-2 w-2 rounded-full border-2 border-[#E6E3D6] bg-[#A45E50]" />
        </button>

        {/* Divider */}
        <div className="hidden h-8 w-px bg-[#D4D0C3] sm:block" />

        {/* Admin Profile */}
<button className="flex items-center gap-2 rounded-lg px-1.5 py-1.5 transition hover:bg-[#DCD9CE] sm:px-2">
  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DCD9CE] text-[#22201E]">
    <UserCircle size={21} />
  </div>

  <div className="hidden text-left sm:block">
    <p className="text-[11px] font-semibold text-[#22201E]">
      Admin
    </p>
    <p className="text-[9px] text-[#777368]">
      Admin User
    </p>
  </div>
</button>
      </div>
    </header>
  );
}
