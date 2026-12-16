import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";

export default function AboutPage() {
  return (
    <section className="page-section">
      <SectionHeading
        title="About Our Yard"
        subtitle={siteConfig.tagline}
      />
      <div className="card">
        <p>
          Placeholder page for yard background, delivery coverage area, tipper
          truck fleet capacity, and TLB maintenance &amp; safety standards.
        </p>
      </div>
    </section>
  );
}
