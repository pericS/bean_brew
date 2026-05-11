"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { CartLine } from "@/lib/cart-store";
import { addSubscription, saveOrder } from "@/lib/store";
import type {
  Order,
  OrderItem,
  ShippingAddress,
  Subscription,
} from "@/lib/types";

export type PlaceOrderState =
  | { status: "idle" }
  | {
      status: "error";
      message: string;
      fieldErrors?: Record<string, string>;
    };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ZIP_RE = /^\d{5}(-\d{4})?$/;

function getString(fd: FormData, key: string): string {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim() : "";
}

function generateOrderId(): string {
  const time = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 8);
  return `BB-${time}-${rand}`;
}

export async function placeOrder(
  lines: CartLine[],
  _prevState: PlaceOrderState,
  formData: FormData,
): Promise<PlaceOrderState> {
  if (!lines || lines.length === 0) {
    return { status: "error", message: "Your cart is empty." };
  }

  const email = getString(formData, "email");
  const shippingName = getString(formData, "shippingName");
  const shippingLine1 = getString(formData, "shippingLine1");
  const shippingLine2 = getString(formData, "shippingLine2");
  const shippingCity = getString(formData, "shippingCity");
  const shippingState = getString(formData, "shippingState");
  const shippingZip = getString(formData, "shippingZip");

  const fieldErrors: Record<string, string> = {};
  if (!EMAIL_RE.test(email)) fieldErrors.email = "Enter a valid email.";
  if (!shippingName) fieldErrors.shippingName = "Required";
  if (!shippingLine1) fieldErrors.shippingLine1 = "Required";
  if (!shippingCity) fieldErrors.shippingCity = "Required";
  if (!shippingState) fieldErrors.shippingState = "Required";
  if (!ZIP_RE.test(shippingZip)) fieldErrors.shippingZip = "Enter a 5-digit ZIP.";

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors,
    };
  }

  const orderId = generateOrderId();

  const items: OrderItem[] = lines.map((line, idx) => ({
    id: `${orderId}-i${idx}`,
    productId: line.productId,
    productSlug: line.productSlug,
    productName: line.productName,
    variantId: line.variantId,
    weightOz: line.weightOz,
    quantity: line.quantity,
    unitPriceCents: line.unitPriceCents,
    isSubscription: line.isSubscription,
    cadence: line.cadence,
  }));

  const subtotalCents = items.reduce(
    (sum, i) => sum + i.unitPriceCents * i.quantity,
    0,
  );
  const shippingCents = 0; // mock — "free over $40" copy is informational
  const totalCents = subtotalCents + shippingCents;

  const shippingAddress: ShippingAddress = {
    name: shippingName,
    line1: shippingLine1,
    ...(shippingLine2 ? { line2: shippingLine2 } : {}),
    city: shippingCity,
    state: shippingState,
    zip: shippingZip,
    country: "US",
  };

  const order: Order = {
    id: orderId,
    email,
    shippingAddress,
    items,
    subtotalCents,
    shippingCents,
    totalCents,
    createdAt: new Date().toISOString(),
  };

  saveOrder(order);

  for (const item of items) {
    if (item.isSubscription && item.cadence) {
      const sub: Subscription = {
        id: `sub_${orderId}_${item.id}`,
        productId: item.productId,
        productSlug: item.productSlug,
        productName: item.productName,
        variantId: item.variantId,
        weightOz: item.weightOz,
        customerEmail: email,
        cadence: item.cadence,
        createdAt: order.createdAt,
      };
      addSubscription(sub);
    }
  }

  revalidatePath("/subscriptions");
  redirect(`/checkout/success?id=${orderId}`);
}
