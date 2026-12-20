import { useQuery } from "@tanstack/react-query";

import { getTask, getTasks } from "@/lib/tasks";
import { queryKeys } from "@/lib/query-keys";

export function useTasks() {
  return useQuery({
    queryKey: queryKeys.tasks,
    queryFn: getTasks,
  });
}

export function useTask(id: string, enabled = true) {
  return useQuery({
    queryKey: queryKeys.task(id),
    queryFn: () => getTask(id),
    enabled: Boolean(id) && enabled,
  });
}
