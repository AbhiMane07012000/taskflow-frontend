import { api } from "@/lib/api";
import type {
  CreatePlanOrderResponse,
  CurrentSubscription,
  PaymentHistoryResponse,
  PaymentVerificationInput,
  Plan,
} from "@/types/plan";

export async function getPlans(): Promise<Plan[]> {
  const response = await api.get<{ status: string; data: Plan[] }>("/api/plans");
  return response.data.data;
}

export async function createPlanOrder(
  planId: string,
): Promise<CreatePlanOrderResponse> {
  const response = await api.post<CreatePlanOrderResponse>(
    "/api/payments/create-order",
    { planId },
  );
  return response.data;
}

export async function verifyPlanPayment(
  input: PaymentVerificationInput,
): Promise<void> {
  await api.post("/api/payments/verify", input);
}

export async function getCurrentSubscription(): Promise<CurrentSubscription> {
  const response = await api.get<{
    status: string;
    data: CurrentSubscription;
  }>("/api/subscriptions/me");
  return response.data.data;
}

export async function getPaymentHistory(): Promise<PaymentHistoryResponse> {
  const response = await api.get<{
    status: string;
    data: PaymentHistoryResponse["data"];
    meta: PaymentHistoryResponse["meta"];
  }>("/api/payments/history", { params: { page: 1, limit: 20 } });
  return { data: response.data.data, meta: response.data.meta };
}
