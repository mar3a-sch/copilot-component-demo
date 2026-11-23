/**
 * Formatiert einen Preis in Cent als Euro-Betrag im deutschen Format.
 * @example formatPrice(12999) // "129,99 €"
 */
export function formatPrice(priceInCents: number): string {
  return new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(
    priceInCents / 100
  );
}
