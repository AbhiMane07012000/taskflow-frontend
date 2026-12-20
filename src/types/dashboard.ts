
import type { UserRole } from "@/types/auth";

export type TaskStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED";

export interface DashboardStats {
  totalUsers: number;
  totalProjects: number;
  totalTasks: number;
  taskStatusCount: Partial<Record<TaskStatus, number>>;
  userRoleCount: Partial<Record<UserRole, number>>;
}
