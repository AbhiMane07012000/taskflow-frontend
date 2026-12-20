"use client";

import axios from "axios";
import { KeyRound, Pencil, Search, Users } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useAuth } from "@/components/auth-provider";
import { Badge } from "@/components/ui/badge";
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
import { useUsers } from "@/hooks/use-users";
import { getErrorMessage } from "@/lib/error-message";
import { changeUserPassword, updateUser } from "@/lib/users";
import { queryKeys } from "@/lib/query-keys";
import type {
  EditableUserRole,
  UserProfile,
  UserProfileUpdateInput,
} from "@/types/user";

function isNoUsersFound(error: unknown): boolean {
  if (!axios.isAxiosError(error) || error.response?.status !== 404) {
    return false;
  }

  const data: unknown = error.response.data;
  return (
    typeof data === "object" &&
    data !== null &&
    "message" in data &&
    data.message === "No users found"
  );
}

function isEditableUserRole(value: string): value is EditableUserRole {
  return value === "USER" || value === "ADMIN";
}

export function UsersPage() {
  const queryClient = useQueryClient();
  const { user, isLoading: isAuthLoading } = useAuth();
  const isAdministrator =
    user?.role === "ADMIN" || user?.role === "SUPER_ADMIN";
  const isSuperAdmin = user?.role === "SUPER_ADMIN";
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [notice, setNotice] = useState<string | null>(null);
  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editUsername, setEditUsername] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editRole, setEditRole] = useState<EditableUserRole>("USER");
  const [passwordUser, setPasswordUser] = useState<UserProfile | null>(null);
  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");

  useEffect(() => {
    const timeoutId = window.setTimeout(
      () => setDebouncedSearch(search.trim()),
      250,
    );
    return () => window.clearTimeout(timeoutId);
  }, [search]);

  const usersQuery = useUsers(debouncedSearch, page, isAdministrator);

  const updateMutation = useMutation({
    mutationFn: (input: { id: string; user: UserProfileUpdateInput }) =>
      updateUser(input.id, input.user),
    onSuccess: async (_response, input) => {
      setNotice(`${input.user.username} was updated.`);
      setIsEditOpen(false);
      await queryClient.invalidateQueries({ queryKey: queryKeys.users });
    },
  });

  const passwordMutation = useMutation({
    mutationFn: (input: { id: string; username: string; password: string }) =>
      changeUserPassword(input.id, input.password),
    onSuccess: async (_response, input) => {
      setNotice(`Password updated for ${input.username}.`);
      setIsPasswordOpen(false);
    },
  });

  const totalPages = Math.max(usersQuery.data?.meta.totalPages ?? 1, 1);
  const users = usersQuery.data?.data ?? [];
  const noUsersFound = isNoUsersFound(usersQuery.error);

  function openEditDialog(target: UserProfile) {
    if (target.role === "SUPER_ADMIN") return;
    setNotice(null);
    updateMutation.reset();
    setEditingUser(target);
    setEditUsername(target.username);
    setEditEmail(target.email);
    setEditRole(target.role);
    setIsEditOpen(true);
  }

  function handleProfileSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editingUser || !editUsername.trim() || !editEmail.trim()) return;

    updateMutation.mutate({
      id: editingUser.id,
      user: {
        username: editUsername.trim(),
        email: editEmail.trim(),
        role: editRole,
      },
    });
  }

  function openPasswordDialog(target: UserProfile) {
    setNotice(null);
    passwordMutation.reset();
    setPasswordUser(target);
    setNewPassword("");
    setPasswordConfirmation("");
    setIsPasswordOpen(true);
  }

  function handlePasswordChange(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      !passwordUser ||
      !newPassword ||
      newPassword !== passwordConfirmation
    ) {
      return;
    }

    passwordMutation.mutate({
      id: passwordUser.id,
      username: passwordUser.username,
      password: newPassword,
    });
  }

  if (isAuthLoading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!isAdministrator) {
    return (
      <section className="rounded-xl border border-destructive/30 bg-destructive/5 p-6">
        <h1 className="text-xl font-semibold">Team access required</h1>
        <p className="mt-2 text-sm text-muted-foreground" role="alert">
          Only Admin and Super Admin accounts can view the user directory.
        </p>
      </section>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Team</h1>
        <p className="mt-1 text-muted-foreground">
          Search workspace users by username and review their access roles.
          {isSuperAdmin
            ? " You can update profiles, roles, and passwords."
            : " User changes are managed by a Super Admin."}
        </p>
      </header>

      {notice && (
        <p
          className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-sm"
          role="status"
        >
          {notice}
        </p>
      )}

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          aria-label="Search users by username"
          className="pl-9"
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
          placeholder="Search by username..."
          value={search}
        />
      </div>

      {usersQuery.isLoading ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 4 }, (_, index) => (
            <Skeleton className="h-20" key={index} />
          ))}
        </div>
      ) : usersQuery.isError && !noUsersFound ? (
        <p
          className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
          role="alert"
        >
          {getErrorMessage(usersQuery.error, "Unable to load users.")}
        </p>
      ) : users.length ? (
        <ul className="divide-y rounded-xl border bg-card">
          {users.map((listedUser) => (
            <li
              className="grid gap-4 p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_auto_auto]"
              key={listedUser.id}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Users className="size-4" />
                </div>
                <p className="truncate font-medium">{listedUser.username}</p>
              </div>
              <p className="self-center break-all text-sm text-muted-foreground">
                {listedUser.email}
              </p>
              <div className="flex items-center">
                <Badge
                  variant={
                    listedUser.role === "SUPER_ADMIN"
                      ? "default"
                      : listedUser.role === "ADMIN"
                        ? "secondary"
                        : "outline"
                  }
                >
                  {listedUser.role.replace("_", " ")}
                </Badge>
              </div>
              {isSuperAdmin && (
                <div className="flex flex-wrap items-center gap-2">
                  {listedUser.role !== "SUPER_ADMIN" && (
                    <Button
                      onClick={() => openEditDialog(listedUser)}
                      size="sm"
                      type="button"
                      variant="outline"
                    >
                      <Pencil />
                      Edit
                    </Button>
                  )}
                  <Button
                    onClick={() => openPasswordDialog(listedUser)}
                    size="sm"
                    type="button"
                    variant="outline"
                  >
                    <KeyRound />
                    Reset password
                  </Button>
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed p-6 text-center">
          <Users className="mb-3 size-8 text-muted-foreground" />
          <p className="font-medium">
            {search.trim() ? "No matching users" : "No users found"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {search.trim()
              ? "Try a different username."
              : "Users will appear here when accounts are registered."}
          </p>
        </div>
      )}

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {usersQuery.data
            ? `${usersQuery.data.meta.total} users`
            : noUsersFound
              ? "0 users"
              : ""}
        </p>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          <Button
            disabled={page <= 1 || usersQuery.isFetching}
            onClick={() => setPage((currentPage) => currentPage - 1)}
            size="sm"
            type="button"
            variant="outline"
          >
            Previous
          </Button>
          <Button
            disabled={!usersQuery.data || page >= totalPages || usersQuery.isFetching}
            onClick={() => setPage((currentPage) => currentPage + 1)}
            size="sm"
            type="button"
            variant="outline"
          >
            Next
          </Button>
        </div>
      </div>

      <Dialog
        onOpenChange={(open) => {
          setIsEditOpen(open);
          if (!open) {
            updateMutation.reset();
            setEditingUser(null);
          }
        }}
        open={isEditOpen}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit user</DialogTitle>
            <DialogDescription>
              Update the username, email, and role for this account.
            </DialogDescription>
          </DialogHeader>
          <form className="flex flex-col gap-4" onSubmit={handleProfileSave}>
            <div className="flex flex-col gap-2">
              <Label htmlFor="edit-user-username">Username</Label>
              <Input
                autoComplete="off"
                id="edit-user-username"
                onChange={(event) => setEditUsername(event.target.value)}
                required
                value={editUsername}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="edit-user-email">Email</Label>
              <Input
                autoComplete="email"
                id="edit-user-email"
                onChange={(event) => setEditEmail(event.target.value)}
                required
                type="email"
                value={editEmail}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="edit-user-role">Role</Label>
              <select
                className="h-9 rounded-lg border border-input bg-background px-3 text-sm"
                id="edit-user-role"
                onChange={(event) => {
                  if (isEditableUserRole(event.target.value)) {
                    setEditRole(event.target.value);
                  }
                }}
                required
                value={editRole}
              >
                <option value="USER">User</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
            {updateMutation.isError && (
              <p className="text-sm text-destructive" role="alert">
                {getErrorMessage(
                  updateMutation.error,
                  "Unable to update user.",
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

      <Dialog
        onOpenChange={(open) => {
          setIsPasswordOpen(open);
          if (!open) {
            passwordMutation.reset();
            setPasswordUser(null);
            setNewPassword("");
            setPasswordConfirmation("");
          }
        }}
        open={isPasswordOpen}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset user password</DialogTitle>
            <DialogDescription>
              Set a new password for {passwordUser?.username ?? "this user"}.
            </DialogDescription>
          </DialogHeader>
          <form className="flex flex-col gap-4" onSubmit={handlePasswordChange}>
            <div className="flex flex-col gap-2">
              <Label htmlFor="user-new-password">New password</Label>
              <Input
                autoComplete="new-password"
                id="user-new-password"
                onChange={(event) => setNewPassword(event.target.value)}
                required
                type="password"
                value={newPassword}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="user-password-confirmation">
                Confirm new password
              </Label>
              <Input
                autoComplete="new-password"
                id="user-password-confirmation"
                onChange={(event) =>
                  setPasswordConfirmation(event.target.value)
                }
                required
                type="password"
                value={passwordConfirmation}
              />
            </div>
            {passwordConfirmation &&
              passwordConfirmation !== newPassword && (
                <p className="text-sm text-destructive" role="alert">
                  Passwords do not match.
                </p>
              )}
            {passwordMutation.isError && (
              <p className="text-sm text-destructive" role="alert">
                {getErrorMessage(
                  passwordMutation.error,
                  "Unable to reset password.",
                )}
              </p>
            )}
            <DialogFooter>
              <Button
                onClick={() => setIsPasswordOpen(false)}
                type="button"
                variant="outline"
              >
                Cancel
              </Button>
              <Button
                disabled={
                  !newPassword ||
                  newPassword !== passwordConfirmation ||
                  passwordMutation.isPending
                }
                type="submit"
              >
                {passwordMutation.isPending ? "Updating..." : "Update password"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
