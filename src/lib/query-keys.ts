export const queryKeys = {
  dashboard: ["dashboard"] as const,
  tasks: ["tasks"] as const,
  task: (id: string) => ["tasks", id] as const,
  taskComments: (id: string) => ["tasks", id, "comments"] as const,
  projects: ["projects"] as const,
  project: (id: string) => ["projects", id] as const,
  projectUsers: (id: string) => ["projects", id, "users"] as const,
  users: ["users"] as const,
  notifications: (userId: string) => ["notifications", userId] as const,
  plans: ["plans"] as const,
  subscription: ["subscription"] as const,
  paymentHistory: ["payment-history"] as const,
  userDirectory: (search: string, page: number) =>
    ["users", "directory", search, page] as const,
  assignableUsers: (search: string, page: number) =>
    ["users", "assignable", search, page] as const,
};
