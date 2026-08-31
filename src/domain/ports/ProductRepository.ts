import type { Product } from "../entities/Product.ts";
import type { ProductVariant } from "../entities/ProductVariant.ts";

export interface ProductFilters {
    categoryId?: string;
    size?: "SMALL" | "MEDIUM" | "LARGE";
    maxPrice?: number;
    page?: number;
    limit?: number;
}

export interface ProductRepository {
    findById(id: string): Product | null;
    findMany(filters: ProductFilters): Product[];
    findVariantById(id: string): ProductVariant | null;
}