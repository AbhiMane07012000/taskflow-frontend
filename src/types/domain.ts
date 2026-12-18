import type { UserRole } from "@/types/auth";

export type TaskStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED";
export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";
export type NotificationType =
  | "TASK_ASSIGNED"
  | "TASK_UPDATED"
  | "TASK_COMMENT_MENTION"
  | "PROJECT_UPDATED";
export type PlanType = "FREE" | "PRO" | "PREMIUM";
export type BillingType = "MONTHLY" | "YEARLY";
export type SubscriptionStatus = "ACTIVE" | "CANCELLED" | "EXPIRED";

export interface ApiMessage {
  message: string;
}

export interface ApiEnvelope<T> {
  status: string;
  data: T;
  message?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  createdById: string;
}

export interface CreateProjectRequest {
  name: string;
  description?: string;
}

export interface UpdateProjectRequest {
  name?: string;
  description?: string | null;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  taskPriority: TaskPriority;
  startDate: string | null;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
  createdById: string;
  projectId: string;
}

export interface CreateTaskRequest {
  title: string;
  description: string;
  projectId: string;
}

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  status?: TaskStatus;
}

export interface UserSummary {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  subscription?: {
    id: string;
    planId: string;
    status: SubscriptionStatus;
    startDate: string;
    endDate: string | null;
  } | null;
}

export interface UserListQuery {
  search?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface Comment {
  id: string;
  content: string;
  imageUrl: string | null;
  imagePublicId: string | null;
  createdAt: string;
  updatedAt: string;
  createdById: string;
  taskId: string;
}

export interface CreateCommentRequest {
  content: string;
  taskId: string;
  image?: File;
}

export interface CommentMutationResponse {
  success: boolean;
  message: string;
  comment: Comment;
}

export interface CommentSummaryResponse {
  success: boolean;
  data: string;
}

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
  userId: string;
}

export interface Plan {
  id: string;
  name: PlanType;
  price: number;
  billingCycle: BillingType;
  maxProjects: number;
  maxMembers: number;
  maxTasks: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderRequest {
  planId: string;
}

export interface CreateOrderResponse {
  status: string;
  message: string;
  data: {
    orderId: string;
    amount: number;
    currency: string;
    plan: PlanType;
  };
}
