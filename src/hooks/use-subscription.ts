import { useQuery } from "@tanstack/react-query";

import { getCurrentSubscription, getPaymentHistory } from "@/lib/plans";
import { queryKeys } from "@/lib/query-keys";

export function useCurrentSubscription() {
  return useQuery({
    queryKey: queryKeys.subscription,
    queryFn: getCurrentSubscription,
  });
}

export function usePaymentHistory() {
  return useQuery({
    queryKey: queryKeys.paymentHistory,
    queryFn: getPaymentHistory,
  });
}
