
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Building2,
  Users,
  ShieldCheck,
  BadgeCheck,
  Handshake,
  MessageSquare,
  FolderKanban,
  Star,
  Image,
  Headset,
  Megaphone,
  BarChart3,
  ClipboardList,
  Settings,
  LogOut,
  X,
} from "lucide-react";

// Admin sidebar navigation
const navigation = [
  {
    label: "OVERVIEW",
    items: [
      {
        name: "Dashboard",
        href: "/admin",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "USER MANAGEMENT",
    items: [
      {
        name: "Brands",
        href: "/admin/brands",
        icon: Building2,
      },
      {
        name: "Creators",
        href: "/admin/creators",
        icon: Users,
      },
    ],
  },
  {
    label: "VERIFICATION",
    items: [
      {
        name: "Creator Verification",
        href: "/admin/creator-verification",
        icon: ShieldCheck,
        badge: "12",
      },
      {
        name: "Brand Verification",
        href: "/admin/brand-verification",
        icon: BadgeCheck,
        badge: "5",
      },
    ],
  },
  {
    label: "MARKETPLACE OPERATIONS",
    items: [
      {
        name: "Campaign Requests",
        href: "/admin/campaign-requests",
        icon: FolderKanban,
        badge: "8",
      },
      {
        name: "Collaborations",
        href: "/admin/collaborations",
        icon: Handshake,
      },
      {
        name: "Disputes & Issues",
        href: "/admin/disputes",
        icon: MessageSquare,
        badge: "3",
      },
    ],
  },
  {
    label: "CONTENT MANAGEMENT",
    items: [
      {
        name: "Categories & Niches",
        href: "/admin/categories",
        icon: FolderKanban,
      },
      {
        name: "Featured Creators",
        href: "/admin/featured-creators",
        icon: Star,
      },
      {
        name: "Homepage Content",
        href: "/admin/homepage-content",
        icon: Image,
      },
    ],
  },
  {
    label: "COMMUNICATION",
    items: [
      {
        name: "Support Tickets",
        href: "/admin/support-tickets",
        icon: Headset,
        badge: "4",
      },
      {
        name: "Announcements",
        href: "/admin/announcements",
        icon: Megaphone,
      },
    ],
  },
  {
    label: "ANALYTICS & SYSTEM",
    items: [
      {
        name: "Marketplace Analytics",
        href: "/admin/analytics",
        icon: BarChart3,
      },
      {
        name: "Audit Logs",
        href: "/admin/audit-logs",
        icon: ClipboardList,
      },
      {
        name: "Platform Settings",
        href: "/admin/settings",
        icon: Settings,
      },
    ],
  },
];

export default function AdminSidebar({ isOpen, onClose }) {
  const pathname = usePathname();

  return (
    <aside
      className={`
        fixed left-0 top-0 z-40
        flex h-screen w-64 flex-col
        border-r border-[#D4D0C3]
        bg-[#F1EFE6]
        transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
      `}
    >
      {/* Logo */}
      <div className="flex h-[74px] shrink-0 items-center justify-between border-b border-[#D4D0C3] px-5">
        <Link
          href="/admin"
          className="text-2xl font-bold tracking-[0.16em] text-[#22201E]"
        >
          KREVO<span className="text-[#A58A53]">.</span>

          <span className="ml-2 text-[9px] font-medium tracking-[0.14em] text-[#777368]">
            ADMIN
          </span>
        </Link>

        {/* Mobile Close Button */}
        <button
          onClick={onClose}
          className="rounded-lg p-2 text-[#777368] hover:bg-[#E3E0D5] lg:hidden"
          aria-label="Close sidebar"
        >
          <X size={19} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="hide-scrollbar flex-1 overflow-y-auto px-3 py-5">
        {navigation.map((section) => (
          <div key={section.label} className="mb-6">
            <p className="mb-2 px-3 text-[9px] font-semibold tracking-[0.15em] text-[#969184]">
              {section.label}
            </p>

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;

                const isActive =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={`
                      flex items-center gap-3 rounded-lg
                      px-3 py-2.5 text-[12px]
                      transition-colors duration-200
                      ${
                        isActive
                          ? "bg-[#DCD9CE] font-semibold text-[#22201E]"
                          : "text-[#777368] hover:bg-[#E3E0D5] hover:text-[#22201E]"
                      }
                    `}
                  >
                    <Icon
                      size={17}
                      strokeWidth={isActive ? 2.2 : 1.7}
                      className="shrink-0"
                    />

                    <span className="flex-1">{item.name}</span>

                    {item.badge && (
                      <span className="rounded-md bg-[#E3E0D5] px-1.5 py-0.5 text-[9px] font-semibold text-[#777368]">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Navigation */}
      <div className="shrink-0 border-t border-[#D4D0C3] p-3">
        <Link
          href="/admin/profile"
          onClick={onClose}
          className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-[12px] text-[#777368] hover:bg-[#E3E0D5] hover:text-[#22201E]"
        >
          <Users size={17} />
          <span>Admin Profile</span>
        </Link>

        <Link
          href="/admin/account-settings"
          onClick={onClose}
          className="mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-[12px] text-[#777368] hover:bg-[#E3E0D5] hover:text-[#22201E]"
        >
          <Settings size={17} />
          <span>Account Settings</span>
        </Link>

        <button
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[12px] text-[#A45E50] hover:bg-[#E3E0D5]"
        >
          <LogOut size={17} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
