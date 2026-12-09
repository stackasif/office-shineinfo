
import {
  Users,
  Building2,
  Handshake,
  ClipboardList,
} from "lucide-react";

// Dashboard statistics
export const dashboardStats = [
  {
    title: "Total Creators",
    value: "1,248",
    change: "+12.5%",
    icon: Users,
  },
  {
    title: "Total Brands",
    value: "384",
    change: "+8.2%",
    icon: Building2,
  },
  {
    title: "Active Collaborations",
    value: "126",
    change: "+15.3%",
    icon: Handshake,
  },
  {
    title: "Pending Requests",
    value: "28",
    change: "Needs attention",
    icon: ClipboardList,
  },
];

// Recent campaign requests
export const recentRequests = [
  {
    id: "KR-1024",
    brand: "Urban Monkey",
    creator: "Rohan Verma",
    service: "Instagram Reel",
    budget: "₹15,000",
    submittedAt: "Dec 09, 2026",
    status: "Pending",
  },
  {
    id: "KR-1023",
    brand: "Minimalist",
    creator: "Priya Sharma",
    service: "Product Photography",
    budget: "₹12,000",
    submittedAt: "Dec 08, 2026",
    status: "Approved",
  },
  {
    id: "KR-1022",
    brand: "boAt Lifestyle",
    creator: "Arjun Mehta",
    service: "Instagram Reel",
    budget: "₹20,000",
    submittedAt: "Dec 07, 2026",
    status: "In Review",
  },
  {
    id: "KR-1021",
    brand: "Mamaearth",
    creator: "Ananya Singh",
    service: "UGC Video",
    budget: "₹10,000",
    submittedAt: "Dec 06, 2026",
    status: "Pending",
  },
];

// Quick overview information
export const quickOverview = [
  {
    label: "Creator Verification",
    value: "12 Pending",
  },
  {
    label: "Brand Verification",
    value: "5 Pending",
  },
  {
    label: "Open Disputes",
    value: "3 Active",
  },
  {
    label: "Support Tickets",
    value: "4 Open",
  },
];

// Marketplace activity information
export const marketplaceActivity = {
  percentage: "86%",
  description: "Overall platform activity",
};
