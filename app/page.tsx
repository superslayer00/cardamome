import { menu } from "@/lib/menu";
import { formatPrice } from "@/lib/format";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8">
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
            {section.dishes.map((dish) => (
              <li
                key={dish.id}
                className="flex items-start justify-between gap-4 rounded-xl border border-stone-200 bg-white p-4"
              >
                <div>
                  <p className="font-medium">{dish.name}</p>
                  <p className="text-sm text-stone-600">{dish.description}</p>
                </div>
                <p className="whitespace-nowrap font-medium">
                  {formatPrice(dish.price)}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
