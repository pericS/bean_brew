import Link from "next/link";
import { CartIcon } from "@/components/cart/CartIcon";

export function Header() {
  return (
    <header className="border-b border-espresso/10 bg-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="font-display text-2xl tracking-tight">
          Bean &amp; Brew
        </Link>
        <nav className="flex items-center gap-8 text-sm">
          <Link
            href="/products"
            className="transition-colors hover:text-warm-brown"
          >
            Shop
          </Link>
          <Link
            href="/subscriptions"
            className="transition-colors hover:text-warm-brown"
          >
            Subscriptions
          </Link>
          <CartIcon />
        </nav>
      </div>
    </header>
  );
}
