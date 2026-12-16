import { ContactNumberLinks } from "@/components/ui/ContactNumberLinks";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { YardMap } from "@/components/ui/YardMap";
import { siteConfig } from "@/data/site";
import { toMapsSearchHref } from "@/lib/formatting";

export default function ContactPage() {
  return (
    <section className="page-section">
      <SectionHeading
        title="Contact &amp; Yard Hours"
        subtitle="Visit our supply yard or call for same-day dispatch availability."
      />
      <div className="grid">
        <div className="card">
          <p>
            <strong>Phone:</strong>{" "}
            <ContactNumberLinks value={siteConfig.contact.phone} kind="tel" />
          </p>
          <p>
            <strong>WhatsApp:</strong>{" "}
            <ContactNumberLinks
              value={siteConfig.contact.whatsapp}
              kind="whatsapp"
            />
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <ContactNumberLinks value={siteConfig.contact.email} kind="email" />
          </p>
          <p>
            <strong>Address:</strong>{" "}
            <a
              href={toMapsSearchHref(siteConfig.contact.address)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {siteConfig.contact.address}
            </a>
          </p>
          <p>
            <strong>Hours:</strong> {siteConfig.contact.hours}
          </p>
        </div>
        <YardMap address={siteConfig.contact.address} />
      </div>
    </section>
  );
}
62000101