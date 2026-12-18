import { api } from "@/lib/api";
import type { Project } from "@/types/domain";

export async function getProjects(): Promise<Project[]> {
  const response = await api.get<Project[]>("/api/projects");
  return response.data;
}

export async function getProject(id: string): Promise<Project> {
  const response = await api.get<Project>(`/api/projects/${encodeURIComponent(id)}`);
  return response.data;
}
