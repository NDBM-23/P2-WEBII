import { GetProduct } from "../../application/use-cases/GetProduct.ts";
import { GetProducts } from "../../application/use-cases/GetProducts.ts";
import { GetOrder } from "../../application/use-cases/GetOrder.ts";
import { GetOrders } from "../../application/use-cases/GetOrders.ts";
import { CreateUser } from "../../application/use-cases/CreateUser.ts";
import { UpdateUser } from "../../application/use-cases/UpdateUser.ts";
import { DeleteUser } from "../../application/use-cases/DeleteUser.ts";
import { CreateOrder } from "../../application/use-cases/CreateOrder.ts";
import { AddProductToOrder } from "../../application/use-cases/AddProductToOrder.ts";
import { RemoveProductFromOrder } from "../../application/use-cases/RemoveProductFromOrder.ts";
import { CancelOrder } from "../../application/use-cases/CancelOrder.ts";

import type { ProductRepository } from "../../domain/ports/ProductRepository.ts";
import type { UserRepository } from "../../domain/ports/UserRepository.ts";
import type { OrderRepository } from "../../domain/ports/OrderRepository.ts";

interface Repositories {
    productRepository: ProductRepository;
    userRepository: UserRepository;
    orderRepository: OrderRepository;
}

export function createResolvers({
    productRepository,
    userRepository,
    orderRepository
}: Repositories) {
    const getProduct = new GetProduct(productRepository);
    const getProducts = new GetProducts(productRepository);

    const getOrder = new GetOrder(orderRepository);
    const getOrders = new GetOrders(orderRepository);

    const createUser = new CreateUser(userRepository);
    const updateUser = new UpdateUser(userRepository);
    const deleteUser = new DeleteUser(userRepository);

    const createOrder = new CreateOrder(
        orderRepository,
        productRepository
    );

    const addProductToOrder = new AddProductToOrder(
        orderRepository,
        productRepository
    );

    const removeProductFromOrder = new RemoveProductFromOrder(
        orderRepository
    );

    const cancelOrder = new CancelOrder(orderRepository);

    return {
        Query: {
            order: (_parent: unknown, args: { orderId: string }) => {
                const order = getOrder.execute(args.orderId);

                if (!order) {
                    throw new Error("Order not found");
                }

                return order;
            },

            orders: () => {
                return getOrders.execute("1");
            },

            product: (_parent: unknown, args: { productId: string }) => {
                const product = getProduct.execute(args.productId);

                if (!product) {
                    throw new Error("Product not found");
                }

                return product;
            },

            products: (
                _parent: unknown,
                args: {
                    categoryId?: string;
                    size?: "SMALL" | "MEDIUM" | "LARGE";
                    maxPrice?: number;
                    page?: number;
                    limit?: number;
                }
            ) => {
                return getProducts.execute(args);
            }
        },

        Mutation: {
            createUser: (
                _parent: unknown,
                args: {
                    input: {
                        name: string;
                        email: string;
                        password: string;
                    };
                }
            ) => {
                return createUser.execute(args.input);
            },

            updateUser: (
                _parent: unknown,
                args: {
                    input: {
                        name?: string;
                        email?: string;
                        password?: string;
                    };
                }
            ) => {
                return updateUser.execute({
                    userId: "1",
                    ...args.input
                });
            },

            deleteUser: (
                _parent: unknown,
                args: {
                    input: {
                        password: string;
                    };
                }
            ) => {
                if (!args.input.password) {
                    throw new Error("Password is required");
                }

                return deleteUser.execute("1");
            },

            createOrder: (
                _parent: unknown,
                args: {
                    input: {
                        products: {
                            productVariantId: string;
                            quantity: number;
                        }[];
                    };
                }
            ) => {
                return createOrder.execute({
                    userId: "1",
                    products: args.input.products
                });
            },

            addProductToOrder: (
                _parent: unknown,
                args: {
                    input: {
                        orderId: string;
                        productVariantId: string;
                        quantity: number;
                    };
                }
            ) => {
                return addProductToOrder.execute(args.input);
            },

            removeProductFromOrder: (
                _parent: unknown,
                args: {
                    input: {
                        orderId: string;
                        productVariantId: string;
                    };
                }
            ) => {
                return removeProductFromOrder.execute(args.input);
            },

            cancelOrder: (
                _parent: unknown,
                args: {
                    input: {
                        orderId: string;
                    };
                }
            ) => {
                return cancelOrder.execute(args.input.orderId);
            }
        },

        ProductVariant: {
            originalProduct: (variant: {
                productId: string;
            }) => {
                const product = productRepository.findById(variant.productId);

                if (!product) {
                    throw new Error("Product not found");
                }

                return product;
            }
        },

        Order: {
            user: (order: { userId: string }) => {
                const user = userRepository.findById(order.userId);

                if (!user) {
                    throw new Error("User not found");
                }

                return user;
            }
        }
    };
}