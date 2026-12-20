
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { OverviewCharts } from "@/components/dashboard/overview-charts";
import { useAuth } from "@/components/auth-provider";
import { useDashboard } from "@/hooks/use-dashboard";
import { getErrorMessage } from "@/lib/error-message";
import type { UserRole } from "@/types/auth";
import type { TaskStatus } from "@/types/dashboard";

const taskStatuses: TaskStatus[] = ["PENDING", "IN_PROGRESS", "COMPLETED"];
const userRoles: UserRole[] = ["SUPER_ADMIN", "ADMIN", "USER"];

const taskStatusLabels: Record<TaskStatus, string> = {
  PENDING: "Pending",
  IN_PROGRESS: "In progress",
  COMPLETED: "Completed",
};

const userRoleLabels: Record<UserRole, string> = {
  SUPER_ADMIN: "Super admin",
  ADMIN: "Admin",
  USER: "User",
};

import {
  Users,
  FolderKanban,
  CheckCircle2,
} from "lucide-react";

export default function DashboardContent() {
  const { user } = useAuth();
  const { data, isLoading, isError, error } = useDashboard();

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6" aria-label="Loading dashboard">
        <div className="space-y-2">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-4 w-72 max-w-full" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <Skeleton className="h-28" key={index} />
          ))}
        </div>
        <div className="grid gap-6 xl:grid-cols-2">
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div
        className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
        role="alert"
      >
        {getErrorMessage(error, "Unable to load dashboard data.")}
      </div>
    );
  }

  if (!data) {
    return (
      <p className="text-sm text-muted-foreground" role="status">
        No dashboard data was returned.
      </p>
    );
  }

  const stats = [
    {
      title: "Total Users",
      value: data.totalUsers,
      icon: Users,
    },
    {
      title: "Projects",
      value: data.totalProjects,
      icon: FolderKanban,
    },
    {
      title: "Tasks",
      value: data.totalTasks,
      icon: CheckCircle2,
    },
  ];

  const taskStatusData = taskStatuses.map((status) => ({
    name: taskStatusLabels[status],
    count: data.taskStatusCount[status] ?? 0,
  }));
  const userRoleData = userRoles.map((role) => ({
    name: userRoleLabels[role],
    count: data.userRoleCount[role] ?? 0,
  }));

  return (
    <div className="min-w-0 flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Workspace-wide project and task overview.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="size-5 text-muted-foreground" />
            </CardHeader>

            <CardContent>
              <div className="text-2xl font-bold">
                {stat.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <OverviewCharts
        taskStatusData={taskStatusData}
        userRoleData={
          user?.role === "SUPER_ADMIN" ? userRoleData : undefined
        }
      />
    </div>
  );
}
