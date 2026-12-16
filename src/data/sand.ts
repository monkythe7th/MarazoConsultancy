import type { Product } from "@/types/product";

export const sandProducts: Product[] = [
  {
    id: "sand-building",
    slug: "building-sand",
    name: "Building Sand",
    category: "sand",
    description:
      "Clean, well-graded bricklaying and general construction sand sold by cubic metre or tipper load.",
    unit: "per_m3",
    price: 0,
    minOrderQuantity: 1,
    inStock: true,
    specs: {
      Application: "Bricklaying, general masonry",
      Supply: "Loose tipper load / cubic metre",
    },
  },
  {
    id: "sand-plaster",
    slug: "plaster-sand",
    name: "Plaster Sand",
    category: "sand",
    description:
      "Fine screened sand ideal for smooth interior and exterior wall plastering and screeds.",
    unit: "per_m3",
    price: 0,
    minOrderQuantity: 1,
    inStock: true,
    specs: {
      Application: "Plastering, screeding",
      Grade: "Fine screened",
    },
  },
  {
    id: "sand-river",
    slug: "river-sand",
    name: "River Sand (Concrete Sand)",
    category: "sand",
    description:
      "Coarse washed river sand suited for concrete mixing, paving bedding, and slabs.",
    unit: "per_m3",
    price: 0,
    minOrderQuantity: 1,
    inStock: true,
    specs: {
      Application: "Concrete mixes, paving bedding",
      Grade: "Coarse washed",
    },
  },
];
