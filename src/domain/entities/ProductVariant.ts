export type Size = "SMALL" | "MEDIUM" | "LARGE";

export interface ProductVariant {
    id: string;
    productId: string;
    size: Size;
    price: number;
    available: boolean;
}