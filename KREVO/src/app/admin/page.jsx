
import { Clock } from "lucide-react";

// Dashboard components
import DashboardStats from "../../features/admin/components/dashboard/DashboardStats";
import DashboardAnalytics from "../../features/admin/components/dashboard/DashboardAnalytics";
import RecentRequestsTable from "../../features/admin/components/dashboard/RecentRequestsTable";
import QuickOverview from "../../features/admin/components/dashboard/QuickOverview";
import DashboardActivity from "../../features/admin/components/dashboard/DashboardActivity";

// Dashboard dummy data
import {
  dashboardStats,
  recentRequests,
  quickOverview,
  marketplaceActivity,
} from "../../features/admin/data/dashboard/adminDashboardData";

export default function AdminDashboardPage() {
  return (
    <div className="flex w-full flex-col gap-7 pt-1 pb-6">

      {/* Dashboard Heading */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 text-[11px] font-medium text-[#777368]">
            Welcome back, Admin
          </p>

          <h2 className="text-2xl font-semibold tracking-tight text-[#22201E]">
            Dashboard Overview
          </h2>

          <p className="mt-1 text-[12px] text-[#777368]">
            Here&apos;s what&apos;s happening across your marketplace.
          </p>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-[#777368]">
          <Clock size={14} />
          Last updated: Today
        </div>
      </div>

      {/* Statistics Cards */}
      <DashboardStats stats={dashboardStats} />

      {/* Dashboard Analytics */}
      <DashboardAnalytics />

      {/* Main Dashboard Content */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Recent Campaign Requests */}
        <RecentRequestsTable requests={recentRequests} />

        {/* Quick Overview */}
        <QuickOverview
          items={quickOverview}
          activity={marketplaceActivity}
        />

      </div>

      {/* Recent Platform Activity */}
      <DashboardActivity />

    </div>
  );
}
