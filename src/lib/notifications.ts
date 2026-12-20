import { api } from "@/lib/api";
import type { UserNotification } from "@/types/notification";

export async function getNotifications(): Promise<UserNotification[]> {
  const response = await api.get<{
    status: string;
    data: UserNotification[];
  }>("/api/notifications");
  return response.data.data;
}

export async function markNotificationAsRead(id: string): Promise<void> {
  await api.patch(`/api/notifications/${encodeURIComponent(id)}/read`);
}

export async function markAllNotificationsAsRead(): Promise<void> {
  await api.patch("/api/notifications/read-all");
}
