"use client";

import Script from "next/script";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useCurrentSubscription, usePaymentHistory } from "@/hooks/use-subscription";
import { usePlans } from "@/hooks/use-plans";
import {
  createPlanOrder,
  verifyPlanPayment,
} from "@/lib/plans";
import { queryKeys } from "@/lib/query-keys";
import { getErrorMessage } from "@/lib/error-message";
import type {
  PaymentHistoryEntry,
  PaymentVerificationInput,
  Plan,
} from "@/types/plan";

type RazorpayCheckoutResponse = PaymentVerificationInput;

interface RazorpayCheckoutOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpayCheckoutResponse) => void;
  modal: { ondismiss: () => void };
  theme: { color: string };
}

interface RazorpayCheckoutInstance {
  open: () => void;
}

declare global {
  interface Window {
    Razorpay?: new (
      options: RazorpayCheckoutOptions,
    ) => RazorpayCheckoutInstance;
  }
}

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
});

function formatPrice(plan: Plan): string {
  if (plan.price === 0) return "Free";
  const period = plan.billingCycle === "MONTHLY" ? "month" : "year";
  return `${currencyFormatter.format(plan.price)} / ${period}`;
}

function formatLimit(limit: number, label: string): string {
  return limit === -1 ? `Unlimited ${label}` : `${limit} ${label}`;
}

function formatPaymentDate(date: string): string {
  return dateFormatter.format(new Date(date));
}

