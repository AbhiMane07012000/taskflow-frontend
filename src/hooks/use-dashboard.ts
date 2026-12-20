import { useQuery } from "@tanstack/react-query";

import { getDashboardStats } from "@/lib/dashboard";
import { queryKeys } from "@/lib/query-keys";

export function useDashboard() {
  return useQuery({
    queryKey: queryKeys.dashboard,
    queryFn: getDashboardStats,
  });
}
