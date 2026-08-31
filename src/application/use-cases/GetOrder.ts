import type { Order } from "../../domain/entities/Order.ts";
import type { OrderRepository } from "../../domain/ports/OrderRepository.ts";

export class GetOrder {
    private readonly orderRepository: OrderRepository;

    constructor(orderRepository: OrderRepository) {
        this.orderRepository = orderRepository;
    }

    execute(id: string): Order | null {
        return this.orderRepository.findById(id);
    }
}