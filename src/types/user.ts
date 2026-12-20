import type { UserRole } from "@/types/auth";

export type EditableUserRole = Exclude<UserRole, "SUPER_ADMIN">;

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  role: UserRole;
}

export interface UserDirectoryResponse {
  data: UserProfile[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface UserProfileUpdateInput {
  username: string;
  email: string;
  role: EditableUserRole;
}
