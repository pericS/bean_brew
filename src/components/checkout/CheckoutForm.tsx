"use client";

import { useActionState } from "react";
import { cartSubtotalCents, type CartLine } from "@/lib/cart-store";
import { placeOrder, type PlaceOrderState } from "@/lib/actions/place-order";
import { formatCents } from "@/lib/money";

const initialState: PlaceOrderState = { status: "idle" };

type Props = {
  lines: CartLine[];
};

const inputClass =
  "w-full rounded-md border border-espresso/20 bg-cream px-3 py-2.5 text-sm focus:border-warm-brown focus:outline-none";
const labelClass = "block text-xs uppercase tracking-widest text-espresso-soft";
const errorClass = "mt-1 block text-xs text-warm-brown-deep";
const legendClass = "text-xs uppercase tracking-[0.25em] text-espresso-soft";

export function CheckoutForm({ lines }: Props) {
  const action = placeOrder.bind(null, lines);
  const [state, formAction, pending] = useActionState(action, initialState);
  const fieldErrors = state.status === "error" ? state.fieldErrors ?? {} : {};
  const formError =
    state.status === "error" && !state.fieldErrors ? state.message : null;
  const totalCents = cartSubtotalCents(lines);

  return (
    <form action={formAction} className="space-y-10" noValidate>
      {formError && (
        <div className="rounded-card border border-warm-brown/30 bg-warm-brown/10 p-4 text-sm text-warm-brown-deep">
          {formError}
        </div>
      )}

      {/* Contact */}
      <fieldset className="space-y-3">
        <legend className={legendClass}>Contact</legend>
        <label className="block">
          <span className={labelClass}>Email</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            className={`mt-2 ${inputClass}`}
          />
          {fieldErrors.email && (
            <span className={errorClass}>{fieldErrors.email}</span>
          )}
        </label>
      </fieldset>

      {/* Shipping */}
      <fieldset className="space-y-3">
        <legend className={legendClass}>Shipping address</legend>
        <label className="block">
          <span className={labelClass}>Full name</span>
          <input
            type="text"
            name="shippingName"
            required
            autoComplete="name"
            className={`mt-2 ${inputClass}`}
          />
          {fieldErrors.shippingName && (
            <span className={errorClass}>{fieldErrors.shippingName}</span>
          )}
        </label>
        <label className="block">
          <span className={labelClass}>Address line 1</span>
          <input
            type="text"
            name="shippingLine1"
            required
            autoComplete="address-line1"
            className={`mt-2 ${inputClass}`}
          />
          {fieldErrors.shippingLine1 && (
            <span className={errorClass}>{fieldErrors.shippingLine1}</span>
          )}
        </label>
        <label className="block">
          <span className={labelClass}>
            Address line 2 <span className="text-espresso-soft/70">(optional)</span>
          </span>
          <input
            type="text"
            name="shippingLine2"
            autoComplete="address-line2"
            className={`mt-2 ${inputClass}`}
          />
        </label>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <label className="block sm:col-span-1">
            <span className={labelClass}>City</span>
            <input
              type="text"
              name="shippingCity"
              required
              autoComplete="address-level2"
              className={`mt-2 ${inputClass}`}
            />
            {fieldErrors.shippingCity && (
              <span className={errorClass}>{fieldErrors.shippingCity}</span>
            )}
          </label>
          <label className="block">
            <span className={labelClass}>State</span>
            <input
              type="text"
              name="shippingState"
              required
              autoComplete="address-level1"
              maxLength={2}
              placeholder="CA"
              className={`mt-2 ${inputClass} uppercase`}
            />
            {fieldErrors.shippingState && (
              <span className={errorClass}>{fieldErrors.shippingState}</span>
            )}
          </label>
          <label className="block">
            <span className={labelClass}>ZIP</span>
            <input
              type="text"
              name="shippingZip"
              required
              autoComplete="postal-code"
              inputMode="numeric"
              placeholder="94110"
              className={`mt-2 ${inputClass}`}
            />
            {fieldErrors.shippingZip && (
              <span className={errorClass}>{fieldErrors.shippingZip}</span>
            )}
          </label>
        </div>
      </fieldset>

      {/* Payment placeholder — visually present, server ignores entirely. */}
      <fieldset className="space-y-3">
        <legend className={legendClass}>
          Payment <span className="ml-2 normal-case tracking-normal text-espresso-soft">(demo · not charged)</span>
        </legend>
        <label className="block">
          <span className={labelClass}>Card number</span>
          <input
            type="text"
            name="card"
            inputMode="numeric"
            placeholder="4242 4242 4242 4242"
            autoComplete="off"
            className={`mt-2 ${inputClass}`}
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className={labelClass}>Expires</span>
            <input
              type="text"
              name="exp"
              placeholder="MM / YY"
              autoComplete="off"
              className={`mt-2 ${inputClass}`}
            />
          </label>
          <label className="block">
            <span className={labelClass}>CVC</span>
            <input
              type="text"
              name="cvc"
              inputMode="numeric"
              placeholder="123"
              autoComplete="off"
              className={`mt-2 ${inputClass}`}
            />
          </label>
        </div>
        <p className="pt-1 text-xs text-espresso-soft">
          This is a demo. No card data is stored or transmitted.
        </p>
      </fieldset>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-card bg-warm-brown px-6 py-4 text-sm font-medium text-cream transition-colors hover:bg-warm-brown-deep disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending ? "Placing order…" : `Place order · ${formatCents(totalCents)}`}
      </button>
    </form>
  );
}
