import { listSubscriptions } from "@/lib/store";
import type { Subscription } from "@/lib/types";

export function listAllSubscriptions(): Subscription[] {
  return listSubscriptions();
}
