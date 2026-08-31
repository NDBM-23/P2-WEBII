import type { Order } from "../../domain/entities/Order.ts";
import type { OrderRepository } from "../../domain/ports/OrderRepository.ts";

export class GetOrders {
    private readonly orderRepository: OrderRepository;

    constructor(orderRepository: OrderRepository) {
        this.orderRepository = orderRepository;
    }

    execute(userId: string): Order[] {
        return this.orderRepository.findByUserId(userId);
    }
}