import { ProductCard } from "@/components/catalog/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brickProducts } from "@/data/bricks";
import { sandProducts } from "@/data/sand";

export default function ProductsOverviewPage() {
  return (
    <section className="page-section">
      <SectionHeading
        title="Bricks &amp; Sand Catalog"
        subtitle="Browse all building materials available for yard pickup or site delivery."
      />

      <h3>Bricks</h3>
      <div className="grid">
        {brickProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <h3 style={{ marginTop: "2rem" }}>Sand &amp; Aggregates</h3>
      <div className="grid">
        {sandProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
