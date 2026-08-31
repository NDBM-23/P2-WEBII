import type { Order } from "../../domain/entities/Order.ts";
import type { OrderRepository } from "../../domain/ports/OrderRepository.ts";
import type { ProductRepository } from "../../domain/ports/ProductRepository.ts";

export interface AddProductData {
    orderId: string;
    productVariantId: string;
    quantity: number;
}

export class AddProductToOrder {
    private readonly orderRepository: OrderRepository;
    private readonly productRepository: ProductRepository;

    constructor(
        orderRepository: OrderRepository,
        productRepository: ProductRepository
    ) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
    }

    execute(data: AddProductData): Order {
        const order = this.orderRepository.findById(data.orderId);

        if (!order) {
            throw new Error("Order not found");
        }

        if (order.status !== "PENDING") {
            throw new Error("Order cannot be modified");
        }

        if (data.quantity <= 0) {
            throw new Error("Quantity must be greater than zero");
        }

        const variant = this.productRepository.findVariantById(
            data.productVariantId
        );

        if (!variant) {
            throw new Error("Product variant not found");
        }

        if (!variant.available) {
            throw new Error("Product variant is not available");
        }

        const product = this.productRepository.findById(variant.productId);

        if (!product) {
            throw new Error("Product not found");
        }

        const existing = order.products.find(
            item => item.productVariantId === data.productVariantId
        );

        if (existing) {
            existing.quantity += data.quantity;
        } else {
            order.products.push({
                product,
                productVariantId: variant.id,
                quantity: data.quantity,
                unitPrice: variant.price
            });
        }

        order.total = order.products.reduce(
            (sum, item) => sum + item.unitPrice * item.quantity,
            0
        );

        return this.orderRepository.update(data.orderId, {
            products: order.products,
            total: order.total
        })!;
    }
}