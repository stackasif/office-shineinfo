"use client";

import RoleGuard from "@/features/auth/RoleGuard";
import { ROLES } from "@/constants";

export default function BrandDashboardLayout({ children }) {
  return (
    <RoleGuard allowedRoles={[ROLES.BRAND, ROLES.ADMIN]}>
      {children}
    </RoleGuard>
  );
}
