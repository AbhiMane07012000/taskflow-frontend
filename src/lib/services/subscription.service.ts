import { api } from "@/lib/api";
import type { CreateOrderRequest, CreateOrderResponse } from "@/types/domain";

export async function createSubscriptionOrder(
  input: CreateOrderRequest
): Promise<CreateOrderResponse> {
  const response = await api.post<CreateOrderResponse>(
    "/api/subscriptions/create-order",
    input
  );
  return response.data;
}
