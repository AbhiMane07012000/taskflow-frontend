"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bell } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/components/auth-provider";
import { getErrorMessage } from "@/lib/error-message";
import {
  getNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "@/lib/notifications";
import { queryKeys } from "@/lib/query-keys";

export function NotificationsMenu() {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const notificationsKey = queryKeys.notifications(user?.id ?? "anonymous");
  const notificationsQuery = useQuery({
    queryKey: notificationsKey,
    queryFn: getNotifications,
    enabled: Boolean(user?.id),
    refetchInterval: 60_000,
  });
  const markReadMutation = useMutation({
    mutationFn: markNotificationAsRead,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: notificationsKey,
      });
    },
  });
  const markAllReadMutation = useMutation({
    mutationFn: markAllNotificationsAsRead,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: notificationsKey,
      });
    },
  });

  const notifications = notificationsQuery.data ?? [];
  const unreadCount = notifications.filter(
    (notification) => !notification.isRead,
  ).length;
  const isMarkingRead =
    markReadMutation.isPending || markAllReadMutation.isPending;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            aria-label={
              unreadCount
                ? `Notifications, ${unreadCount} unread`
                : "Notifications"
            }
            className="relative"
            size="icon"
            variant="ghost"
          />
        }
      >
        <Bell className="size-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-80 max-w-[calc(100vw-2rem)]"
      >
        <div className="flex items-center justify-between px-1.5 py-1">
          <p className="text-xs font-medium text-muted-foreground">
            Notifications
          </p>
          <Button
            disabled={!unreadCount || isMarkingRead}
            onClick={() => markAllReadMutation.mutate()}
            size="xs"
            type="button"
            variant="ghost"
          >
            Mark all read
          </Button>
        </div>
        <DropdownMenuSeparator />

        {notificationsQuery.isLoading ? (
          <p className="px-2 py-4 text-center text-sm text-muted-foreground">
            Loading notifications...
          </p>
        ) : notificationsQuery.isError ? (
          <p className="px-2 py-4 text-sm text-destructive" role="alert">
            {getErrorMessage(
              notificationsQuery.error,
              "Unable to load notifications.",
            )}
          </p>
        ) : notifications.length ? (
          <div className="max-h-80 overflow-y-auto">
            {notifications.map((notification) => (
              <DropdownMenuItem
                className="items-start gap-3 whitespace-normal px-2 py-3"
                key={notification.id}
                onClick={() => {
                  if (!notification.isRead) {
                    markReadMutation.mutate(notification.id);
                  }
                }}
              >
                <span
                  aria-hidden="true"
                  className={`mt-1.5 size-2 shrink-0 rounded-full ${
                    notification.isRead ? "bg-transparent" : "bg-primary"
                  }`}
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm leading-5">
                    {notification.message}
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {new Date(notification.createdAt).toLocaleString()}
                  </span>
                </span>
              </DropdownMenuItem>
            ))}
          </div>
        ) : (
          <p className="px-2 py-6 text-center text-sm text-muted-foreground">
            You&apos;re all caught up.
          </p>
        )}

        {(markReadMutation.isError || markAllReadMutation.isError) && (
          <p className="px-2 py-2 text-sm text-destructive" role="alert">
            {getErrorMessage(
              markReadMutation.error ?? markAllReadMutation.error,
              "Unable to update notifications.",
            )}
          </p>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
