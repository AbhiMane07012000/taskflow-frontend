import { useQuery } from "@tanstack/react-query";
import { getDashboardStats } from "@/lib/services/dashboard.service";
import { queryKeys } from "@/lib/query-keys";

export function useDashboard() {
  return useQuery({
    queryKey: queryKeys.dashboard,
    queryFn: getDashboardStats,
  });
}
