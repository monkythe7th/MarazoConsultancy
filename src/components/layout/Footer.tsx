import Link from "next/link";
import { ContactNumberLinks } from "@/components/ui/ContactNumberLinks";
import { siteConfig } from "@/data/site";
import { toMapsSearchHref } from "@/lib/formatting";

const FOOTER_LINKS = [
  { label: "Bricks", href: "/products/bricks" },
  { label: "Sand", href: "/products/sand" },
  { label: "TLB Hire", href: "/tlb-hire" },
  { label: "Request Quote", href: "/quote" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <strong>{siteConfig.name}</strong>
          <p>{siteConfig.tagline}</p>
        </div>
        <div>
          <p>
            <a
              href={toMapsSearchHref(siteConfig.contact.address)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {siteConfig.contact.address}
            </a>
          </p>
          <p>{siteConfig.contact.hours}</p>
          <p>
            <ContactNumberLinks value={siteConfig.contact.phone} kind="tel" />{" "}
            &middot;{" "}
            <ContactNumberLinks value={siteConfig.contact.email} kind="email" />
          </p>
        </div>
        <nav aria-label="Footer navigation" className="footer-nav">
          <ul className="footer-nav__list">
            {FOOTER_LINKS.map((item, index) => (
              <li key={item.href} className="footer-nav__item">
                {index > 0 ? (
                  <span aria-hidden="true" className="footer-nav__sep">
                    |
                  </span>
                ) : null}
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
