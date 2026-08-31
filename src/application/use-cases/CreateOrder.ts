import type { Order } from "../../domain/entities/Order.ts";
import type { OrderProduct } from "../../domain/entities/OrderProduct.ts";
import type { OrderRepository } from "../../domain/ports/OrderRepository.ts";
import type { ProductRepository } from "../../domain/ports/ProductRepository.ts";

export interface CreateOrderProduct {
    productVariantId: string;
    quantity: number;
}

export interface CreateOrderData {
    userId: string;
    products: CreateOrderProduct[];
}

export class CreateOrder {
    private readonly orderRepository: OrderRepository;
    private readonly productRepository: ProductRepository;

    constructor(
        orderRepository: OrderRepository,
        productRepository: ProductRepository
    ) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
    }

    execute(data: CreateOrderData): Order {
        if (data.products.length === 0) {
            throw new Error("Order must contain at least one product");
        }

        const orderProducts: OrderProduct[] = data.products.map(item => {
            if (item.quantity <= 0) {
                throw new Error("Quantity must be greater than zero");
            }

            const variant = this.productRepository.findVariantById(
                item.productVariantId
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

            return {
                product,
                productVariantId: variant.id,
                quantity: item.quantity,
                unitPrice: variant.price
            };
        });

        const total = orderProducts.reduce(
            (sum, item) => sum + item.unitPrice * item.quantity,
            0
        );

        const order: Order = {
            id: crypto.randomUUID(),
            userId: data.userId,
            total,
            status: "PENDING",
            date: new Date().toISOString(),
            products: orderProducts
        };

        return this.orderRepository.create(order);
    }
}