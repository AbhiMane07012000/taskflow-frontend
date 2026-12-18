import { api } from "@/lib/api";
import type { ApiEnvelope, Plan } from "@/types/domain";

export async function getPlans(): Promise<Plan[]> {
  const response = await api.get<ApiEnvelope<Plan[]>>("/api/plans");
  return response.data.data;
}
