import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";

const SUPPLY_CARDS = [
  {
    title: "Bricks",
    description: 'Maxi bricks in 4.5", 6", and 9" sizes for all walling needs.',
    href: "/products/bricks",
    cta: "View Bricks",
    imageUrl: "/images/bricks/maxi-6.jpg",
    imageAlt: 'Stacked 6" grey cement maxi bricks',
  },
  {
    title: "Sand & Aggregates",
    description:
      "Building sand, plaster sand, and washed river sand per cubic metre.",
    href: "/products/sand",
    cta: "View Sand",
    imageUrl: "/images/sand/sand-main.jpg",
    imageAlt: "Stockpiles of building, plaster, and river sand",
  },
  {
    title: "TLB Plant Hire",
    description:
      "Case T580 4x4 Tractor-Loader-Backhoe hire for excavation, trenching, and loading.",
    href: "/tlb-hire",
    cta: "Book TLB",
    imageUrl: "/images/tlb/tlb-main.jpg",
    imageAlt: "Case T580 4x4 Tractor-Loader-Backhoe in yard",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="page-section">
        <h1>{siteConfig.name}</h1>
        <p>{siteConfig.tagline}</p>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <Button href="/products/bricks">Shop Bricks</Button>
          <Button href="/products/sand" variant="secondary">
            Shop Sand
          </Button>
          <Button href="/tlb-hire" variant="secondary">
            Hire a TLB
          </Button>
        </div>
      </section>

      <section className="page-section">
        <SectionHeading
          title="What We Supply"
          subtitle="Direct yard collection or tipper delivery to your construction site."
        />
        <div className="grid">
          {SUPPLY_CARDS.map((card) => (
            <article key={card.href} className="card">
              <img
                src={card.imageUrl}
                alt={card.imageAlt}
                className="card__image"
                loading="lazy"
              />
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <Button href={card.href}>{card.cta}</Button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
