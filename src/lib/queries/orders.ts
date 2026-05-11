import { getOrderById as getFromStore } from "@/lib/store";
import type { Order } from "@/lib/types";

export function getOrderById(id: string): Order | undefined {
  return getFromStore(id);
}
