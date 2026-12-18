"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { useAuth } from "@/components/auth-provider";

export function AuthGuard({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) router.replace("/login");
  }, [isAuthenticated, isLoading, router]);

  if (isLoading || !isAuthenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center gap-3 text-sm text-muted-foreground" aria-live="polite">
        <LoaderCircle className="animate-spin" aria-hidden="true" />
        <span>{isLoading ? "Restoring your session…" : "Taking you to sign in…"}</span>
      </main>
    );
  }

  return children;
}
