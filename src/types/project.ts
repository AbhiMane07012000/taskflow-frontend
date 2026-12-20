import type { UserProfile } from "@/types/user";

export type { UserDirectoryResponse } from "@/types/user";

export interface Project {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  createdById: string;
}

export interface ProjectInput {
  name: string;
  description?: string;
}

export type ProjectUser = UserProfile;

export interface ProjectAssignmentResponse {
  message: string;
  warnings: string[];
}

export interface ProjectTaskSuggestions {
  status: string;
  data: string;
}
