import type { TaskStatus } from "@/types/domain";
import type { UserRole } from "@/types/auth";

export interface DashboardStats {
  totalUsers: number;
  totalProjects: number;
  totalTasks: number;
  taskStatusCount: Partial<Record<TaskStatus, number>>;
  userRoleCount: Partial<Record<UserRole, number>>;
}
