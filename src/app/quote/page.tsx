import { QuoteRequestForm } from "@/components/quote/QuoteRequestForm";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function QuotePage() {
  return (
    <section className="page-section">
      <SectionHeading
        title="Request a Quote"
        subtitle="Get pricing for brick deliveries, sand loads, or TLB hire."
      />
      <QuoteRequestForm />
    </section>
  );
}
