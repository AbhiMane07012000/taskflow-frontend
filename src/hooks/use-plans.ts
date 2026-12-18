import { useQuery } from "@tanstack/react-query";
import { getPlans } from "@/lib/services/plan.service";
import { queryKeys } from "@/lib/query-keys";

export function usePlans() {
  return useQuery({
    queryKey: queryKeys.plans,
    queryFn: getPlans,
  });
}
