"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FolderKanban, Plus, Search } from "lucide-react";
import { useRouter } from "next/navigation";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/components/auth-provider";
import { useProjects } from "@/hooks/use-projects";
import { getErrorMessage } from "@/lib/error-message";
import { createProject } from "@/lib/projects";
import { queryKeys } from "@/lib/query-keys";

export function ProjectsPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const { data: projects, isLoading, isError, error } = useProjects();
  const [search, setSearch] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const createMutation = useMutation({
    mutationFn: createProject,
    onSuccess: async (project) => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.projects });
      setIsCreateOpen(false);
      setName("");
      setDescription("");
      router.push(`/projects/${encodeURIComponent(project.id)}`);
    },
  });

  const filteredProjects = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase();
    return (projects ?? []).filter((project) =>
      `${project.name} ${project.description ?? ""}`
        .toLocaleLowerCase()
        .includes(normalizedSearch),
    );
  }, [projects, search]);

  function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    createMutation.mutate({
      name: name.trim(),
      description: description.trim() || undefined,
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground">
            Browse and manage workspace projects.
          </p>
        </div>
        {user?.role === "SUPER_ADMIN" && (
          <Button onClick={() => setIsCreateOpen(true)}>
            <Plus />
            Create project
          </Button>
        )}
      </header>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          aria-label="Search projects"
          className="pl-9"
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search projects..."
          value={search}
        />
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <Skeleton className="h-40" key={index} />
          ))}
        </div>
      ) : isError ? (
        <div
          className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
          role="alert"
        >
          {getErrorMessage(error, "Unable to load projects.")}
        </div>
      ) : filteredProjects.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => {
            const content = (
              <article className="flex h-full flex-col gap-4 rounded-xl border bg-card p-5 transition-colors hover:border-primary/40">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <FolderKanban className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate font-semibold">{project.name}</h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Created {new Date(project.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <p className="line-clamp-3 flex-1 text-sm text-muted-foreground">
                  {project.description || "No description provided."}
                </p>
                <p className="text-xs text-muted-foreground">
                  Open project
                </p>
              </article>
            );

            return (
              <Link
                className="rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                href={`/projects/${encodeURIComponent(project.id)}`}
                key={project.id}
              >
                {content}
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="flex min-h-56 flex-col items-center justify-center rounded-xl border border-dashed p-6 text-center">
          <FolderKanban className="mb-3 size-8 text-muted-foreground" />
          <p className="font-medium">
            {search ? "No matching projects" : "No projects yet"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {search
              ? "Try a different search term."
              : "Projects will appear here when they are created."}
          </p>
        </div>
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
            <DialogTitle>Create project</DialogTitle>
            <DialogDescription>
              Add a project to the workspace.
            </DialogDescription>
          </DialogHeader>
          <form className="flex flex-col gap-4" onSubmit={handleCreate}>
            <div className="flex flex-col gap-2">
              <Label htmlFor="project-name">Name</Label>
              <Input
                autoFocus
                id="project-name"
                maxLength={120}
                onChange={(event) => setName(event.target.value)}
                required
                value={name}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="project-description">Description</Label>
              <textarea
                className="min-h-24 rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                id="project-description"
                onChange={(event) => setDescription(event.target.value)}
                value={description}
              />
            </div>
            {createMutation.isError && (
              <p className="text-sm text-destructive" role="alert">
                {getErrorMessage(
                  createMutation.error,
                  "Unable to create project.",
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
                disabled={!name.trim() || createMutation.isPending}
                type="submit"
              >
                {createMutation.isPending ? "Creating..." : "Create project"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
