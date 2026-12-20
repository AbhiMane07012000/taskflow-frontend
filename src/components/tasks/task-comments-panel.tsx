"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ImagePlus, Pencil, Sparkles, Trash2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { MarkdownContent } from "@/components/markdown-content";
import { getErrorMessage } from "@/lib/error-message";
import {
  createTaskComment,
  deleteTaskComment,
  getTaskCommentSummary,
  getTaskComments,
  updateTaskComment,
} from "@/lib/tasks";
import { queryKeys } from "@/lib/query-keys";

const MAX_COMMENT_IMAGE_BYTES = 5 * 1024 * 1024;
const ACCEPTED_COMMENT_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

interface SelectedCommentImage {
  file: File;
  previewUrl: string;
}

interface TaskCommentsPanelProps {
  taskId: string;
  currentUserId: string | undefined;
  enabled: boolean;
}

export function TaskCommentsPanel({
  taskId,
  currentUserId,
  enabled,
}: TaskCommentsPanelProps) {
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState("");
  const [selectedImage, setSelectedImage] =
    useState<SelectedCommentImage | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editingContent, setEditingContent] = useState("");
  const imageInputRef = useRef<HTMLInputElement>(null);
  const commentsQuery = useQuery({
    queryKey: queryKeys.taskComments(taskId),
    queryFn: () => getTaskComments(taskId),
    enabled: enabled && Boolean(taskId),
  });
  const comments = commentsQuery.data ?? [];
  useEffect(() => {
    if (!selectedImage) return;
    return () => URL.revokeObjectURL(selectedImage.previewUrl);
  }, [selectedImage]);

  const summaryMutation = useMutation({
    mutationFn: () => getTaskCommentSummary(taskId),
  });

  async function refreshComments() {
    await queryClient.invalidateQueries({
      queryKey: queryKeys.taskComments(taskId),
    });
    summaryMutation.reset();
  }

  const createMutation = useMutation({
    mutationFn: (input: { content: string; image: File | null }) =>
      createTaskComment(taskId, input.content, input.image ?? undefined),
    onSuccess: async () => {
      setDraft("");
      setSelectedImage(null);
      setImageError(null);
      if (imageInputRef.current) imageInputRef.current.value = "";
      await refreshComments();
    },
  });

  const updateMutation = useMutation({
    mutationFn: (input: { commentId: string; content: string }) =>
      updateTaskComment(input.commentId, input.content),
    onSuccess: async () => {
      setEditingCommentId(null);
      setEditingContent("");
      await refreshComments();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTaskComment,
    onSuccess: refreshComments,
  });

  function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = draft.trim();
    if (content) {
      createMutation.mutate({
        content,
        image: selectedImage?.file ?? null,
      });
    }
  }

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    if (!file) return;

    createMutation.reset();
    if (!ACCEPTED_COMMENT_IMAGE_TYPES.has(file.type)) {
      setSelectedImage(null);
      setImageError("Choose a JPG, PNG, or WebP image.");
      event.currentTarget.value = "";
      return;
    }
    if (file.size > MAX_COMMENT_IMAGE_BYTES) {
      setSelectedImage(null);
      setImageError("Image must be 5 MB or smaller.");
      event.currentTarget.value = "";
      return;
    }

    setImageError(null);
    setSelectedImage({
      file,
      previewUrl: URL.createObjectURL(file),
    });
  }

  function handleEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editingCommentId || !editingContent.trim()) return;
    updateMutation.mutate({
      commentId: editingCommentId,
      content: editingContent.trim(),
    });
  }

  function handleDelete(commentId: string) {
    if (window.confirm("Delete this comment? This cannot be undone.")) {
      deleteMutation.mutate(commentId);
    }
  }

  return (
    <section className="border-t pt-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold">Comments</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Share updates with people who can access this task.
          </p>
        </div>
        <Button
          disabled={!comments.length || summaryMutation.isPending}
          onClick={() => summaryMutation.mutate()}
          size="sm"
          type="button"
          variant="outline"
        >
          <Sparkles />
          {summaryMutation.isPending ? "Summarizing..." : "Summarize"}
        </Button>
      </div>

      {summaryMutation.isError && (
        <p className="mt-3 text-sm text-destructive" role="alert">
          {getErrorMessage(
            summaryMutation.error,
            "Unable to summarize comments.",
          )}
        </p>
      )}
      {summaryMutation.data && (
        <div className="mt-3 rounded-lg bg-muted/50 p-4">
          <h4 className="text-sm font-medium">AI summary</h4>
          <div className="mt-2">
            <MarkdownContent content={summaryMutation.data.data} />
          </div>
        </div>
      )}

      <form className="mt-4 flex flex-col gap-2" onSubmit={handleCreate}>
        <Label htmlFor={`task-comment-${taskId}`}>Add a comment</Label>
        <textarea
          className="min-h-24 rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          id={`task-comment-${taskId}`}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Write an update..."
          required
          value={draft}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            You can mention task assignees with @username.
          </p>
          <div className="flex items-center gap-2">
            <label
              className="sr-only"
              htmlFor={`task-comment-image-${taskId}`}
            >
              Attach an image
            </label>
            <input
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              disabled={createMutation.isPending}
              id={`task-comment-image-${taskId}`}
              onChange={handleImageChange}
              ref={imageInputRef}
              type="file"
            />
            <Button
              disabled={createMutation.isPending}
              onClick={() => imageInputRef.current?.click()}
              size="sm"
              type="button"
              variant="outline"
            >
              <ImagePlus />
              {selectedImage ? "Change image" : "Attach image"}
            </Button>
            {selectedImage && (
              <Button
                aria-label="Remove attached image"
                disabled={createMutation.isPending}
                onClick={() => {
                  setSelectedImage(null);
                  setImageError(null);
                  if (imageInputRef.current) imageInputRef.current.value = "";
                }}
                size="icon-sm"
                type="button"
                variant="ghost"
              >
                <X />
              </Button>
            )}
          </div>
        </div>
        {selectedImage && (
          <div className="flex items-center gap-3 rounded-lg border p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={`Preview of ${selectedImage.file.name}`}
              className="size-20 rounded-md object-cover"
              src={selectedImage.previewUrl}
            />
            <p className="min-w-0 truncate text-xs text-muted-foreground">
              {selectedImage.file.name}
            </p>
          </div>
        )}
        {imageError && (
          <p className="text-sm text-destructive" role="alert">
            {imageError}
          </p>
        )}
        {createMutation.isError && (
          <p className="text-sm text-destructive" role="alert">
            {getErrorMessage(createMutation.error, "Unable to add comment.")}
          </p>
        )}
        <div className="flex justify-end">
          <Button
            disabled={
              !draft.trim() || createMutation.isPending || Boolean(imageError)
            }
            size="sm"
            type="submit"
          >
            {createMutation.isPending ? "Posting..." : "Post comment"}
          </Button>
        </div>
      </form>

      {(updateMutation.isError || deleteMutation.isError) && (
        <p className="mt-3 text-sm text-destructive" role="alert">
          {updateMutation.isError
            ? getErrorMessage(updateMutation.error, "Unable to edit comment.")
            : getErrorMessage(deleteMutation.error, "Unable to delete comment.")}
        </p>
      )}

      <div className="mt-5">
        {commentsQuery.isLoading ? (
          <div className="flex flex-col gap-3">
            <Skeleton className="h-20" />
            <Skeleton className="h-20" />
          </div>
        ) : commentsQuery.isError ? (
          <p className="text-sm text-destructive" role="alert">
            {getErrorMessage(
              commentsQuery.error,
              "Unable to load task comments.",
            )}
          </p>
        ) : comments.length ? (
          <ul className="flex flex-col gap-3">
            {comments.map((comment) => {
              const isEditing = editingCommentId === comment.id;
              const canEdit = comment.createdById === currentUserId;

              return (
                <li className="rounded-lg border p-3" key={comment.id}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium">
                        {comment.createdBy.username}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(comment.createdAt).toLocaleString()}
                      </p>
                    </div>
                    {canEdit && !isEditing && (
                      <div className="flex shrink-0 gap-1">
                        <Button
                          aria-label="Edit comment"
                          onClick={() => {
                            setEditingCommentId(comment.id);
                            setEditingContent(comment.content);
                            updateMutation.reset();
                          }}
                          size="icon-sm"
                          type="button"
                          variant="ghost"
                        >
                          <Pencil />
                        </Button>
                        <Button
                          aria-label="Delete comment"
                          disabled={deleteMutation.isPending}
                          onClick={() => handleDelete(comment.id)}
                          size="icon-sm"
                          type="button"
                          variant="ghost"
                        >
                          <Trash2 />
                        </Button>
                      </div>
                    )}
                  </div>

                  {isEditing ? (
                    <form
                      className="mt-3 flex flex-col gap-2"
                      onSubmit={handleEdit}
                    >
                      <textarea
                        className="min-h-20 rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                        onChange={(event) =>
                          setEditingContent(event.target.value)
                        }
                        required
                        value={editingContent}
                      />
                      <div className="flex justify-end gap-2">
                        <Button
                          onClick={() => {
                            setEditingCommentId(null);
                            setEditingContent("");
                            updateMutation.reset();
                          }}
                          size="sm"
                          type="button"
                          variant="outline"
                        >
                          Cancel
                        </Button>
                        <Button
                          disabled={
                            !editingContent.trim() || updateMutation.isPending
                          }
                          size="sm"
                          type="submit"
                        >
                          {updateMutation.isPending ? "Saving..." : "Save"}
                        </Button>
                      </div>
                    </form>
                  ) : (
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-6">
                      {comment.content}
                    </p>
                  )}
                  {comment.imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      alt="Comment attachment"
                      className="mt-3 max-h-64 rounded-md object-contain"
                      src={comment.imageUrl}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground">
            No comments yet.
          </p>
        )}
      </div>
    </section>
  );
}
