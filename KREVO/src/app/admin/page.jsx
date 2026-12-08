
import {
  Users,
  Building2,
  Handshake,
  ClipboardList,
  ArrowUpRight,
  Clock,
} from "lucide-react";

const stats = [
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

const recentRequests = [
  {
    brand: "Urban Monkey",
    creator: "Rohan Verma",
    service: "Instagram Reel",
    budget: "₹15,000",
    status: "Pending",
  },
  {
    brand: "Minimalist",
    creator: "Priya Sharma",
    service: "Product Photography",
    budget: "₹12,000",
    status: "Approved",
  },
  {
    brand: "boAt Lifestyle",
    creator: "Arjun Mehta",
    service: "Instagram Reel",
    budget: "₹20,000",
    status: "In Review",
  },
  {
    brand: "Mamaearth",
    creator: "Ananya Singh",
    service: "UGC Video",
    budget: "₹10,000",
    status: "Pending",
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-7 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">

      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 text-[11px] font-medium text-[#777368]">
            Welcome back, Admin
          </p>

          <h2 className="text-2xl font-semibold tracking-tight text-[#22201E]">
            Dashboard Overview
          </h2>

          <p className="mt-1 text-[12px] text-[#777368]">
            Here's what's happening across your marketplace.
          </p>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-[#777368]">
          <Clock size={14} />
          Last updated: Today
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5 transition duration-200 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[11px] font-medium text-[#777368]">
                    {stat.title}
                  </p>

                  <h3 className="mt-3 text-3xl font-semibold text-[#22201E]">
                    {stat.value}
                  </h3>
                </div>

                <div className="rounded-lg bg-[#E3E0D5] p-2.5 text-[#22201E]">
                  <Icon size={19} />
                </div>
              </div>

              <p className="mt-4 text-[10px] font-medium text-[#777368]">
                {stat.change}
              </p>
            </div>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Recent Requests */}
        <div className="overflow-hidden rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] xl:col-span-2">

          <div className="flex items-center justify-between border-b border-[#D4D0C3] px-5 py-4">
            <div>
              <h3 className="text-sm font-semibold text-[#22201E]">
                Recent Campaign Requests
              </h3>

              <p className="mt-1 text-[10px] text-[#777368]">
                Latest brand campaign submissions
              </p>
            </div>

            <a
              href="/admin/campaign-requests"
              className="text-[11px] font-semibold text-[#22201E] hover:underline"
            >
              View All
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="border-b border-[#D4D0C3] text-[10px] text-[#777368]">
                  <th className="px-5 py-3 font-medium">Brand</th>
                  <th className="px-5 py-3 font-medium">Creator</th>
                  <th className="px-5 py-3 font-medium">Service</th>
                  <th className="px-5 py-3 font-medium">Budget</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentRequests.map((request, index) => (
                  <tr
                    key={index}
                    className="border-b border-[#D4D0C3] last:border-0 hover:bg-[#E3E0D5]"
                  >
                    <td className="px-5 py-4 text-[11px] font-semibold text-[#22201E]">
                      {request.brand}
                    </td>

                    <td className="px-5 py-4 text-[11px] text-[#777368]">
                      {request.creator}
                    </td>

                    <td className="px-5 py-4 text-[11px] text-[#777368]">
                      {request.service}
                    </td>

                    <td className="px-5 py-4 text-[11px] text-[#22201E]">
                      {request.budget}
                    </td>

                    <td className="px-5 py-4">
                      <span className={`rounded-md px-2 py-1 text-[9px] font-semibold ${
                        request.status === "Approved"
                          ? "bg-[#E0E8DC] text-[#526A4B]"
                          : request.status === "Pending"
                          ? "bg-[#EDE5D3] text-[#8A7140]"
                          : "bg-[#E3E0D5] text-[#777368]"
                      }`}>
                        {request.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5">
          <h3 className="text-sm font-semibold text-[#22201E]">
            Quick Overview
          </h3>

          <p className="mt-1 text-[10px] text-[#777368]">
            Marketplace activity summary
          </p>

          <div className="mt-6 space-y-5">
            {[
              { label: "Creator Verification", value: "12 Pending" },
              { label: "Brand Verification", value: "5 Pending" },
              { label: "Open Disputes", value: "3 Active" },
              { label: "Support Tickets", value: "4 Open" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-3 border-b border-[#D4D0C3] pb-4 last:border-0 last:pb-0"
              >
                <p className="text-[11px] text-[#777368]">
                  {item.label}
                </p>

                <span className="text-[10px] font-semibold text-[#22201E]">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-lg bg-[#E3E0D5] p-4">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold text-[#22201E]">
                Marketplace Activity
              </p>

              <ArrowUpRight size={16} className="text-[#777368]" />
            </div>

            <p className="mt-2 text-[24px] font-semibold text-[#22201E]">
              86%
            </p>

            <p className="mt-1 text-[10px] text-[#777368]">
              Overall platform activity
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
