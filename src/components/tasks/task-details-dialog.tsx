"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Pencil, Trash2, UserRoundPlus, X } from "lucide-react";

import { useAuth } from "@/components/auth-provider";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { TaskCommentsPanel } from "@/components/tasks/task-comments-panel";
import { useProjectUsers } from "@/hooks/use-projects";
import { useTask } from "@/hooks/use-tasks";
import { getErrorMessage } from "@/lib/error-message";
import {
  addTaskAssignee,
  deleteTask,
  removeTaskAssignee,
  updateTask,
} from "@/lib/tasks";
import { queryKeys } from "@/lib/query-keys";
import type { TaskStatus } from "@/types/task";

interface TaskDetailsDialogProps {
  taskId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const statusLabels: Record<TaskStatus, string> = {
  PENDING: "Pending",
  IN_PROGRESS: "In progress",
  COMPLETED: "Completed",
};

function isTaskStatus(value: string): value is TaskStatus {
  return value === "PENDING" || value === "IN_PROGRESS" || value === "COMPLETED";
}

const statusStyles: Record<TaskStatus, string> = {
  PENDING: "bg-muted text-muted-foreground",
  IN_PROGRESS: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  COMPLETED: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
};

export function TaskDetailsDialog({
  taskId,
  open,
  onOpenChange,
}: TaskDetailsDialogProps) {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const taskQuery = useTask(taskId ?? "", open && Boolean(taskId));
  const [isEditing, setIsEditing] = useState(false);
  const [isManagingAssignees, setIsManagingAssignees] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [memberSearch, setMemberSearch] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const task = taskQuery.data;
  const isAdministrator =
    user?.role === "ADMIN" || user?.role === "SUPER_ADMIN";

  const projectMembersQuery = useProjectUsers(
    task?.projectId ?? "",
    open && isManagingAssignees && isAdministrator,
  );
  const normalizedMemberSearch = memberSearch.trim().toLocaleLowerCase();
  const filteredProjectMembers = (projectMembersQuery.data ?? []).filter(
    (member) =>
      `${member.username} ${member.email}`
        .toLocaleLowerCase()
        .includes(normalizedMemberSearch),
  );

  const updateMutation = useMutation({
    mutationFn: (input: {
      title?: string;
      description?: string;
      status?: TaskStatus;
    }) => updateTask(taskId ?? "", input),
    onSuccess: async (updatedTask) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.task(taskId ?? ""),
        }),
        queryClient.invalidateQueries({ queryKey: queryKeys.tasks }),
      ]);
      setIsEditing(false);
      setNotice(updatedTask.warnings?.join(" ") || null);
    },
  });

  const addAssigneeMutation = useMutation({
    mutationFn: (userId: string) => addTaskAssignee(taskId ?? "", userId),
    onSuccess: async (result) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.task(taskId ?? ""),
        }),
        queryClient.invalidateQueries({ queryKey: queryKeys.tasks }),
      ]);
      setNotice(result.warnings?.join(" ") || null);
    },
  });

  const removeAssigneeMutation = useMutation({
    mutationFn: (userId: string) => removeTaskAssignee(taskId ?? "", userId),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.task(taskId ?? ""),
        }),
        queryClient.invalidateQueries({ queryKey: queryKeys.tasks }),
      ]);
      setNotice(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteTask(taskId ?? ""),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.tasks }),
        queryClient.removeQueries({ queryKey: queryKeys.task(taskId ?? "") }),
        queryClient.removeQueries({
          queryKey: queryKeys.taskComments(taskId ?? ""),
        }),
      ]);
      handleOpenChange(false);
    },
  });

  const canManageTask =
    Boolean(task) &&
    (isAdministrator ||
      user?.id === task?.createdById ||
      user?.id === task?.project?.createdById);
  const isAssignee = task?.assignees.some(
    (assignee) => assignee.id === user?.id,
  );
  const canChangeStatus = canManageTask || isAssignee;
  const assignedUserIds = new Set(
    task?.assignees.map((assignee) => assignee.id) ?? [],
  );

  function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);
    updateMutation.mutate({
      title: title.trim(),
      description: description.trim(),
    });
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      setIsEditing(false);
      setIsManagingAssignees(false);
      setNotice(null);
      updateMutation.reset();
      addAssigneeMutation.reset();
      removeAssigneeMutation.reset();
      deleteMutation.reset();
    }
    onOpenChange(nextOpen);
  }

  return (
    <Dialog onOpenChange={handleOpenChange} open={open}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader className="pr-8">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <DialogTitle className="break-words">
                {task?.title ?? "Task details"}
              </DialogTitle>
              {task && (
                <DialogDescription className="mt-1">
                  In{" "}
                  <Link
                    className="underline underline-offset-4 hover:text-foreground"
                    href={`/projects/${encodeURIComponent(task.projectId)}`}
                    onClick={() => handleOpenChange(false)}
                  >
                    {task.project?.name ?? "Project"}
                  </Link>
                </DialogDescription>
              )}
            </div>
            <div className="flex shrink-0 gap-2">
              {canManageTask && task && !isEditing && (
                <Button
                  onClick={() => {
                    setTitle(task.title);
                    setDescription(task.description);
                    updateMutation.reset();
                    setNotice(null);
                    setIsEditing(true);
                  }}
                  size="sm"
                  variant="outline"
                >
                  <Pencil />
                  Edit
                </Button>
              )}
              {user?.role === "SUPER_ADMIN" && task && (
                <Button
                  disabled={deleteMutation.isPending}
                  onClick={() => {
                    if (
                      window.confirm(
                        `Delete "${task.title}"? This cannot be undone.`,
                      )
                    ) {
                      deleteMutation.mutate();
                    }
                  }}
                  size="sm"
                  variant="destructive"
                >
                  <Trash2 />
                  {deleteMutation.isPending ? "Deleting..." : "Delete"}
                </Button>
              )}
            </div>
          </div>
        </DialogHeader>

        {taskQuery.isLoading ? (
          <div className="flex flex-col gap-4">
            <Skeleton className="h-28" />
            <Skeleton className="h-36" />
          </div>
        ) : taskQuery.isError || !task ? (
          <p className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive" role="alert">
            {getErrorMessage(taskQuery.error, "Unable to load this task.")}
          </p>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_12rem]">
              <section className="min-w-0">
                <h3 className="text-sm font-semibold">Description</h3>
                {isEditing ? (
                  <form
                    className="mt-3 flex flex-col gap-3"
                    onSubmit={handleUpdate}
                  >
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="edit-task-title">Title</Label>
                      <Input
                        autoFocus
                        id="edit-task-title"
                        maxLength={160}
                        onChange={(event) => setTitle(event.target.value)}
                        required
                        value={title}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="edit-task-description">Description</Label>
                      <textarea
                        className="min-h-28 rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                        id="edit-task-description"
                        onChange={(event) => setDescription(event.target.value)}
                        required
                        value={description}
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button
                        onClick={() => {
                          setIsEditing(false);
                          updateMutation.reset();
                        }}
                        type="button"
                        variant="outline"
                      >
                        Cancel
                      </Button>
                      <Button
                        disabled={
                          !title.trim() ||
                          !description.trim() ||
                          updateMutation.isPending
                        }
                        type="submit"
                      >
                        {updateMutation.isPending ? "Saving..." : "Save"}
                      </Button>
                    </div>
                  </form>
                ) : (
                  <>
                    <p className="mt-2 min-h-12 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                      {task.description || "No description provided."}
                    </p>
                    <p className="mt-4 text-xs text-muted-foreground">
                      Created {new Date(task.createdAt).toLocaleDateString()}
                    </p>
                  </>
                )}
              </section>

              <section className="flex flex-col gap-2">
                <Label htmlFor="task-status">Status</Label>
                {canChangeStatus ? (
                  <select
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm"
                    disabled={updateMutation.isPending}
                    id="task-status"
                    onChange={(event) => {
                      if (isTaskStatus(event.target.value)) {
                        setNotice(null);
                        updateMutation.mutate({ status: event.target.value });
                      }
                    }}
                    value={task.status}
                  >
                    {Object.entries(statusLabels).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span
                    className={`w-fit rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[task.status]}`}
                  >
                    {statusLabels[task.status]}
                  </span>
                )}
              </section>
            </div>

            {(updateMutation.isError ||
              addAssigneeMutation.isError ||
              removeAssigneeMutation.isError ||
              deleteMutation.isError) && (
              <p className="text-sm text-destructive" role="alert">
                {updateMutation.isError
                  ? getErrorMessage(
                      updateMutation.error,
                      "Unable to update task.",
                    )
                  : addAssigneeMutation.isError
                    ? getErrorMessage(
                        addAssigneeMutation.error,
                        "Unable to assign user.",
                      )
                      : removeAssigneeMutation.isError
                        ? getErrorMessage(
                            removeAssigneeMutation.error,
                            "Unable to remove assignee.",
                          )
                        : getErrorMessage(
                            deleteMutation.error,
                            "Unable to delete task.",
                          )}
              </p>
            )}
            {notice && (
              <p className="text-sm text-amber-700 dark:text-amber-300" role="status">
                {notice}
              </p>
            )}

            <section className="border-t pt-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold">Assignee</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    One person responsible for this task.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {isAdministrator && (
                    <Button
                      onClick={() => {
                        setMemberSearch("");
                        addAssigneeMutation.reset();
                        removeAssigneeMutation.reset();
                        setIsManagingAssignees(!isManagingAssignees);
                      }}
                      size="sm"
                      variant="outline"
                    >
                      <UserRoundPlus />
                      {isManagingAssignees ? "Done" : "Manage"}
                    </Button>
                  )}
                </div>
              </div>

              {task.assignees.length ? (
                <ul className="mt-3 divide-y rounded-lg border">
                  {task.assignees.map((assignee) => (
                    <li
                      className="flex items-center justify-between gap-3 p-3"
                      key={assignee.id}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {assignee.username}
                          {assignee.id === user?.id ? " (you)" : ""}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {assignee.email}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          {assignee.role.replace("_", " ")}
                        </span>
                        {isManagingAssignees && (
                          <Button
                            aria-label={`Remove ${assignee.username}`}
                            disabled={removeAssigneeMutation.isPending}
                            onClick={() =>
                              removeAssigneeMutation.mutate(assignee.id)
                            }
                            size="icon"
                            type="button"
                            variant="ghost"
                          >
                            <X />
                          </Button>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 rounded-lg border border-dashed p-3 text-sm text-muted-foreground">
                  No one has been assigned yet.
                </p>
              )}

              {isManagingAssignees && (
                <div className="mt-4 flex flex-col gap-3">
                  {task.assignees.length > 0 && (
                    <p className="text-xs text-muted-foreground">
                      Remove the current assignee before assigning someone else.
                    </p>
                  )}
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="task-member-search">
                      Find project members
                    </Label>
                    <Input
                      id="task-member-search"
                      onChange={(event) => setMemberSearch(event.target.value)}
                      placeholder="Search by username or email"
                      value={memberSearch}
                    />
                  </div>
                  {projectMembersQuery.isLoading ? (
                    <Skeleton className="h-24" />
                  ) : projectMembersQuery.isError ? (
                    <p className="text-sm text-destructive" role="alert">
                      {getErrorMessage(
                        projectMembersQuery.error,
                        "Unable to load project members.",
                      )}
                    </p>
                  ) : (
                    <ul className="max-h-44 divide-y overflow-y-auto rounded-lg border">
                      {filteredProjectMembers.map((candidate) => {
                        const alreadyAssigned = assignedUserIds.has(
                          candidate.id,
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
                              disabled={
                                alreadyAssigned ||
                                task.assignees.length > 0 ||
                                addAssigneeMutation.isPending
                              }
                              onClick={() =>
                                addAssigneeMutation.mutate(candidate.id)
                              }
                              size="sm"
                              type="button"
                              variant={alreadyAssigned ? "outline" : "default"}
                            >
                              {alreadyAssigned
                                ? "Assigned"
                                : task.assignees.length > 0
                                  ? "Remove current first"
                                  : "Assign"}
                            </Button>
                          </li>
                        );
                      })}
                      {!filteredProjectMembers.length && (
                        <li className="p-3 text-sm text-muted-foreground">
                          No matching project members.
                        </li>
                      )}
                    </ul>
                  )}
                </div>
              )}
            </section>
            <TaskCommentsPanel
              currentUserId={user?.id}
              enabled={open}
              key={task.id}
              taskId={task.id}
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
