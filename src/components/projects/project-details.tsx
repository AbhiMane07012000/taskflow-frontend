"use client";

import Link from "next/link";
import axios from "axios";
import { useEffect, useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  Lightbulb,
  Pencil,
  Trash2,
  UsersRound,
} from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/components/auth-provider";
import {
  useAssignableUsers,
  useProject,
  useProjectUsers,
} from "@/hooks/use-projects";
import { MarkdownContent } from "@/components/markdown-content";
import { ProjectTasksBoard } from "@/components/projects/project-tasks-board";
import { getErrorMessage } from "@/lib/error-message";
import {
  addProjectUser,
  deleteProject,
  getProjectTaskSuggestions,
  removeProjectUser,
  updateProject,
} from "@/lib/projects";
import { queryKeys } from "@/lib/query-keys";

interface ProjectDetailsProps {
  projectId: string;
}

export function ProjectDetails({ projectId }: ProjectDetailsProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const {
    data: project,
    isLoading,
    isError,
    error,
  } = useProject(projectId);
  const isAdministrator =
    user?.role === "ADMIN" || user?.role === "SUPER_ADMIN";
  const canEdit = isAdministrator || user?.id === project?.createdById;
  const canDelete = user?.role === "SUPER_ADMIN";
  const canView = Boolean(
    user &&
      project &&
      (isAdministrator || user.id === project.createdById),
  );
  const membersQuery = useProjectUsers(projectId, canView);
  const [suggestions, setSuggestions] = useState<string | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isManageMembersOpen, setIsManageMembersOpen] = useState(false);
  const [projectNotice, setProjectNotice] = useState<string | null>(null);
  const [assignmentNotice, setAssignmentNotice] = useState<{
    message: string;
    isWarning: boolean;
  } | null>(null);
  const [memberSearch, setMemberSearch] = useState("");
  const [debouncedMemberSearch, setDebouncedMemberSearch] = useState("");
  const [memberPage, setMemberPage] = useState(1);

  useEffect(() => {
    const timeoutId = window.setTimeout(
      () => setDebouncedMemberSearch(memberSearch.trim()),
      250,
    );
    return () => window.clearTimeout(timeoutId);
  }, [memberSearch]);

  const assignableUsersQuery = useAssignableUsers(
    debouncedMemberSearch,
    memberPage,
    isManageMembersOpen,
  );
  const noMatchingUsers =
    assignableUsersQuery.isError &&
    axios.isAxiosError(assignableUsersQuery.error) &&
    assignableUsersQuery.error.response?.status === 404;

  const updateMutation = useMutation({
    mutationFn: (input: { name: string; description: string }) =>
      updateProject(projectId, {
        name: input.name,
        description: input.description,
      }),
    onSuccess: async () => {
      setIsEditOpen(false);
      setProjectNotice("Project details saved.");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.project(projectId) }),
        queryClient.invalidateQueries({ queryKey: queryKeys.projects }),
      ]);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteProject(projectId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.projects });
      router.push("/projects");
    },
  });

  const suggestionsMutation = useMutation({
    mutationFn: () => getProjectTaskSuggestions(projectId),
    onSuccess: (response) => setSuggestions(response.data),
  });

  const removeMemberMutation = useMutation({
    mutationFn: (userId: string) => removeProjectUser(projectId, userId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: queryKeys.projectUsers(projectId),
      });
    },
  });

  const addMemberMutation = useMutation({
    mutationFn: (userId: string) => addProjectUser(projectId, userId),
    onMutate: () => setAssignmentNotice(null),
    onSuccess: async (response) => {
      setAssignmentNotice({
        message: [response.message, ...response.warnings].join(" "),
        isWarning: response.warnings.length > 0,
      });
      await queryClient.invalidateQueries({
        queryKey: queryKeys.projectUsers(projectId),
      });
    },
  });

  function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    updateMutation.mutate({
      name: String(formData.get("name") ?? "").trim(),
      description: String(formData.get("description") ?? "").trim(),
    });
  }

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (isError || !project) {
    return (
      <div className="flex flex-col gap-4">
        <Link
          className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          href="/projects"
        >
          <ArrowLeft className="size-4" />
          Back to projects
        </Link>
        <div
          className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
          role="alert"
        >
          {isError
            ? getErrorMessage(error, "Unable to load this project.")
            : "Project not found."}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <Link
        className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        href="/projects"
      >
        <ArrowLeft className="size-4" />
        Back to projects
      </Link>

      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{project.name}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Created {new Date(project.createdAt).toLocaleDateString()}
          </p>
        </div>
        {canDelete && (
          <Button
            disabled={deleteMutation.isPending}
            onClick={() => {
              if (window.confirm(`Delete "${project.name}"? This cannot be undone.`)) {
                deleteMutation.mutate();
              }
            }}
            variant="destructive"
          >
            <Trash2 />
            {deleteMutation.isPending ? "Deleting..." : "Delete project"}
          </Button>
        )}
      </header>

      {deleteMutation.isError && (
        <p className="text-sm text-destructive" role="alert">
          {getErrorMessage(deleteMutation.error, "Unable to delete project.")}
        </p>
      )}

      <section className="rounded-xl border bg-card p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-semibold">Project details</h2>
          {canEdit && (
            <Button
              aria-label="Edit project details"
              onClick={() => {
                setProjectNotice(null);
                setIsEditOpen(true);
              }}
              size="icon-sm"
              variant="ghost"
            >
              <Pencil />
            </Button>
          )}
        </div>
        <dl className="mt-4 grid max-w-3xl gap-4">
          <div className="flex flex-col gap-1">
            <dt className="text-sm font-medium">Name</dt>
            <dd className="text-sm text-muted-foreground">{project.name}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-sm font-medium">Description</dt>
            <dd className="whitespace-pre-wrap text-sm text-muted-foreground">
              {project.description || "No description provided."}
            </dd>
          </div>
        </dl>
        {projectNotice && (
          <p className="mt-4 text-sm text-muted-foreground" role="status">
            {projectNotice}
          </p>
        )}
      </section>

      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Edit project details</DialogTitle>
            <DialogDescription>
              Update the project name and description.
            </DialogDescription>
          </DialogHeader>
          <form
            className="flex flex-col gap-4"
            key={project.updatedAt}
            onSubmit={handleUpdate}
          >
            <div className="flex flex-col gap-2">
              <Label htmlFor="project-name">Name</Label>
              <Input
                autoFocus
                defaultValue={project.name}
                id="project-name"
                maxLength={120}
                name="name"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="project-description">Description</Label>
              <textarea
                className="min-h-28 rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                defaultValue={project.description ?? ""}
                id="project-description"
                name="description"
              />
            </div>
            {updateMutation.isError && (
              <p className="text-sm text-destructive" role="alert">
                {getErrorMessage(
                  updateMutation.error,
                  "Unable to update project.",
                )}
              </p>
            )}
            <DialogFooter>
              <Button
                onClick={() => setIsEditOpen(false)}
                type="button"
                variant="outline"
              >
                Cancel
              </Button>
              <Button disabled={updateMutation.isPending} type="submit">
                {updateMutation.isPending ? "Saving..." : "Save changes"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {canView && (
        <section className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-semibold">Project members</h2>
            {isAdministrator && (
              <Button
                onClick={() => {
                  setAssignmentNotice(null);
                  setIsManageMembersOpen(true);
                }}
                size="sm"
                variant="outline"
              >
                <UsersRound />
                Manage members
              </Button>
            )}
          </div>
          {membersQuery.isLoading ? (
            <div className="mt-4 flex flex-col gap-2">
              <Skeleton className="h-10" />
              <Skeleton className="h-10" />
            </div>
          ) : membersQuery.isError ? (
            <p className="mt-3 text-sm text-destructive" role="alert">
              {getErrorMessage(
                membersQuery.error,
                "Unable to load project members.",
              )}
            </p>
          ) : membersQuery.data?.length ? (
            <ul className="mt-3 divide-y">
              {membersQuery.data.map((member) => (
                <li
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                  key={member.id}
                >
                  <div className="flex min-w-0 flex-col">
                    <span className="font-medium">{member.username}</span>
                    <span className="text-muted-foreground">{member.email}</span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">
              No members are assigned to this project.
            </p>
          )}
        </section>
      )}

      {isAdministrator && (
        <section className="rounded-xl border bg-card p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold">AI task suggestions</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Generate task ideas from the project description.
              </p>
            </div>
            <Button
              disabled={suggestionsMutation.isPending}
              onClick={() => suggestionsMutation.mutate()}
              variant="outline"
            >
              <Lightbulb />
              {suggestionsMutation.isPending
                ? "Generating..."
                : "Suggest tasks"}
            </Button>
          </div>
          {suggestionsMutation.isError && (
            <p className="mt-4 text-sm text-destructive" role="alert">
              {getErrorMessage(
                suggestionsMutation.error,
                "Unable to generate task suggestions.",
              )}
            </p>
          )}
          {suggestions && (
            <div className="mt-4 overflow-x-auto rounded-lg bg-muted/50 p-4">
              <MarkdownContent content={suggestions} />
            </div>
          )}
        </section>
      )}

      <ProjectTasksBoard projectId={projectId} />

      <Dialog
        open={isManageMembersOpen}
        onOpenChange={setIsManageMembersOpen}
      >
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Manage members</DialogTitle>
            <DialogDescription>
              Add or remove people from {project.name}.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <section className="flex flex-col gap-2">
              <h3 className="text-sm font-medium">Current members</h3>
              {membersQuery.isLoading ? (
                <div className="flex flex-col gap-2">
                  <Skeleton className="h-12" />
                  <Skeleton className="h-12" />
                </div>
              ) : membersQuery.isError ? (
                <p className="text-sm text-destructive" role="alert">
                  {getErrorMessage(
                    membersQuery.error,
                    "Unable to load project members.",
                  )}
                </p>
              ) : membersQuery.data?.length ? (
                <ul className="divide-y rounded-lg border">
                  {membersQuery.data.map((member) => (
                    <li
                      className="flex items-center justify-between gap-3 p-3"
                      key={member.id}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {member.username}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {member.email}
                        </p>
                      </div>
                      <Button
                        disabled={removeMemberMutation.isPending}
                        onClick={() => removeMemberMutation.mutate(member.id)}
                        size="sm"
                        type="button"
                        variant="ghost"
                      >
                        {removeMemberMutation.isPending &&
                        removeMemberMutation.variables === member.id
                          ? "Removing..."
                          : "Remove"}
                      </Button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="rounded-lg border border-dashed p-3 text-sm text-muted-foreground">
                  No members are assigned to this project.
                </p>
              )}
              {removeMemberMutation.isError && (
                <p className="text-sm text-destructive" role="alert">
                  {getErrorMessage(
                    removeMemberMutation.error,
                    "Unable to remove project member.",
                  )}
                </p>
              )}
            </section>

            <section className="flex flex-col gap-3 border-t pt-4">
              <h3 className="text-sm font-medium">Add members</h3>
            <div className="flex flex-col gap-2">
              <Label htmlFor="member-search">Search by username</Label>
              <Input
                autoFocus
                id="member-search"
                onChange={(event) => {
                  setMemberSearch(event.target.value);
                  setMemberPage(1);
                }}
                placeholder="Type a username..."
                value={memberSearch}
              />
            </div>
            {assignableUsersQuery.isLoading ? (
              <div className="flex flex-col gap-2">
                <Skeleton className="h-14" />
                <Skeleton className="h-14" />
              </div>
            ) : assignableUsersQuery.isError && !noMatchingUsers ? (
              <p className="text-sm text-destructive" role="alert">
                {getErrorMessage(
                  assignableUsersQuery.error,
                  "Unable to load users.",
                )}
              </p>
            ) : assignableUsersQuery.data?.data.length ? (
              <ul className="divide-y rounded-lg border">
                {assignableUsersQuery.data.data.map((candidate) => {
                  const isAssigned = membersQuery.data?.some(
                    (member) => member.id === candidate.id,
                  );

                  return (
                    <li
                      className="flex items-center justify-between gap-3 p-3"
                      key={candidate.id}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {candidate.username}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {candidate.email}
                        </p>
                      </div>
                      <Button
                        disabled={isAssigned || addMemberMutation.isPending}
                        onClick={() => addMemberMutation.mutate(candidate.id)}
                        size="sm"
                        type="button"
                      >
                        {isAssigned
                          ? "Assigned"
                          : addMemberMutation.isPending &&
                              addMemberMutation.variables === candidate.id
                            ? "Assigning..."
                            : "Assign"}
                      </Button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground">
                No users found.
              </p>
            )}
            {addMemberMutation.isError && (
              <p className="text-sm text-destructive" role="alert">
                {getErrorMessage(
                  addMemberMutation.error,
                  "Unable to assign user.",
                )}
              </p>
            )}
            {assignmentNotice && (
              <p
                className={
                  assignmentNotice.isWarning
                    ? "text-sm text-destructive"
                    : "text-sm text-muted-foreground"
                }
                role={assignmentNotice.isWarning ? "alert" : "status"}
              >
                {assignmentNotice.message}
              </p>
            )}
            {assignableUsersQuery.data && (
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <Button
                  disabled={memberPage <= 1}
                  onClick={() => setMemberPage((page) => page - 1)}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  Previous
                </Button>
                <span>
                  Page {memberPage} of{" "}
                  {assignableUsersQuery.data.meta.totalPages}
                </span>
                <Button
                  disabled={
                    memberPage >= assignableUsersQuery.data.meta.totalPages
                  }
                  onClick={() => setMemberPage((page) => page + 1)}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  Next
                </Button>
              </div>
            )}
            </section>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
