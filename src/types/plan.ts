export type PlanName = "FREE" | "PRO" | "PREMIUM";
export type BillingCycle = "MONTHLY" | "YEARLY";

export interface Plan {
  id: string;
  name: PlanName;
  price: number;
  billingCycle: BillingCycle;
  currency: string;
  duration: { value: number; unit: "month" | "year" };
  features: string[];
  limits: {
    projects: number;
    membersPerProject: number;
    tasks: number;
  };
  maxProjects: number;
  maxMembers: number;
  maxTasks: number;
  isActive: boolean;
}

export interface PlanOrder {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
  plan: PlanName;
  receipt: string;
}

export interface CreatePlanOrderResponse {
  status: string;
  message: string;
  data: PlanOrder;
}

export interface PaymentVerificationInput {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export interface CurrentSubscription {
  id: string;
  status: "ACTIVE" | "CANCELLED" | "EXPIRED";
  startDate: string;
  endDate: string | null;
  remainingDays: number | null;
  paymentStatus: string;
  plan: Plan;
}

export interface PaymentHistoryEntry {
  orderId: string | null;
  paymentId: string | null;
  amount: number;
  currency: string;
  status: "PENDING" | "CREATED" | "PAID" | "FAILED" | "REFUNDED";
  plan: PlanName;
  date: string;
}

export interface PaymentHistoryResponse {
  data: PaymentHistoryEntry[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
