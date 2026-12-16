export type ProductCategory = "bricks" | "sand";

export type PricingUnit = "per_1000" | "per_brick" | "per_m3" | "per_load";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  description: string;
  unit: PricingUnit;
  price: number;
  minOrderQuantity: number;
  inStock: boolean;
  imageUrl?: string;
  specs?: Record<string, string>;
}
