import type { UserListQuery } from "@/types/domain";

export const queryKeys = {
  dashboard: ["dashboard"] as const,
  projects: {
    all: ["projects"] as const,
    detail: (id: string) => ["projects", id] as const,
  },
  tasks: {
    all: ["tasks"] as const,
    detail: (id: string) => ["tasks", id] as const,
    comments: (taskId: string) => ["tasks", taskId, "comments"] as const,
    commentSummary: (taskId: string) =>
      ["tasks", taskId, "comment-summary"] as const,
  },
  users: (query: UserListQuery) => ["users", query] as const,
  notifications: ["notifications"] as const,
  plans: ["plans"] as const,
};
