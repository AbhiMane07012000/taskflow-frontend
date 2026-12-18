import { useQuery } from "@tanstack/react-query";
import { getNotifications } from "@/lib/services/notification.service";
import { queryKeys } from "@/lib/query-keys";

export function useNotifications() {
  return useQuery({
    queryKey: queryKeys.notifications,
    queryFn: getNotifications,
  });
}
