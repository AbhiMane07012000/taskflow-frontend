import { api } from "@/lib/api";
import type { Task } from "@/types/domain";

export async function getTasks(): Promise<Task[]> {
  const response = await api.get<Task[]>("/api/tasks");
  return response.data;
}

export async function getTask(id: string): Promise<Task> {
  const response = await api.get<Task>(`/api/tasks/${encodeURIComponent(id)}`);
  return response.data;
}
