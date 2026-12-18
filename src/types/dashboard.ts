
export interface DashboardStats {
  totalUsers: number;
  totalProjects: number;
  totalTasks: number;

  taskStatusCount: Record<string, number>;

  userRoleCount: {
    SUPER_ADMIN: number;
    ADMIN: number;
    USER: number;
  };
}
