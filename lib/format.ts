// Transforme des centimes en prix affiché, par exemple 1650 -> "16,50 €".
export function formatPrice(cents: number): string {
  return (cents / 100).toFixed(2).replace(".", ",") + " €";
}
