"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/auth/AuthContext";
import { ROLES } from "@/constants";

export default function RoleGuard({ allowedRoles, children }) {
  const router = useRouter();
  const { firebaseUser, role, loading } = useAuth();

  useEffect(() => {
    if (loading) return;

    // Not signed in -> must login first
    if (!firebaseUser) {
      router.replace("/login");
      return;
    }

    // Signed in, check role once loaded from MongoDB
    if (role && !allowedRoles.includes(role)) {
      if (role === ROLES.ADMIN) {
        router.replace("/admin");
      } else if (role === ROLES.CREATOR) {
        router.replace("/creator");
      } else {
        router.replace("/dashboard");
      }
    }
  }, [firebaseUser, role, loading, allowedRoles, router]);

  if (loading || !firebaseUser || !role || !allowedRoles.includes(role)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#E6E3D6] text-xs text-[#777368]">
        Checking account access...
      </div>
    );
  }

  return <>{children}</>;
}
