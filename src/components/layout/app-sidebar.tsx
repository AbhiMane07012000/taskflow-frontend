
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import {
  ChevronDown,
  LayoutDashboard,
  FolderKanban,
  Users,
  Settings,
  Workflow,
  CreditCard,
} from "lucide-react";

import { useAuth } from "@/components/auth-provider";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { useProjects } from "@/hooks/use-projects";
import { getErrorMessage } from "@/lib/error-message";

// Navigation configuration
const navigationItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Projects",
    url: "/projects",
    icon: FolderKanban,
  },
  {
    title: "Team",
    url: "/team",
    icon: Users,
  },
  {
    title: "Plans",
    url: "/plans",
    icon: CreditCard,
  },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const {
    data: projects,
    isLoading: areProjectsLoading,
    isError: projectsError,
    error,
  } = useProjects();
  const [projectsExpanded, setProjectsExpanded] = useState<boolean | null>(
    null,
  );
  const isProjectsExpanded =
    projectsExpanded ??
    (pathname === "/projects" || pathname.startsWith("/projects/"));
  const isAdministrator =
    user?.role === "ADMIN" || user?.role === "SUPER_ADMIN";

  return (
    <Sidebar>
      {/* Sidebar Header */}
      <SidebarHeader>
        <Link
          href="/dashboard"
          className="flex items-center gap-2 px-2 py-2"
        >
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Workflow className="size-5" />
          </div>

          <span className="text-lg font-bold tracking-tight">
            TaskFlow Pro
          </span>
        </Link>
      </SidebarHeader>

      {/* Sidebar Navigation */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            Workspace
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems
                .filter(
                  (item) =>
                    (item.url !== "/team" || isAdministrator) &&
                    (item.url !== "/plans" ||
                      user?.role === "SUPER_ADMIN"),
                )
                .map((item) => {
                  const isActive =
                    pathname === item.url ||
                    pathname.startsWith(`${item.url}/`);

                  if (item.url === "/projects") {
                    return (
                      <SidebarMenuItem key={item.url}>
                        <SidebarMenuButton
                          isActive={isActive}
                          render={<Link href={item.url} />}
                          tooltip={item.title}
                        >
                          <FolderKanban />
                          <span>{item.title}</span>
                        </SidebarMenuButton>
                        <SidebarMenuAction
                          aria-expanded={isProjectsExpanded}
                          aria-label={
                            isProjectsExpanded
                              ? "Collapse project list"
                              : "Expand project list"
                          }
                          onClick={() =>
                            setProjectsExpanded(!isProjectsExpanded)
                          }
                        >
                          <ChevronDown
                            className={`transition-transform ${
                              isProjectsExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </SidebarMenuAction>
                        {isProjectsExpanded && (
                          <SidebarMenuSub>
                            {areProjectsLoading ? (
                              <SidebarMenuSubItem>
                                <span className="px-2 text-xs text-muted-foreground">
                                  Loading projects...
                                </span>
                              </SidebarMenuSubItem>
                            ) : projectsError ? (
                              <SidebarMenuSubItem>
                                <span
                                  className="px-2 text-xs text-destructive"
                                  role="alert"
                                >
                                  {getErrorMessage(
                                    error,
                                    "Unable to load projects.",
                                  )}
                                </span>
                              </SidebarMenuSubItem>
                            ) : projects?.length ? (
                              projects.map((project) => {
                                const projectIsActive =
                                  pathname ===
                                    `/projects/${encodeURIComponent(project.id)}` ||
                                  pathname.startsWith(
                                    `/projects/${encodeURIComponent(project.id)}/`,
                                  );

                                return (
                                  <SidebarMenuSubItem key={project.id}>
                                    <SidebarMenuSubButton
                                      isActive={projectIsActive}
                                      render={
                                        <Link
                                          href={`/projects/${encodeURIComponent(project.id)}`}
                                        />
                                      }
                                    >
                                      <span>{project.name}</span>
                                    </SidebarMenuSubButton>
                                  </SidebarMenuSubItem>
                                );
                              })
                            ) : (
                              <SidebarMenuSubItem>
                                <span className="px-2 text-xs text-muted-foreground">
                                  No projects yet
                                </span>
                              </SidebarMenuSubItem>
                            )}
                          </SidebarMenuSub>
                        )}
                      </SidebarMenuItem>
                    );
                  }

                  return (
                    <SidebarMenuItem key={item.url}>
                      <SidebarMenuButton
                        render={<Link href={item.url} />}
                        isActive={isActive}
                        tooltip={item.title}
                      >
                        <item.icon />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Sidebar Footer */}
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<Link href="/settings" />}
              isActive={pathname === "/settings"}
              tooltip="Settings"
            >
              <Settings />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
