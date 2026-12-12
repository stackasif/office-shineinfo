"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  User,
  Image as ImageIcon,
  Tag,
  Inbox,
  Handshake,
  CalendarDays,
  Wallet,
  Settings,
  CircleHelp,
  LogOut,
  X,
} from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";

const groups = [
  {
    title: "Workspace",
    links: [
      { label: "Creator Home", href: "/creator", icon: Home },
      { label: "Collaboration Requests", href: "/creator/requests", icon: Inbox },
      { label: "Active Collaborations", href: "/creator/collaborations", icon: Handshake },
      { label: "Availability", href: "/creator/availability", icon: CalendarDays },
    ],
  },
  {
    title: "Creator Studio",
    links: [
      { label: "My Profile", href: "/creator/profile", icon: User },
      { label: "Portfolio", href: "/creator/portfolio", icon: ImageIcon },
      { label: "Services & Pricing", href: "/creator/services", icon: Tag },
      { label: "Earnings", href: "/creator/earnings", icon: Wallet },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Settings", href: "/creator/settings", icon: Settings },
      { label: "Help & Support", href: "/creator/help-and-support", icon: CircleHelp },
    ],
  },
];

export default function CreatorSidebar({ isOpen, onClose }) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout, displayName, displaySubtitle, avatarInitial, avatarUrl } = useAuth();

  async function handleLogout() {
    await logout();
    router.push("/login");
  }

  return (
    <>
      {isOpen && (
        <button
          aria-label="Close menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[238px] flex-col justify-between border-r border-[#DAD7CB] bg-[#F7F6F0] px-4 py-6 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="overflow-y-auto no-scrollbar">
          <div className="mb-8 flex items-center justify-between px-2">
            <Link href="/creator" className="text-xl font-bold tracking-tight text-[#22201E]">
              KREVO
            </Link>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="p-2 text-[#77746C] lg:hidden"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="space-y-6">
            {groups.map((group) => (
              <div key={group.title}>
                <p className="mb-2.5 px-3 text-[10px] font-semibold uppercase tracking-wider text-[#99958B]">
                  {group.title}
                </p>
                <div className="space-y-1">
                  {group.links.map((item) => {
                    const Icon = item.icon;
                    const isActive =
                      item.href === "/creator"
                        ? pathname === "/creator"
                        : pathname.startsWith(item.href);

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={onClose}
                        className={`flex items-center gap-3 rounded-lg px-3 py-2 text-xs transition ${
                          isActive
                            ? "bg-[#ECEAE2] font-semibold text-[#22201E]"
                            : "text-[#77746C] hover:bg-[#ECEAE2]/60 hover:text-[#22201E]"
                        }`}
                      >
                        <Icon size={16} />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        <div className="border-t border-[#DAD7CB] pt-4">
          <Link
            href="/creator/profile"
            onClick={onClose}
            className="mb-3 flex items-center gap-3 rounded-lg bg-[#ECEAE2] p-2.5 transition hover:bg-[#E6E3D6]"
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
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-[#22201E]">
                {displayName}
              </p>
              <p className="truncate text-[11px] text-[#77746C]">
                {displaySubtitle}
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-xs text-[#77746C] transition hover:bg-[#ECEAE2] hover:text-[#22201E]"
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
