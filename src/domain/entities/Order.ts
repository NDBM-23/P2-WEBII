import type { OrderProduct } from "./OrderProduct.ts";

export type OrderStatus =
    | "CANCELLED"
    | "PENDING"
    | "PAID"
    | "SHIPPED"
    | "DELIVERED";

export interface Order {
    id: string;
    userId: string;
    total: number;
    status: OrderStatus;
    date: string;
    products: OrderProduct[];
}