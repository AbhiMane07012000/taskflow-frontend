import { api } from "@/lib/api";
import type {
  PaginatedResponse,
  UserListQuery,
  UserSummary,
} from "@/types/domain";

export async function getUsers(
  query: UserListQuery = {}
): Promise<PaginatedResponse<UserSummary>> {
  const response = await api.get<PaginatedResponse<UserSummary>>("/api/users", {
    params: query,
  });
  return response.data;
}
