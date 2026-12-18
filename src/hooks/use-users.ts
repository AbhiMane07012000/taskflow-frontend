import { useQuery } from "@tanstack/react-query";
import { getUsers } from "@/lib/services/user.service";
import { queryKeys } from "@/lib/query-keys";
import type { UserListQuery } from "@/types/domain";

export function useUsers(query: UserListQuery = {}) {
  return useQuery({
    queryKey: queryKeys.users(query),
    queryFn: () => getUsers(query),
  });
}
