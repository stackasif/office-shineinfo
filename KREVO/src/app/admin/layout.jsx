
"use client";

import { useState } from "react";

import AdminSidebar from "../../features/admin/components/layout/AdminSidebar";
import AdminHeader from "../../features/admin/components/layout/AdminHeader";
import RoleGuard from "@/features/auth/RoleGuard";
import { ROLES } from "@/constants";

export default function AdminLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Close mobile sidebar
  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  // Open mobile sidebar
  function openSidebar() {
    setIsSidebarOpen(true);
  }

  return (
    <RoleGuard allowedRoles={[ROLES.ADMIN]}>
      <div className="min-h-screen bg-[#E6E3D6] text-[#22201E]">

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 z-30 bg-[#22201E]/40 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* Sidebar */}
      <AdminSidebar
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      {/* Main Content Area */}
      <div className="min-h-screen min-w-0 lg:pl-64">

        {/* Header */}
        <AdminHeader onMenuClick={openSidebar} />

        {/* Page Content */}
<main className="min-h-[calc(100vh-74px)] w-full px-4 py-5 sm:px-6 lg:px-8">
          <div className="w-full">
            {children}
          </div>

        </main>

      </div>
    </div>
    </RoleGuard>
  );
}
