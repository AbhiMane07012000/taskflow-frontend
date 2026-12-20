import { api } from "@/lib/api";
import type {
  Task,
  TaskAssignmentResponse,
  TaskAssignee,
  TaskComment,
  TaskCommentSummary,
  TaskInput,
  TaskUpdateInput,
} from "@/types/task";

interface TaskResponse extends Omit<Task, "assignees"> {
  TaskUsers?: Array<{ user: TaskAssignee }>;
  assignees?: TaskAssignee[];
}

function normalizeTask(task: TaskResponse): Task {
  return {
    ...task,
    assignees:
      task.assignees ?? task.TaskUsers?.map(({ user }) => user) ?? [],
  };
}

export async function getTasks(): Promise<Task[]> {
  const response = await api.get<TaskResponse[]>("/api/tasks");
  return response.data.map(normalizeTask);
}

export async function getTask(id: string): Promise<Task> {
  const response = await api.get<TaskResponse>(
    `/api/tasks/${encodeURIComponent(id)}`,
  );
  return normalizeTask(response.data);
}

export async function createTask(input: TaskInput): Promise<Task> {
  const response = await api.post<TaskResponse>("/api/tasks", input);
  return normalizeTask(response.data);
}

export async function updateTask(
  id: string,
  input: TaskUpdateInput,
): Promise<Task> {
  const response = await api.patch<TaskResponse>(
    `/api/tasks/${encodeURIComponent(id)}`,
    input,
  );
  return normalizeTask(response.data);
}

export async function getTaskAssignees(id: string): Promise<TaskAssignee[]> {
  const response = await api.get<TaskAssignee[]>(
    `/api/tasks/${encodeURIComponent(id)}/assignees`,
  );
  return response.data;
}

export async function addTaskAssignee(
  taskId: string,
  userId: string,
): Promise<TaskAssignmentResponse> {
  const response = await api.patch<TaskAssignmentResponse>(
    `/api/tasks/${encodeURIComponent(taskId)}/assign`,
    { userId },
  );
  return response.data;
}

export async function removeTaskAssignee(
  taskId: string,
  userId: string,
): Promise<void> {
  await api.delete(`/api/tasks/${encodeURIComponent(taskId)}/remove`, {
    data: { userId },
  });
}

export async function deleteTask(id: string): Promise<void> {
  await api.delete(`/api/tasks/${encodeURIComponent(id)}`);
}

export async function getTaskComments(id: string): Promise<TaskComment[]> {
  const response = await api.get<{ success: boolean; data: TaskComment[] }>(
    `/api/tasks/${encodeURIComponent(id)}/comments`,
  );
  return response.data.data;
}

export async function createTaskComment(
  taskId: string,
  content: string,
  image?: File,
): Promise<void> {
  if (image) {
    const formData = new FormData();
    formData.append("taskId", taskId);
    formData.append("content", content);
    formData.append("image", image);

    await api.post("/api/comments", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return;
  }

  await api.post("/api/comments", { taskId, content });
}

export async function updateTaskComment(
  commentId: string,
  content: string,
): Promise<void> {
  await api.patch(`/api/comments/${encodeURIComponent(commentId)}`, {
    content,
  });
}

export async function deleteTaskComment(commentId: string): Promise<void> {
  await api.delete(`/api/comments/${encodeURIComponent(commentId)}`);
}

export async function getTaskCommentSummary(
  id: string,
): Promise<TaskCommentSummary> {
  const response = await api.get<TaskCommentSummary>(
    `/api/tasks/${encodeURIComponent(id)}/summary`,
  );
  return response.data;
}
