"use client";

type Props = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  ariaLabel?: string;
};

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 10,
  ariaLabel = "Quantity",
}: Props) {
  const clamp = (n: number) => Math.max(min, Math.min(max, n));
  return (
    <div className="inline-flex items-center rounded-card border border-espresso/20 bg-cream">
      <button
        type="button"
        onClick={() => onChange(clamp(value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className="px-3 py-2 text-lg leading-none text-espresso transition-colors hover:text-warm-brown disabled:cursor-not-allowed disabled:text-espresso/30"
      >
        −
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value}
        onChange={(e) => {
          const n = Number.parseInt(e.target.value, 10);
          if (Number.isFinite(n)) onChange(clamp(n));
        }}
        aria-label={ariaLabel}
        className="w-12 border-x border-espresso/10 bg-transparent py-2 text-center text-sm focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <button
        type="button"
        onClick={() => onChange(clamp(value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className="px-3 py-2 text-lg leading-none text-espresso transition-colors hover:text-warm-brown disabled:cursor-not-allowed disabled:text-espresso/30"
      >
        +
      </button>
    </div>
  );
}
