
"use client";

import { useQuery } from "@tanstack/react-query";

import { getDashboardStats } from "@/lib/dashboard";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Users,
  FolderKanban,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

export default function DashboardPage() {
  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: getDashboardStats,
  });

  if (isLoading) {
    return <p>Loading dashboard...</p>;
  }

  if (isError) {
    return (
      <div className="text-destructive">
        Failed to load dashboard: {error.message}
      </div>
    );
  }

  if (!data) {
    return <p className="text-muted-foreground">Dashboard data is unavailable.</p>;
  }

  const stats = [
    {
      title: "Total Users",
      value: data.totalUsers,
      icon: Users,
    },
    {
      title: "Total Projects",
      value: data.totalProjects,
      icon: FolderKanban,
    },
    {
      title: "Total Tasks",
      value: data.totalTasks,
      icon: CheckCircle2,
    },
    {
      title: "Admins",
      value: data.userRoleCount.ADMIN,
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s your workspace overview.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
    </div>
  );
}
