import { Fragment } from "react";
import {
  parseContactNumbers,
  toMailtoHref,
  toTelHref,
  toWhatsAppHref,
} from "@/lib/formatting";

type ContactLinkKind = "tel" | "whatsapp" | "email";

const HREF_BUILDERS: Record<ContactLinkKind, (value: string) => string> = {
  tel: toTelHref,
  whatsapp: toWhatsAppHref,
  email: toMailtoHref,
};

interface ContactNumberLinksProps {
  value: string;
  kind: ContactLinkKind;
}

export function ContactNumberLinks({ value, kind }: ContactNumberLinksProps) {
  const entries = parseContactNumbers(value);
  const buildHref = HREF_BUILDERS[kind];

  return (
    <>
      {entries.map((entry, index) => {
        const externalProps =
          kind === "whatsapp"
            ? { target: "_blank" as const, rel: "noopener noreferrer" }
            : {};

        return (
          <Fragment key={`${kind}-${index}-${entry}`}>
            {index > 0 ? " | " : null}
            <a href={buildHref(entry)} {...externalProps}>
              {entry}
            </a>
          </Fragment>
        );
      })}
    </>
  );
}
