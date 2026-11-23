export interface Product {
  id: string;
  name: string;
  description: string;
  priceInCents: number;
  rating: number; // 0–5
}

export const products: Product[] = [
  { id: "p1", name: "Mechanische Tastatur", description: "Taktile Switches für lange Coding-Sessions.", priceInCents: 12999, rating: 4.5 },
  { id: "p2", name: "4K-Monitor", description: "27 Zoll, perfekt für Split-Screen mit Copilot Chat.", priceInCents: 34900, rating: 4 },
  { id: "p3", name: "Octocat-Tasse", description: "Für den Kaffee vor der Live-Demo.", priceInCents: 1499, rating: 5 },
];
