import { describe, expect, it } from "vitest";
import {
  addItem,
  cartCount,
  cartTotal,
  changeQuantity,
  type CartItem,
} from "./cart";
import type { Dish } from "./menu";

const risotto: Dish = {
  id: "risotto",
  name: "Risotto aux champignons",
  description: "",
  price: 1500,
};

const limonade: Dish = {
  id: "limonade",
  name: "Limonade maison",
  description: "",
  price: 400,
};

describe("panier", () => {
  it("ajoute un plat avec une quantité de 1", () => {
    const cart = addItem([], risotto);
    expect(cart).toEqual([
      { id: "risotto", name: "Risotto aux champignons", price: 1500, quantity: 1 },
    ]);
  });

  it("augmente la quantité quand le plat est déjà dans le panier", () => {
    const cart = addItem(addItem([], risotto), risotto);
    expect(cart).toHaveLength(1);
    expect(cart[0].quantity).toBe(2);
  });

  it("retire le plat quand la quantité tombe à 0", () => {
    const cart = changeQuantity(addItem([], risotto), "risotto", -1);
    expect(cart).toEqual([]);
  });

  it("compte les articles et calcule le total", () => {
    let cart: CartItem[] = [];
    cart = addItem(cart, risotto);
    cart = addItem(cart, risotto);
    cart = addItem(cart, limonade);
    expect(cartCount(cart)).toBe(3);
    expect(cartTotal(cart)).toBe(3400);
  });
});
