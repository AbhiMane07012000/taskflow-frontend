import { api } from "@/lib/api";
import type {
  UserDirectoryResponse,
  UserProfileUpdateInput,
} from "@/types/user";

export async function getUsers(
  search: string,
  page: number,
  limit: number,
): Promise<UserDirectoryResponse> {
  const response = await api.get<UserDirectoryResponse>("/api/users", {
    params: { search, page, limit },
  });
  return response.data;
}

export async function updateUser(
  id: string,
  input: UserProfileUpdateInput,
): Promise<void> {
  await api.patch(`/api/users/${encodeURIComponent(id)}`, {
    name: input.username,
    email: input.email,
    role: input.role,
  });
}

export async function changeUserPassword(
  id: string,
  newPassword: string,
): Promise<void> {
  await api.put(
    `/api/users/${encodeURIComponent(id)}/password`,
    { newPassword },
  );
}
