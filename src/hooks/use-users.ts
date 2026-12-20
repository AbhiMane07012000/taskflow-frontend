import { useQuery } from "@tanstack/react-query";

import { getUsers } from "@/lib/users";
import { queryKeys } from "@/lib/query-keys";

const USERS_PER_PAGE = 20;

export function useUsers(search: string, page: number, enabled: boolean) {
  return useQuery({
    queryKey: queryKeys.userDirectory(search, page),
    queryFn: () => getUsers(search, page, USERS_PER_PAGE),
    enabled,
  });
}
