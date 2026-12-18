import { api } from "@/lib/api";
import type { ApiEnvelope, Notification } from "@/types/domain";

export async function getNotifications(): Promise<Notification[]> {
  const response = await api.get<ApiEnvelope<Notification[]>>(
    "/api/notifications"
  );
  return response.data.data;
}
