import { useQuery } from "@tanstack/react-query";
import {
  getTaskCommentSummary,
  getTaskComments,
} from "@/lib/services/comment.service";
import { queryKeys } from "@/lib/query-keys";

export function useTaskComments(taskId: string) {
  return useQuery({
    queryKey: queryKeys.tasks.comments(taskId),
    queryFn: () => getTaskComments(taskId),
    enabled: Boolean(taskId),
  });
}

export function useTaskCommentSummary(taskId: string) {
  return useQuery({
    queryKey: queryKeys.tasks.commentSummary(taskId),
    queryFn: () => getTaskCommentSummary(taskId),
    enabled: Boolean(taskId),
  });
}
