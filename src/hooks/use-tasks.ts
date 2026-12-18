import { useQuery } from "@tanstack/react-query";
import { getTask, getTasks } from "@/lib/services/task.service";
import { queryKeys } from "@/lib/query-keys";

export function useTasks() {
  return useQuery({
    queryKey: queryKeys.tasks.all,
    queryFn: getTasks,
  });
}

export function useTask(id: string) {
  return useQuery({
    queryKey: queryKeys.tasks.detail(id),
    queryFn: () => getTask(id),
    enabled: Boolean(id),
  });
}
