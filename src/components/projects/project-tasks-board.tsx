"use client";

import {
  useState,
  type ComponentProps,
  type FormEvent,
} from "react";
import { DragDropProvider, useDraggable, useDroppable } from "@dnd-kit/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { GripVertical, Plus } from "lucide-react";

import { useAuth } from "@/components/auth-provider";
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
import { useTasks } from "@/hooks/use-tasks";
import { TaskDetailsDialog } from "@/components/tasks/task-details-dialog";
import { getErrorMessage } from "@/lib/error-message";
import { createTask, updateTask } from "@/lib/tasks";
import { queryKeys } from "@/lib/query-keys";
import type { UserRole } from "@/types/auth";
import type { Task, TaskStatus } from "@/types/task";

const taskStatuses: TaskStatus[] = [
  "PENDING",
  "IN_PROGRESS",
  "COMPLETED",
];

const statusLabels: Record<TaskStatus, string> = {
  PENDING: "Pending",
  IN_PROGRESS: "In progress",
  COMPLETED: "Completed",
};

const statusStyles: Record<TaskStatus, string> = {
  PENDING: "border-slate-400/30 bg-slate-500/5",
  IN_PROGRESS: "border-amber-500/30 bg-amber-500/5",
  COMPLETED: "border-emerald-500/30 bg-emerald-500/5",
};

interface ProjectTasksBoardProps {
  projectId: string;
}

interface DraggableTaskProps {
  task: Task;
  disabled: boolean;
  onSelect: (taskId: string) => void;
}

interface TaskColumnProps {
  status: TaskStatus;
  tasks: Task[];
  disabled: boolean;
  userId: string | undefined;
  userRole: UserRole | undefined;
  onSelectTask: (taskId: string) => void;
}

function isAdministrator(role: UserRole | undefined) {
  return role === "ADMIN" || role === "SUPER_ADMIN";
}

function canChangeTaskStatus(
  task: Task,
  userId: string | undefined,
  role: UserRole | undefined,
) {
  return (
    isAdministrator(role) ||
    task.createdById === userId ||
    task.project?.createdById === userId ||
    task.assignees.some((assignee) => assignee.id === userId)
  );
}

function getTaskIdFromDragId(dragId: string) {
  return dragId.startsWith("task:") ? dragId.slice("task:".length) : null;
}

function getStatusFromDropId(dropId: string) {
  const status = dropId.startsWith("column:")
    ? dropId.slice("column:".length)
    : "";
  return taskStatuses.find((taskStatus) => taskStatus === status) ?? null;
}

function DraggableTaskCard({
  task,
  disabled,
  onSelect,
}: DraggableTaskProps) {
  const { ref, handleRef, isDragging } = useDraggable({
    id: `task:${task.id}`,
    disabled,
  });

  return (
    <article
      className={`rounded-lg border bg-card p-3 shadow-sm transition-opacity ${
        isDragging ? "opacity-50" : ""
      }`}
      ref={ref}
    >
      <div className="flex items-start justify-between gap-2">
        <button
          className="min-w-0 flex-1 text-left text-sm font-medium hover:underline"
          onClick={() => onSelect(task.id)}
          type="button"
        >
          {task.title}
        </button>
        <button
          aria-label={`Drag ${task.title}`}
          className="cursor-grab rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground active:cursor-grabbing disabled:cursor-not-allowed disabled:opacity-40"
          disabled={disabled}
          ref={handleRef}
          title={disabled ? "You cannot change this task's status" : "Drag task"}
          type="button"
        >
          <GripVertical aria-hidden="true" className="size-4" />
        </button>
      </div>
      {task.description && (
        <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
          {task.description}
        </p>
      )}
      <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
        <span className="min-w-0 truncate">
          {task.assignees.length
            ? task.assignees.map((assignee) => assignee.username).join(", ")
            : "Unassigned"}
        </span>
        <span>{new Date(task.updatedAt).toLocaleDateString()}</span>
      </div>
    </article>
  );
}

function TaskColumn({
  status,
  tasks,
  disabled,
  userId,
  userRole,
  onSelectTask,
}: TaskColumnProps) {
  const { ref, isDropTarget } = useDroppable({ id: `column:${status}` });

  return (
    <section
      className={`rounded-xl border p-3 transition-colors ${
        isDropTarget ? "border-primary bg-primary/5" : statusStyles[status]
      }`}
    >
      <header className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold">{statusLabels[status]}</h3>
        <span className="rounded-full bg-background px-2 py-0.5 text-xs text-muted-foreground">
          {tasks.length}
        </span>
      </header>
      <div
        className="flex min-h-36 flex-col gap-2 rounded-lg"
        data-task-status={status}
        ref={ref}
      >
        {tasks.map((task) => (
          <DraggableTaskCard
            disabled={
              disabled || !canChangeTaskStatus(task, userId, userRole)
            }
            key={task.id}
            onSelect={onSelectTask}
            task={task}
          />
        ))}
        {!tasks.length && (
          <div className="flex min-h-32 items-center justify-center rounded-lg border border-dashed text-xs text-muted-foreground">
            Drop tasks here
          </div>
        )}
      </div>
    </section>
  );
}

