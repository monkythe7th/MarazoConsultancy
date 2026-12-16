import { ProductCard } from "@/components/catalog/ProductCard";
import { SandVolumeCalculator } from "@/components/catalog/SandVolumeCalculator";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sandProducts } from "@/data/sand";

export default function SandPage() {
  return (
    <section className="page-section">
      <SectionHeading
        title="Sand &amp; Aggregates"
        subtitle="Building sand, plaster sand, and river sand delivered by cubic metre or tipper load."
      />
      <div className="grid">
        {sandProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div style={{ marginTop: "2rem" }}>
        <SandVolumeCalculator />
      </div>
    </section>
  );
}
