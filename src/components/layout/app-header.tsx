
"use client";

import { usePathname, useRouter } from "next/navigation";
import { LogOut, LoaderCircle } from "lucide-react";
import { useState } from "react";

import { useAuth } from "@/components/auth-provider";
import { Button } from "@/components/ui/button";

import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

const routeTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/projects": "Projects",
  "/tasks": "My tasks",
  "/users": "Team",
  "/notifications": "Notifications",
  "/settings": "Settings",
};

export function AppHeader() {
  const pathname = usePathname();
  const pageTitle = routeTitles[pathname] ?? "Workspace";
  const router = useRouter();
  const { user, logout } = useAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut() {
    setIsSigningOut(true);
    try {
      await logout();
      router.replace("/login");
    } catch {
      router.replace("/login?logout=unconfirmed");
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <header className="flex min-h-16 items-center gap-4 border-b bg-background/90 px-4 sm:px-6">
      <SidebarTrigger aria-label="Toggle navigation" />
      <Separator orientation="vertical" className="h-6" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{pageTitle}</p>
        <p className="hidden text-xs text-muted-foreground sm:block">
          TaskFlow workspace
        </p>
      </div>
      <p className="hidden max-w-48 truncate text-xs text-muted-foreground md:block">{user?.email}</p>
      <Button variant="outline" size="sm" onClick={() => void handleSignOut()} disabled={isSigningOut} aria-label="Sign out">
        {isSigningOut ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : <LogOut aria-hidden="true" />}
        <span className="hidden sm:inline">{isSigningOut ? "Signing out" : "Sign out"}</span>
      </Button>
    </header>
  );
}
