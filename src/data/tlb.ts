import type { TlbMachine } from "@/types/rental";

export const tlbFleet: TlbMachine[] = [
  {
    id: "tlb-4x4-standard",
    name: "4x4 Tractor-Loader-Backhoe (TLB)",
    model: "Case T580",
    description:
      "Versatile 4x4 TLB for trenching, foundation excavation, site clearing, rubble removal, and loading bulk sand or bricks.",
    bucketCapacity: "1.0 m³ front loader bucket",
    digDepth: "4.3 m max dig depth",
    operatorIncluded: true,
    fuelPolicy: "wet_hire",
    rates: {
      hourly: 750,
      daily: 6000,
      weekly: 0,
    },
    minimumHours: 3,
    deliveryAvailable: true,
    imageUrl: "/images/tlb/tlb-main.jpg",
  },
];

export const tlbHireNotes: string[] = [
  "Rates can be configured for wet hire (with operator and fuel) or dry hire.",
  "Minimum booking duration applies; transport/lowbed fee depends on site distance.",
  "Ideal for trenching, site levelling, septic pits, foundation digging, and bulk loading.",
];
