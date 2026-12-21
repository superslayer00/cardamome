import type { Dish } from "./menu";

export type CartItem = {
  id: string;
  name: string;
  price: number; // en centimes
  quantity: number;
};

// Ajoute un plat au panier, ou augmente sa quantité s'il y est déjà.
export function addItem(cart: CartItem[], dish: Dish): CartItem[] {
  const existing = cart.find((item) => item.id === dish.id);
  if (existing) {
    return cart.map((item) =>
      item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
    );
  }
  return [
    ...cart,
    { id: dish.id, name: dish.name, price: dish.price, quantity: 1 },
  ];
}

// Change la quantité d'un plat. Le plat disparaît si la quantité tombe à 0.
export function changeQuantity(
  cart: CartItem[],
  id: string,
  delta: number
): CartItem[] {
  return cart
    .map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + delta } : item
    )
    .filter((item) => item.quantity > 0);
}

export function cartCount(cart: CartItem[]): number {
  return cart.reduce((count, item) => count + item.quantity, 0);
}

export function cartTotal(cart: CartItem[]): number {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}
