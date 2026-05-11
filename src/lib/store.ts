import type { Order, Subscription } from "./types";

const orders = new Map<string, Order>();
const subscriptions: Subscription[] = [];

// Seed one demo subscription on module load so /subscriptions is never empty
// after a fresh server start. Lost on restart — that's the whole point of
// the mock layer.
subscriptions.push({
  id: "sub_seed_huila",
  productId: "huila-reserve",
  productSlug: "huila-reserve",
  productName: "Huila Reserve",
  variantId: "HUI-12",
  weightOz: 12,
  customerEmail: "demo@beanandbrew.test",
  cadence: "BIWEEKLY",
  createdAt: new Date().toISOString(),
});

export function saveOrder(order: Order): void {
  orders.set(order.id, order);
}

export function getOrderById(id: string): Order | undefined {
  return orders.get(id);
}

export function addSubscription(sub: Subscription): void {
  subscriptions.push(sub);
}

export function listSubscriptions(): Subscription[] {
  return [...subscriptions];
}
