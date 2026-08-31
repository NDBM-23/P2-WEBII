import type { Order } from "../entities/Order.ts";

export interface OrderRepository {
    findById(id: string): Order | null;
    findByUserId(userId: string): Order[];

    create(order: Order): Order;
    update(id: string, data: Partial<Order>): Order | null;
    delete(id: string): boolean;
}