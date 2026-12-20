import { api } from "@/lib/api";
import { getUsers } from "@/lib/users";
import type {
  Project,
  ProjectAssignmentResponse,
  ProjectInput,
  ProjectTaskSuggestions,
  ProjectUser,
} from "@/types/project";
import type { UserDirectoryResponse } from "@/types/user";

export async function getProjects(): Promise<Project[]> {
  const response = await api.get<Project[]>("/api/projects");
  return response.data;
}

export async function getProject(id: string): Promise<Project> {
  const response = await api.get<Project>(
    `/api/projects/${encodeURIComponent(id)}`,
  );
  return response.data;
}

export async function createProject(input: ProjectInput): Promise<Project> {
  const response = await api.post<Project>("/api/projects", input);
  return response.data;
}

export async function updateProject(
  id: string,
  input: ProjectInput,
): Promise<Project> {
  const response = await api.patch<Project>(
    `/api/projects/${encodeURIComponent(id)}`,
    input,
  );
  return response.data;
}

export async function deleteProject(id: string): Promise<void> {
  await api.delete(`/api/projects/${encodeURIComponent(id)}`);
}

export async function getProjectUsers(id: string): Promise<ProjectUser[]> {
  const response = await api.get<ProjectUser[]>(
    `/api/projects/${encodeURIComponent(id)}/users`,
  );
  return response.data;
}

export async function getAssignableUsers(
  search: string,
  page: number,
): Promise<UserDirectoryResponse> {
  return getUsers(search, page, 20);
}

export async function addProjectUser(
  projectId: string,
  userId: string,
): Promise<ProjectAssignmentResponse> {
  const response = await api.post<ProjectAssignmentResponse>(
    `/api/projects/${encodeURIComponent(projectId)}/users`,
    { userId },
  );
  return response.data;
}

export async function removeProjectUser(
  projectId: string,
  userId: string,
): Promise<void> {
  await api.delete(`/api/projects/${encodeURIComponent(projectId)}/users`, {
    data: { userId },
  });
}

export async function getProjectTaskSuggestions(
  id: string,
): Promise<ProjectTaskSuggestions> {
  const response = await api.get<ProjectTaskSuggestions>(
    `/api/projects/${encodeURIComponent(id)}/tasks/suggestions`,
  );
  return response.data;
}
