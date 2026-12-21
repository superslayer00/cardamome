import type { Timestamp } from "firebase/firestore";
import type { CartItem } from "./cart";

export const STATUSES = [
  "en attente",
  "en préparation",
  "prête",
  "récupérée",
] as const;

export type OrderStatus = (typeof STATUSES)[number];

export type Order = {
  id: string;
  customerName: string;
  phone: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: Timestamp | null;
};

// Renvoie le statut suivant, ou null si la commande est terminée.
export function nextStatus(status: OrderStatus): OrderStatus | null {
  const index = STATUSES.indexOf(status);
  return STATUSES[index + 1] ?? null;
}
