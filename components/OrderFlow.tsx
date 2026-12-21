"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { menu, type Dish } from "@/lib/menu";
import {
  addItem,
  cartCount,
  cartTotal,
  changeQuantity,
  type CartItem,
} from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { getDb } from "@/lib/firebase";

export default function OrderFlow() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [orderRef, setOrderRef] = useState("");

  function quantityOf(id: string) {
    return cart.find((item) => item.id === id)?.quantity ?? 0;
  }

  function addDish(dish: Dish) {
    setCart(addItem(cart, dish));
  }

  function updateDish(id: string, delta: number) {
    setCart(changeQuantity(cart, id, delta));
  }

  async function submitOrder(event: FormEvent) {
    event.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Indiquez votre nom.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Indiquez un numéro de téléphone valide.");
      return;
    }

    setSending(true);
    try {
      const docRef = await addDoc(collection(getDb(), "orders"), {
        customerName: name.trim(),
        phone: phone.trim(),
        items: cart,
        total: cartTotal(cart),
        status: "en attente",
        createdAt: serverTimestamp(),
      });
      setOrderRef(docRef.id.slice(0, 6).toUpperCase());
      setCart([]);
      setName("");
      setPhone("");
    } catch {
      setError("Impossible d’envoyer la commande. Réessayez.");
    }
    setSending(false);
  }

  if (orderRef) {
    return (
      <main className="mx-auto w-full max-w-2xl px-4 py-16 text-center">
        <p className="text-sm uppercase tracking-widest text-amber-800">
          Commande envoyée
        </p>
        <h1 className="mt-2 text-3xl font-bold">Merci !</h1>
        <p className="mt-4 text-stone-600">
          Votre commande <strong>n°{orderRef}</strong> est bien reçue. Elle sera
          prête au comptoir dans environ 15 minutes.
        </p>
        <button
          onClick={() => setOrderRef("")}
          className="mt-8 rounded-full bg-stone-900 px-6 py-3 font-medium text-white hover:bg-stone-700"
        >
          Commander autre chose
        </button>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8 pb-28">
      <header className="mb-8">
        <p className="text-sm uppercase tracking-widest text-amber-800">
          Click &amp; collect
        </p>
        <h1 className="mt-1 text-3xl font-bold">Bistrot Cardamome</h1>
        <p className="mt-2 text-stone-600">
          Commandez en ligne, on prépare, vous récupérez sur place.
        </p>
      </header>

      {menu.map((section) => (
        <section key={section.title} className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">{section.title}</h2>
          <ul className="flex flex-col gap-3">
            {section.dishes.map((dish) => {
              const quantity = quantityOf(dish.id);
              return (
                <li
                  key={dish.id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-stone-200 bg-white p-4"
                >
                  <div>
                    <p className="font-medium">{dish.name}</p>
                    <p className="text-sm text-stone-600">
                      {dish.description}
                    </p>
                    <p className="mt-1 font-medium">
                      {formatPrice(dish.price)}
                    </p>
                  </div>
                  {quantity === 0 ? (
                    <button
                      onClick={() => addDish(dish)}
                      className="shrink-0 rounded-full border border-stone-900 px-4 py-2 text-sm font-medium hover:bg-stone-900 hover:text-white"
                    >
                      Ajouter
                    </button>
                  ) : (
                    <div className="flex shrink-0 items-center gap-3">
                      <button
                        onClick={() => updateDish(dish.id, -1)}
                        aria-label={`Retirer un ${dish.name}`}
                        className="h-8 w-8 rounded-full border border-stone-300 font-medium hover:bg-stone-100"
                      >
                        −
                      </button>
                      <span className="w-4 text-center font-medium">
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateDish(dish.id, 1)}
                        aria-label={`Ajouter un ${dish.name}`}
                        className="h-8 w-8 rounded-full border border-stone-300 font-medium hover:bg-stone-100"
                      >
                        +
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <section id="panier" className="rounded-xl border border-stone-200 bg-white p-5">
        <h2 className="mb-3 text-xl font-semibold">Votre commande</h2>

        {cart.length === 0 ? (
          <p className="text-stone-600">
            Votre panier est vide. Ajoutez un plat pour commencer.
          </p>
        ) : (
          <form onSubmit={submitOrder}>
            <ul className="mb-4 flex flex-col gap-2">
              {cart.map((item) => (
                <li key={item.id} className="flex justify-between gap-4">
                  <span>
                    {item.quantity} × {item.name}
                  </span>
                  <span className="whitespace-nowrap">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mb-4 flex justify-between border-t border-stone-200 pt-3 text-lg font-semibold">
              <span>Total</span>
              <span>{formatPrice(cartTotal(cart))}</span>
            </p>

            <div className="mb-3">
              <label htmlFor="name" className="mb-1 block text-sm font-medium">
                Votre nom
              </label>
              <input
                id="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="w-full rounded-lg border border-stone-300 px-3 py-2"
                placeholder="Prénom et nom"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="phone" className="mb-1 block text-sm font-medium">
                Téléphone
              </label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="w-full rounded-lg border border-stone-300 px-3 py-2"
                placeholder="06 12 34 56 78"
              />
            </div>

            {error && <p className="mb-3 text-sm text-red-700">{error}</p>}

            <button
              type="submit"
              disabled={sending}
              className="w-full rounded-full bg-stone-900 px-6 py-3 font-medium text-white hover:bg-stone-700 disabled:opacity-60"
            >
              {sending ? "Envoi en cours…" : "Commander"}
            </button>
          </form>
        )}
      </section>

      <footer className="mt-10 text-center text-sm text-stone-500">
        <Link href="/admin" className="hover:underline">
          Espace restaurant
        </Link>
      </footer>

      {cart.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 border-t border-stone-200 bg-white px-4 py-3">
          <a
            href="#panier"
            className="mx-auto flex max-w-2xl items-center justify-between font-medium"
          >
            <span>
              {cartCount(cart)} article{cartCount(cart) > 1 ? "s" : ""} ·{" "}
              {formatPrice(cartTotal(cart))}
            </span>
            <span className="rounded-full bg-stone-900 px-4 py-2 text-sm text-white">
              Voir le panier
            </span>
          </a>
        </div>
      )}
    </main>
  );
}