function PaymentHistory({ entries }: { entries: PaymentHistoryEntry[] }) {
  if (!entries.length) {
    return (
      <p className="text-sm text-muted-foreground">
        Payments for this account will appear here.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b text-muted-foreground">
          <tr>
            <th className="py-2 pr-4 font-medium">Date</th>
            <th className="py-2 pr-4 font-medium">Plan</th>
            <th className="py-2 pr-4 font-medium">Amount</th>
            <th className="py-2 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr className="border-b last:border-0" key={entry.orderId ?? entry.date}>
              <td className="py-3 pr-4">{formatPaymentDate(entry.date)}</td>
              <td className="py-3 pr-4">{entry.plan}</td>
              <td className="py-3 pr-4">
                {currencyFormatter.format(entry.amount / 100)}
              </td>
              <td className="py-3 capitalize">{entry.status.toLowerCase()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PlansPage() {
  const queryClient = useQueryClient();
  const plansQuery = usePlans();
  const subscriptionQuery = useCurrentSubscription();
  const historyQuery = usePaymentHistory();
  const [checkoutReady, setCheckoutReady] = useState(false);
  const [checkoutActive, setCheckoutActive] = useState(false);
  const [checkoutLoadError, setCheckoutLoadError] = useState<string | null>(
    null,
  );
  const [verificationInput, setVerificationInput] =
    useState<PaymentVerificationInput | null>(null);

  const orderMutation = useMutation({ mutationFn: createPlanOrder });
  const verifyMutation = useMutation({
    mutationFn: verifyPlanPayment,
    onSuccess: async () => {
      setVerificationInput(null);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.subscription }),
        queryClient.invalidateQueries({ queryKey: queryKeys.paymentHistory }),
      ]);
    },
  });

  const plans = plansQuery.data ?? [];
  const currentSubscription = subscriptionQuery.data;

  function verifyPayment(input: PaymentVerificationInput) {
    setCheckoutActive(false);
    setVerificationInput(input);
    verifyMutation.mutate(input);
  }

  function handleCreateOrder(planId: string) {
    orderMutation.reset();
    verifyMutation.reset();
    setVerificationInput(null);
    setCheckoutLoadError(null);

    if (!window.Razorpay) {
      setCheckoutLoadError(
        "Payment checkout is still loading. Please try again in a moment.",
      );
      return;
    }

    orderMutation.mutate(planId, {
      onSuccess: ({ data: order }) => {
        const Checkout = window.Razorpay;
        if (!Checkout) {
          setCheckoutLoadError(
            "Payment checkout is unavailable. Please reload and try again.",
          );
          return;
        }

        const checkout = new Checkout({
          key: order.keyId,
          amount: order.amount,
          currency: order.currency,
          name: "Taskflow",
          description: `${order.plan} plan subscription`,
          order_id: order.orderId,
          handler: verifyPayment,
          modal: {
            ondismiss: () => setCheckoutActive(false),
          },
          theme: { color: "#2563eb" },
        });
        setCheckoutActive(true);
        checkout.open();
      },
    });
  }

  const checkoutBusy =
    orderMutation.isPending || verifyMutation.isPending || checkoutActive;

  return (
    <div className="flex flex-col gap-6">
      <Script
        id="razorpay-checkout"
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onReady={() => setCheckoutReady(true)}
        onError={() =>
          setCheckoutLoadError(
            "Payment checkout could not load. Check your connection and reload.",
          )
        }
      />

      <header>
        <h1 className="text-2xl font-bold tracking-tight">Plans & billing</h1>
        <p className="mt-1 text-muted-foreground">
          Manage your subscription and review payment history.
        </p>
      </header>

      {subscriptionQuery.isLoading ? (
        <Skeleton className="h-28" />
      ) : subscriptionQuery.isError ? (
        <p
          className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
          role="alert"
        >
          {getErrorMessage(
            subscriptionQuery.error,
            "Unable to load your current subscription.",
          )}
        </p>
      ) : currentSubscription ? (
        <section className="rounded-lg border bg-card p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-semibold">Current plan</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {currentSubscription.plan.name} ·{" "}
                {formatPrice(currentSubscription.plan)}
              </p>
            </div>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              {currentSubscription.status.toLowerCase()}
            </span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            {currentSubscription.endDate
              ? `Plan access ends ${dateFormatter.format(new Date(currentSubscription.endDate))}. This purchase does not auto-renew.`
              : "Your plan has no expiration date."}
          </p>
        </section>
      ) : null}

      <p className="rounded-lg border border-primary/20 bg-primary/5 p-4 text-sm text-muted-foreground">
        Your plan activates only after the backend verifies the payment with
        Razorpay. Subscriptions are one-time purchases and do not auto-renew.
      </p>

      {checkoutLoadError && (
        <p
          className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
          role="alert"
        >
          {checkoutLoadError}
        </p>
      )}
      {orderMutation.isError && (
        <p
          className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
          role="alert"
        >
          {getErrorMessage(
            orderMutation.error,
            "Unable to create a payment order.",
          )}
        </p>
      )}
      {verifyMutation.isError && (
        <div
          className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
          role="alert"
        >
          <p>
            {getErrorMessage(
              verifyMutation.error,
              "Payment verification failed. Your plan has not been activated.",
            )}
          </p>
          {verificationInput && (
            <Button
              className="mt-3"
              disabled={verifyMutation.isPending}
              onClick={() => verifyPayment(verificationInput)}
              type="button"
              variant="outline"
            >
              Retry payment verification
            </Button>
          )}
        </div>
      )}

      {plansQuery.isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <Skeleton className="h-72" key={index} />
          ))}
        </div>
      ) : plansQuery.isError ? (
        <p
          className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
          role="alert"
        >
          {getErrorMessage(plansQuery.error, "Unable to load plans.")}
        </p>
      ) : plans.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((plan) => {
            const isCurrentPlan =
              currentSubscription?.status === "ACTIVE" &&
              currentSubscription.plan.id === plan.id;

            return (
              <Card className="h-full" key={plan.id}>
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>{formatPrice(plan)}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="flex flex-col gap-3 text-sm">
                    <li>{formatLimit(plan.maxProjects, "projects")}</li>
                    <li>
                      {formatLimit(plan.maxMembers, "members per project")}
                    </li>
                    <li>{formatLimit(plan.maxTasks, "tasks")}</li>
                  </ul>
                </CardContent>
                <CardFooter>
                  {plan.price === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      Included with account registration
                    </p>
                  ) : isCurrentPlan ? (
                    <Button className="w-full" disabled type="button">
                      Current plan
                    </Button>
                  ) : (
                    <Button
                      className="w-full"
                      disabled={checkoutBusy || !checkoutReady}
                      onClick={() => handleCreateOrder(plan.id)}
                      type="button"
                    >
                      {orderMutation.isPending &&
                      orderMutation.variables === plan.id
                        ? "Creating order..."
                        : !checkoutReady
                          ? "Loading checkout..."
                          : "Choose plan"}
                    </Button>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      ) : (
        <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
          No active plans are available.
        </p>
      )}

      <section className="rounded-lg border bg-card p-5">
        <div className="mb-4">
          <h2 className="font-semibold">Payment history</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Recent orders and their verified payment status.
          </p>
        </div>
        {historyQuery.isLoading ? (
          <Skeleton className="h-24" />
        ) : historyQuery.isError ? (
          <p className="text-sm text-destructive" role="alert">
            {getErrorMessage(
              historyQuery.error,
              "Unable to load payment history.",
            )}
          </p>
        ) : (
          <PaymentHistory entries={historyQuery.data?.data ?? []} />
        )}
      </section>
    </div>
  );
}
