import { siteConfig } from "@/data/site";
import type { PricingUnit } from "@/types/product";

const UNIT_LABELS: Record<PricingUnit, string> = {
  per_1000: "per 1,000",
  per_brick: "per brick",
  per_m3: "per m³",
  per_load: "per load",
};

export function formatCurrency(amount: number): string {
  if (amount <= 0) return "Request Quote";
  const formatted = new Intl.NumberFormat(siteConfig.locale, {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return `${siteConfig.currencySymbol}${formatted}`;
}

export function formatUnitLabel(unit: PricingUnit): string {
  return UNIT_LABELS[unit];
}

export function parseContactNumbers(raw: string): string[] {
  return raw
    .split("|")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

export function toTelHref(phoneNumber: string): string {
  return `tel:${phoneNumber.replace(/[^\d+]/g, "")}`;
}

export function toWhatsAppHref(phoneNumber: string): string {
  return `https://wa.me/${phoneNumber.replace(/\D/g, "")}`;
}

export function toMailtoHref(email: string): string {
  return `mailto:${email.trim()}`;
}

export function toMapsSearchHref(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export function toMapsEmbedHref(address: string): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=14&output=embed`;
}
