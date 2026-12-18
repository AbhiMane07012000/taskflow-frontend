
"use client";

import { usePathname } from "next/navigation";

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

  return (
    <header className="flex min-h-16 items-center gap-4 border-b bg-background/90 px-4 sm:px-6">
      <SidebarTrigger aria-label="Toggle navigation" />
      <Separator orientation="vertical" className="h-6" />
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold">{pageTitle}</p>
        <p className="hidden text-xs text-muted-foreground sm:block">
          TaskFlow workspace
        </p>
      </div>
    </header>
  );
}
