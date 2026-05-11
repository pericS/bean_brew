export type RoastLevel = "LIGHT" | "MEDIUM" | "MEDIUM_DARK" | "DARK";

export type SubscriptionCadence = "WEEKLY" | "BIWEEKLY" | "MONTHLY";

export type ProductVariant = {
  id: string;
  sku: string;
  weightOz: number;
  priceCents: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortBlurb: string;
  origin: string;
  roastLevel: RoastLevel;
  tastingNotes: string[];
  imagePath: string;
  featured: boolean;
  variants: ProductVariant[];
};

export type ShippingAddress = {
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
};

export type OrderItem = {
  id: string;
  productId: string;
  productSlug: string;
  productName: string;
  variantId: string;
  weightOz: number;
  quantity: number;
  unitPriceCents: number;
  isSubscription: boolean;
  cadence?: SubscriptionCadence;
};

export type Order = {
  id: string;
  email: string;
  shippingAddress: ShippingAddress;
  items: OrderItem[];
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  createdAt: string;
};

export type Subscription = {
  id: string;
  productId: string;
  productSlug: string;
  productName: string;
  variantId: string;
  weightOz: number;
  customerEmail: string;
  cadence: SubscriptionCadence;
  createdAt: string;
};
