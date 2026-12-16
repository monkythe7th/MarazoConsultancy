import { Button } from "@/components/ui/Button";
import { formatCurrency, formatUnitLabel } from "@/lib/formatting";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="card">
      {product.imageUrl ? (
        <img
          src={product.imageUrl}
          alt={product.name}
          className="card__image"
          loading="lazy"
        />
      ) : null}
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p>
        <strong>{formatCurrency(product.price)}</strong>{" "}
        <span>({formatUnitLabel(product.unit)})</span>
      </p>
      {product.specs ? (
        <dl className="specs-list">
          {Object.entries(product.specs).map(([key, value]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      <Button href={`/quote?product=${product.slug}`}>Request Quote</Button>
    </article>
  );
}
