
"use client";

import { LogOut, Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useAuth } from "@/components/auth-provider";
import { NotificationsMenu } from "@/components/layout/notifications-menu";

export function AppHeader() {
  const { user, logout } = useAuth();

  return (
    <header className="flex h-16 items-center gap-4 border-b px-6">
      <SidebarTrigger />

      <Separator orientation="vertical" className="h-6" />

      <div className="relative hidden w-full max-w-sm md:block">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          placeholder="Search projects, tasks..."
          className="pl-9"
        />
      </div>

      <div className="ml-auto">
        <span className="mr-3 hidden text-sm text-muted-foreground sm:inline">
          {user?.username}
        </span>
        <NotificationsMenu />
        <Button
          className="ml-1"
          variant="ghost"
          size="icon"
          aria-label="Sign out"
          onClick={() => void logout()}
        >
          <LogOut className="size-5" />
        </Button>
      </div>
    </header>
  );
}
