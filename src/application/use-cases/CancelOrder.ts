import type { Order } from "../../domain/entities/Order.ts";
import type { OrderRepository } from "../../domain/ports/OrderRepository.ts";

export class CancelOrder {
    private readonly orderRepository: OrderRepository;

    constructor(orderRepository: OrderRepository) {
        this.orderRepository = orderRepository;
    }

    execute(orderId: string): Order {
        const order = this.orderRepository.findById(orderId);

        if (!order) {
            throw new Error("Order not found");
        }

        if (order.status !== "PENDING") {
            throw new Error("Order cannot be cancelled");
        }

        return this.orderRepository.update(orderId, {
            status: "CANCELLED"
        })!;
    }
}