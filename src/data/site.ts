export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Marazo Consultancy",
  tagline: "Quality building bricks, bulk sand deliveries, and reliable TLB plant hire. Specialising in construction needs.",
  currency: "LSL",
  currencySymbol: "M",
  locale: "en-LS",
  contact: {
    phone: "+266 6250 9493 | +266 0000 0000",
    whatsapp: "+266 6250 9493 | +266 6311 0027",
    email: "sales@example.com",
    address: "Lesia, Ha Thetsane, Maseru",
    hours: "Mon - Fri: 07:00 - 17:00 | Sat & Sun: 07:30 - 13:00",
  },
  navItems: [
    { label: "Home", href: "/" },
    { label: "Bricks", href: "/products/bricks" },
    { label: "Sand", href: "/products/sand" },
    { label: "TLB Hire", href: "/tlb-hire" },
    { label: "Get a Quote", href: "/quote" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
};
