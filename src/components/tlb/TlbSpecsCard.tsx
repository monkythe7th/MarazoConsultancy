import { formatCurrency } from "@/lib/formatting";
import type { TlbMachine } from "@/types/rental";

interface TlbSpecsCardProps {
  machine: TlbMachine;
}

export function TlbSpecsCard({ machine }: TlbSpecsCardProps) {
  return (
    <article className="card">
      {machine.imageUrl ? (
        <img
          src={machine.imageUrl}
          alt={`${machine.model} ${machine.name}`}
          className="card__image"
          loading="lazy"
        />
      ) : null}
      <h3>{machine.name}</h3>
      <p>{machine.model}</p>
      <p>{machine.description}</p>
      <dl className="specs-list">
        <div>
          <dt>Bucket Capacity</dt>
          <dd>{machine.bucketCapacity}</dd>
        </div>
        <div>
          <dt>Max Dig Depth</dt>
          <dd>{machine.digDepth}</dd>
        </div>
        <div>
          <dt>Hire Mode</dt>
          <dd>{machine.operatorIncluded ? "With Operator" : "Machine Only"}</dd>
        </div>
        <div>
          <dt>Hourly / Daily / Weekly</dt>
          <dd>
            {formatCurrency(machine.rates.hourly)} /{" "}
            {formatCurrency(machine.rates.daily)} /{" "}
            {formatCurrency(machine.rates.weekly)}
          </dd>
        </div>
      </dl>
    </article>
  );
}
