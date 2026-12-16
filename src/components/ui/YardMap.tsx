import { toMapsEmbedHref, toMapsSearchHref } from "@/lib/formatting";

interface YardMapProps {
  address: string;
}

export function YardMap({ address }: YardMapProps) {
  return (
    <div className="card yard-map">
      <div className="yard-map__header">
        <strong>Yard Location</strong>
        <a
          href={toMapsSearchHref(address)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in Maps
        </a>
      </div>
      <iframe
        title={`Map showing ${address}`}
        src={toMapsEmbedHref(address)}
        className="yard-map__frame"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
