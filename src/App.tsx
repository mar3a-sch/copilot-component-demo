import { useState } from "react";
import { products } from "./data/products";
import { ProductCard } from "./components/ProductCard";

export default function App() {
  const [cart, setCart] = useState<string[]>([]);

  return (
    <main className="app">
      <h1>Component Shop</h1>
      <p className="lead">Warenkorb: {cart.length} Artikel · gebaut mit React-Komponenten &amp; GitHub Copilot</p>
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onAddToCart={(id) => setCart((c) => [...c, id])} />
        ))}
      </div>
    </main>
  );
}
