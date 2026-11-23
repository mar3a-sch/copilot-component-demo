import type { Product } from "../../data/products";
import { Button } from "../Button";
import { formatPrice } from "../../utils/formatPrice";
import "./ProductCard.css";

export interface ProductCardProps {
  product: Product;
  onAddToCart?: (id: string) => void;
}

/**
 * Zeigt ein Produkt als Karte an. Setzt sich aus kleineren Komponenten zusammen.
 */
export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <article className="product-card">
      <h2 className="product-card__name">{product.name}</h2>
      <p className="product-card__description">{product.description}</p>
      {/* DEMO Schritt 2: Hier kommt die RatingStars-Komponente hin */}
      <div className="product-card__footer">
        <span className="product-card__price">{formatPrice(product.priceInCents)}</span>
        <Button label="In den Warenkorb" onClick={() => onAddToCart?.(product.id)} />
      </div>
    </article>
  );
}
