import type { Order } from "../../domain/entities/Order.ts";
import type { OrderRepository } from "../../domain/ports/OrderRepository.ts";

export interface RemoveProductData {
    orderId: string;
    productVariantId: string;
}

export class RemoveProductFromOrder {
    private readonly orderRepository: OrderRepository;

    constructor(orderRepository: OrderRepository) {
        this.orderRepository = orderRepository;
    }

    execute(data: RemoveProductData): Order {
        const order = this.orderRepository.findById(data.orderId);

        if (!order) {
            throw new Error("Order not found");
        }

        if (order.status !== "PENDING") {
            throw new Error("Order cannot be modified");
        }

        const products = order.products.filter(
            item => item.productVariantId !== data.productVariantId
        );

        if (products.length === order.products.length) {
            throw new Error("Product not found in order");
        }

        const total = products.reduce(
            (sum, item) => sum + item.unitPrice * item.quantity,
            0
        );

        return this.orderRepository.update(data.orderId, {
            products,
            total
        })!;
    }
}