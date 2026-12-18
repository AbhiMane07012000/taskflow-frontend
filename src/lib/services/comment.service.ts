import { api } from "@/lib/api";
import type {
  Comment,
  CommentMutationResponse,
  CommentSummaryResponse,
  CreateCommentRequest,
} from "@/types/domain";

interface TaskCommentsResponse {
  success: boolean;
  data: Comment[];
}

export async function getTaskComments(taskId: string): Promise<Comment[]> {
  const response = await api.get<TaskCommentsResponse>(
    `/api/tasks/${encodeURIComponent(taskId)}/comments`
  );
  return response.data.data;
}

export async function getTaskCommentSummary(
  taskId: string
): Promise<CommentSummaryResponse> {
  const response = await api.get<CommentSummaryResponse>(
    `/api/tasks/${encodeURIComponent(taskId)}/summary`
  );
  return response.data;
}

export async function createComment(
  input: CreateCommentRequest
): Promise<CommentMutationResponse> {
  const formData = new FormData();
  formData.append("content", input.content);
  formData.append("taskId", input.taskId);

  if (input.image) {
    formData.append("image", input.image);
  }

  const response = await api.post<CommentMutationResponse>(
    "/api/comments",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return response.data;
}
