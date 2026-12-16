import { TlbBookingForm } from "@/components/tlb/TlbBookingForm";
import { TlbSpecsCard } from "@/components/tlb/TlbSpecsCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { tlbFleet, tlbHireNotes } from "@/data/tlb";

export default function TlbHirePage() {
  return (
    <section className="page-section">
      <SectionHeading
        title="TLB Plant Hire"
        subtitle="Reliable Tractor-Loader-Backhoe rental for excavation, trenching, and site prep."
      />
      <div className="grid">
        {tlbFleet.map((machine) => (
          <TlbSpecsCard key={machine.id} machine={machine} />
        ))}
        <TlbBookingForm />
      </div>

      <div className="card" style={{ marginTop: "2rem" }}>
        <h3>Hire Terms &amp; Notes</h3>
        <ul>
          {tlbHireNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
