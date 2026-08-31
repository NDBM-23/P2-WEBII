import type { Order } from "../../../domain/entities/Order.ts";
import type { OrderRepository } from "../../../domain/ports/OrderRepository.ts";

export class InMemoryOrderRepository implements OrderRepository {
    private readonly orders: Order[] = [];

    findById(id: string): Order | null {
        return this.orders.find(order => order.id === id) ?? null;
    }

    findByUserId(userId: string): Order[] {
        return this.orders.filter(order => order.userId === userId);
    }

    create(order: Order): Order {
        this.orders.push(order);
        return order;
    }

    update(id: string, data: Partial<Order>): Order | null {
        const order = this.findById(id);

        if (!order) {
            return null;
        }

        Object.assign(order, data);

        return order;
    }

    delete(id: string): boolean {
        const index = this.orders.findIndex(order => order.id === id);

        if (index === -1) {
            return false;
        }

        this.orders.splice(index, 1);

        return true;
    }
}