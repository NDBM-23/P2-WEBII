import type { Product } from "./Product.ts";

export interface OrderProduct {
    product: Product;
    productVariantId: string;
    quantity: number;
    unitPrice: number;
}