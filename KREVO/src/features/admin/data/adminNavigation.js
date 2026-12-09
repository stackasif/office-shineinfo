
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
} from "lucide-react";

// Admin sidebar navigation items
const adminNavigation = [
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

export default adminNavigation;
