export const SUBSCRIPTION_DISCOUNT = 0.1;

export function formatCents(cents: number): string {
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

export function withSubscriptionDiscount(cents: number): number {
  return Math.round(cents * (1 - SUBSCRIPTION_DISCOUNT));
}
