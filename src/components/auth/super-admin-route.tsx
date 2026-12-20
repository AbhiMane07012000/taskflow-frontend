"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/components/auth-provider";

interface SuperAdminRouteProps {
  children: ReactNode;
}

export function SuperAdminRoute({ children }: SuperAdminRouteProps) {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();
  const isSuperAdmin = user?.role === "SUPER_ADMIN";

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) {
      router.replace("/login");
    } else if (!isSuperAdmin) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, isLoading, isSuperAdmin, router]);

  if (isLoading || !isAuthenticated || !isSuperAdmin) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
        <p className="text-sm text-muted-foreground">
          {isLoading ? "Restoring your session..." : "Checking access..."}
        </p>
      </main>
    );
  }

  return children;
}
