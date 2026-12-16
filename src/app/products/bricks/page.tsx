import { BrickCalculator } from "@/components/catalog/BrickCalculator";
import { ProductCard } from "@/components/catalog/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brickProducts } from "@/data/bricks";

export default function BricksPage() {
  return (
    <section className="page-section">
      <SectionHeading
        title="Maxi Bricks"
        subtitle='Available in 4.5", 6", and 9" sizes for internal, external, and structural walling.'
      />
      <div className="grid">
        {brickProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div style={{ marginTop: "2rem" }}>
        <BrickCalculator />
      </div>
    </section>
  );
}
