import type { Category } from "./Category.ts";
import type { ProductVariant } from "./ProductVariant.ts";

export interface Product {
    id: string;
    name: string;
    description: string;
    category: Category;
    variants: ProductVariant[];
}