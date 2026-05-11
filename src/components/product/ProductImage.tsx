import type { Product, RoastLevel } from "@/lib/types";

const ROAST_PALETTE: Record<RoastLevel, { bag: string; label: string; ink: string }> = {
  LIGHT: { bag: "#D4B896", label: "#EFE6D2", ink: "#4A372A" },
  MEDIUM: { bag: "#A07B5C", label: "#EFE6D2", ink: "#2A1B12" },
  MEDIUM_DARK: { bag: "#6F4830", label: "#EFE6D2", ink: "#2A1B12" },
  DARK: { bag: "#3A2418", label: "#D4B896", ink: "#2A1B12" },
};

type Props = {
  product: Product;
  className?: string;
};

export function ProductImage({ product, className }: Props) {
  const palette = ROAST_PALETTE[product.roastLevel];
  return (
    <svg
      viewBox="0 0 400 500"
      role="img"
      aria-label={`${product.name} coffee bag illustration`}
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="400" height="500" fill="var(--color-cream-deep)" />
      <rect x="70" y="80" width="260" height="360" rx="14" fill={palette.bag} />
      <rect x="70" y="80" width="260" height="56" rx="14" fill={palette.label} opacity="0.6" />
      <rect x="100" y="180" width="200" height="140" rx="6" fill={palette.label} />
      <text
        x="200"
        y="232"
        fontFamily="Georgia, serif"
        fontSize="22"
        fontWeight="500"
        fill={palette.ink}
        textAnchor="middle"
      >
        {product.name.length > 18 ? product.name.slice(0, 18) + "…" : product.name}
      </text>
      <text
        x="200"
        y="262"
        fontFamily="Georgia, serif"
        fontSize="11"
        letterSpacing="2"
        fill={palette.ink}
        textAnchor="middle"
        opacity="0.7"
      >
        {product.origin.toUpperCase()}
      </text>
      <text
        x="200"
        y="296"
        fontFamily="Georgia, serif"
        fontSize="10"
        letterSpacing="3"
        fill={palette.ink}
        textAnchor="middle"
        opacity="0.5"
      >
        SMALL · BATCH
      </text>
    </svg>
  );
}
