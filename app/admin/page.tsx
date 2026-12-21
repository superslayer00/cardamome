"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import { formatPrice } from "@/lib/format";
import { getDb, getFirebaseAuth } from "@/lib/firebase";
import { nextStatus, type Order } from "@/lib/orders";

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(getFirebaseAuth(), (currentUser) => {
      setUser(currentUser);
      setChecking(false);
    });
  }, []);

  if (checking) {
    return <p className="p-8 text-center text-stone-600">Chargement…</p>;
  }

  return user ? <OrdersBoard /> : <LoginForm />;
}

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function login(event: FormEvent) {
    event.preventDefault();
    setError("");
    try {
      await signInWithEmailAndPassword(getFirebaseAuth(), email, password);
    } catch {
      setError("Email ou mot de passe incorrect.");
    }
  }

  return (
    <main className="mx-auto w-full max-w-sm px-4 py-16">
      <h1 className="mb-6 text-2xl font-bold">Espace restaurant</h1>
      <form onSubmit={login} className="flex flex-col gap-4">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-lg border border-stone-300 px-3 py-2"
          />
        </div>
        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium">
            Mot de passe
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-lg border border-stone-300 px-3 py-2"
          />
        </div>
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button
          type="submit"
          className="rounded-full bg-stone-900 px-6 py-3 font-medium text-white hover:bg-stone-700"
        >
          Se connecter
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-stone-500">
        <Link href="/" className="hover:underline">
          ← Retour au menu
        </Link>
      </p>
    </main>
  );
}

function OrdersBoard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const ordersQuery = query(
      collection(getDb(), "orders"),
      orderBy("createdAt", "desc"),
      limit(50)
    );
    return onSnapshot(
      ordersQuery,
      (snapshot) => {
        setOrders(
          snapshot.docs.map((docSnap) => ({
            id: docSnap.id,
            ...docSnap.data(),
          })) as Order[]
        );
      },
      () => setError("Impossible de charger les commandes.")
    );
  }, []);

  async function advance(order: Order) {
    const next = nextStatus(order.status);
    if (!next) return;
    await updateDoc(doc(getDb(), "orders", order.id), { status: next });
  }

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8">
      <header className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Commandes</h1>
        <button
          onClick={() => signOut(getFirebaseAuth())}
          className="rounded-full border border-stone-300 px-4 py-2 text-sm font-medium hover:bg-stone-100"
        >
          Se déconnecter
        </button>
      </header>

      {error && <p className="mb-4 text-sm text-red-700">{error}</p>}

      {orders.length === 0 && !error && (
        <p className="text-stone-600">Aucune commande pour le moment.</p>
      )}

      <ul className="flex flex-col gap-4">
        {orders.map((order) => {
          const next = nextStatus(order.status);
          return (
            <li
              key={order.id}
              className="rounded-xl border border-stone-200 bg-white p-4"
            >
              <div className="mb-2 flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold">
                    {order.customerName} · {order.phone}
                  </p>
                  <p className="text-sm text-stone-600">
                    Commande n°{order.id.slice(0, 6).toUpperCase()}
                    {order.createdAt &&
                      " · " +
                        order.createdAt.toDate().toLocaleTimeString("fr-FR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-900">
                  {order.status}
                </span>
              </div>

              <ul className="mb-3 text-sm">
                {order.items.map((item) => (
                  <li key={item.id} className="flex justify-between">
                    <span>
                      {item.quantity} × {item.name}
                    </span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between gap-4">
                <span className="font-semibold">
                  Total : {formatPrice(order.total)}
                </span>
                {next ? (
                  <button
                    onClick={() => advance(order)}
                    className="rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-700"
                  >
                    Marquer « {next} »
                  </button>
                ) : (
                  <span className="text-sm text-stone-500">Terminée</span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
