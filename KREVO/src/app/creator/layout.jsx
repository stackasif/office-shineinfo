"use client";

import { useState } from "react";
import CreatorSidebar from "@/features/creators/components/dashboard/CreatorSidebar";
import CreatorHeader from "@/features/creators/components/dashboard/CreatorHeader";
import RoleGuard from "@/features/auth/RoleGuard";
import { ROLES } from "@/constants";

export default function CreatorLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <RoleGuard allowedRoles={[ROLES.CREATOR, ROLES.ADMIN]}>
      <div className="min-h-screen bg-[#E6E3D6] text-[#22201E]">
        <CreatorSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
        <CreatorHeader onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="px-4 pb-12 pt-24 sm:px-6 lg:pl-[270px] lg:pr-8">
          {children}
        </main>
      </div>
    </RoleGuard>
  );
}
