import { useQuery } from "@tanstack/react-query";

import {
  getProject,
  getProjectUsers,
  getProjects,
  getAssignableUsers,
} from "@/lib/projects";
import { queryKeys } from "@/lib/query-keys";

export function useProjects() {
  return useQuery({
    queryKey: queryKeys.projects,
    queryFn: getProjects,
  });
}

export function useProject(id: string) {
  return useQuery({
    queryKey: queryKeys.project(id),
    queryFn: () => getProject(id),
    enabled: Boolean(id),
  });
}

export function useProjectUsers(id: string, enabled: boolean) {
  return useQuery({
    queryKey: queryKeys.projectUsers(id),
    queryFn: () => getProjectUsers(id),
    enabled: Boolean(id) && enabled,
  });
}

export function useAssignableUsers(
  search: string,
  page: number,
  enabled: boolean,
) {
  return useQuery({
    queryKey: queryKeys.assignableUsers(search, page),
    queryFn: () => getAssignableUsers(search, page),
    enabled,
  });
}