export function ProjectTasksBoard({ projectId }: ProjectTasksBoardProps) {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const tasksQuery = useTasks();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [isTaskDetailsOpen, setIsTaskDetailsOpen] = useState(false);

  const projectTasks = (tasksQuery.data ?? []).filter(
    (task) => task.projectId === projectId,
  );
  const tasksByStatus: Record<TaskStatus, Task[]> = {
    PENDING: projectTasks.filter((task) => task.status === "PENDING"),
    IN_PROGRESS: projectTasks.filter((task) => task.status === "IN_PROGRESS"),
    COMPLETED: projectTasks.filter((task) => task.status === "COMPLETED"),
  };

  const statusMutation = useMutation({
    mutationFn: ({
      taskId,
      status,
    }: {
      taskId: string;
      status: TaskStatus;
    }) => updateTask(taskId, { status }),
    onSuccess: async (task, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.tasks }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.task(variables.taskId),
        }),
      ]);
      setNotice(task.warnings?.join(" ") || null);
    },
  });

  const createMutation = useMutation({
    mutationFn: createTask,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.tasks });
      setIsCreateOpen(false);
      setTitle("");
      setDescription("");
      setNotice("Task created.");
    },
  });

  function handleDragEnd(
    event: Parameters<
      NonNullable<ComponentProps<typeof DragDropProvider>["onDragEnd"]>
    >[0],
  ) {
    if (event.canceled || statusMutation.isPending) return;

    const sourceId = event.operation.source?.id;
    const targetId = event.operation.target?.id;
    if (typeof sourceId !== "string" || typeof targetId !== "string") return;

    const taskId = getTaskIdFromDragId(sourceId);
    const status = getStatusFromDropId(targetId);
    const task = projectTasks.find((item) => item.id === taskId);
    if (
      !task ||
      !status ||
      task.status === status ||
      !canChangeTaskStatus(task, user?.id, user?.role)
    ) {
      return;
    }

    setNotice(null);
    statusMutation.mutate({ taskId: task.id, status });
  }

  function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);
    createMutation.mutate({
      title: title.trim(),
      description: description.trim(),
      projectId,
    });
  }

  if (tasksQuery.isLoading) {
    return (
      <section className="rounded-xl border bg-card p-5">
        <h2 className="font-semibold">Project tasks</h2>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {taskStatuses.map((status) => (
            <Skeleton className="h-48" key={status} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-xl border bg-card p-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-semibold">Project tasks</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Drag a task into another column to update its status.
          </p>
        </div>
        {isAdministrator(user?.role) && (
          <Button
            onClick={() => {
              setNotice(null);
              createMutation.reset();
              setIsCreateOpen(true);
            }}
            size="sm"
          >
            <Plus />
            Add task
          </Button>
        )}
      </header>

      {tasksQuery.isError && (
        <p className="mt-4 text-sm text-destructive" role="alert">
          {getErrorMessage(tasksQuery.error, "Unable to load project tasks.")}
        </p>
      )}
      {statusMutation.isError && (
        <p className="mt-4 text-sm text-destructive" role="alert">
          {getErrorMessage(
            statusMutation.error,
            "Unable to update task status.",
          )}
        </p>
      )}
      {notice && (
        <p className="mt-4 text-sm text-muted-foreground" role="status">
          {notice}
        </p>
      )}

      {!tasksQuery.isError && (
        <DragDropProvider onDragEnd={handleDragEnd}>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {taskStatuses.map((status) => (
              <TaskColumn
                disabled={statusMutation.isPending}
                key={status}
                status={status}
                tasks={tasksByStatus[status]}
                userId={user?.id}
                userRole={user?.role}
                onSelectTask={(taskId) => {
                  setSelectedTaskId(taskId);
                  setIsTaskDetailsOpen(true);
                }}
              />
            ))}
          </div>
        </DragDropProvider>
      )}

      <Dialog
        onOpenChange={(open) => {
          setIsCreateOpen(open);
          if (!open) createMutation.reset();
        }}
        open={isCreateOpen}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add project task</DialogTitle>
            <DialogDescription>
              Create a task in this project.
            </DialogDescription>
          </DialogHeader>
          <form className="flex flex-col gap-4" onSubmit={handleCreate}>
            <div className="flex flex-col gap-2">
              <Label htmlFor="project-task-title">Title</Label>
              <Input
                autoFocus
                id="project-task-title"
                maxLength={160}
                onChange={(event) => setTitle(event.target.value)}
                required
                value={title}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="project-task-description">Description</Label>
              <textarea
                className="min-h-24 rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                id="project-task-description"
                onChange={(event) => setDescription(event.target.value)}
                required
                value={description}
              />
            </div>
            {createMutation.isError && (
              <p className="text-sm text-destructive" role="alert">
                {getErrorMessage(
                  createMutation.error,
                  "Unable to create task.",
                )}
              </p>
            )}
            <DialogFooter>
              <Button
                onClick={() => setIsCreateOpen(false)}
                type="button"
                variant="outline"
              >
                Cancel
              </Button>
              <Button
                disabled={
                  !title.trim() ||
                  !description.trim() ||
                  createMutation.isPending
                }
                type="submit"
              >
                {createMutation.isPending ? "Adding..." : "Add task"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <TaskDetailsDialog
        onOpenChange={setIsTaskDetailsOpen}
        open={isTaskDetailsOpen}
        taskId={selectedTaskId}
      />
    </section>
  );
}
