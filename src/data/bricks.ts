import type { Product } from "@/types/product";

export const brickProducts: Product[] = [
  {
    id: "brick-maxi-4-5",
    slug: "maxi-brick-4-5",
    name: '4.5" Maxi Brick',
    category: "bricks",
    description:
      "4.5-inch maxi brick ideal for internal partition walls and non-load-bearing masonry.",
    unit: "per_brick",
    price: 0,
    minOrderQuantity: 100,
    inStock: true,
    imageUrl: "/images/bricks/maxi-4-5.jpg",
    specs: {
      Size: '4.5" (~115 mm width)',
      Application: "Internal partitions",
    },
  },
  {
    id: "brick-maxi-6",
    slug: "maxi-brick-6",
    name: '6" Maxi Brick',
    category: "bricks",
    description:
      "6-inch maxi brick suited for standard external walls, residential builds, and general load-bearing work.",
    unit: "per_brick",
    price: 0,
    minOrderQuantity: 100,
    inStock: true,
    imageUrl: "/images/bricks/maxi-6.jpg",
    specs: {
      Size: '6" (~140–150 mm width)',
      Application: "External & load-bearing walls",
    },
  },
  {
    id: "brick-maxi-9",
    slug: "maxi-brick-9",
    name: '9" Maxi Brick',
    category: "bricks",
    description:
      "9-inch heavy-duty maxi brick for structural walls, boundary walls, and foundations.",
    unit: "per_brick",
    price: 0,
    minOrderQuantity: 100,
    inStock: true,
    imageUrl: "/images/bricks/maxi-9.jpg",
    specs: {
      Size: '9" (~220–230 mm width)',
      Application: "Heavy structural & boundary walls",
    },
  },
];
