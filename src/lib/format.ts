import type { RoastLevel, SubscriptionCadence } from "./types";

export function formatWeight(weightOz: number): string {
  if (weightOz === 32) return "2 lb";
  if (weightOz === 16) return "1 lb";
  return `${weightOz} oz`;
}

const ROAST_LABELS: Record<RoastLevel, string> = {
  LIGHT: "Light",
  MEDIUM: "Medium",
  MEDIUM_DARK: "Medium-Dark",
  DARK: "Dark",
};

export function formatRoastLevel(rl: RoastLevel): string {
  return ROAST_LABELS[rl];
}

const CADENCE_LABELS: Record<SubscriptionCadence, string> = {
  WEEKLY: "Every week",
  BIWEEKLY: "Every 2 weeks",
  MONTHLY: "Every month",
};

export function formatCadence(c: SubscriptionCadence): string {
  return CADENCE_LABELS[c];
}
