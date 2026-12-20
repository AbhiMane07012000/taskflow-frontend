import type { UserRole } from "@/types/auth";

export type TaskStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED";

export interface TaskAssignee {
  id: string;
  username: string;
  email: string;
  role: UserRole;
}

export interface TaskProject {
  id: string;
  name: string;
  createdById: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
  createdById: string;
  projectId: string;
  project?: TaskProject;
  assignees: TaskAssignee[];
  warnings?: string[];
}

export interface TaskInput {
  title: string;
  description: string;
  projectId: string;
}

export interface TaskUpdateInput {
  title?: string;
  description?: string;
  status?: TaskStatus;
}

export interface TaskAssignmentResponse {
  message: string;
  warnings: string[];
}

export interface TaskComment {
  id: string;
  taskId: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  createdById: string;
  createdBy: {
    id: string;
    username: string;
  };
  imageUrl: string | null;
}

export interface TaskCommentSummary {
  success: boolean;
  data: string;
}
