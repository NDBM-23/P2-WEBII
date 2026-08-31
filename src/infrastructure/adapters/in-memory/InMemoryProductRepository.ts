import type { Product } from "../../../domain/entities/Product.ts";
import type { ProductVariant } from "../../../domain/entities/ProductVariant.ts";
import type {
    ProductFilters,
    ProductRepository
} from "../../../domain/ports/ProductRepository.ts";
import type { Category } from "../../../domain/entities/Category.ts";

export class InMemoryProductRepository implements ProductRepository {
    private readonly categories: Category[] = [
        {
            id: "1",
            name: "Stickers",
            description: "Stickers decorativos de diferentes diseños."
        },
        {
            id: "2",
            name: "Pins",
            description: "Pins coleccionables de diferentes diseños."
        }
    ];

    private readonly products: Product[] = [
        {
            id: "1",
            name: "Sticker Gato Espacial",
            description: "Sticker de un gato astronauta.",
            category: this.categories[0],
            variants: [
                {
                    id: "1",
                    productId: "1",
                    size: "SMALL",
                    price: 25,
                    available: true
                },
                {
                    id: "2",
                    productId: "1",
                    size: "MEDIUM",
                    price: 35,
                    available: true
                }
            ]
        },
        {
            id: "2",
            name: "Sticker Planeta",
            description: "Sticker decorativo con diseño de planeta.",
            category: this.categories[0],
            variants: [
                {
                    id: "3",
                    productId: "2",
                    size: "SMALL",
                    price: 20,
                    available: true
                },
                {
                    id: "4",
                    productId: "2",
                    size: "LARGE",
                    price: 40,
                    available: false
                }
            ]
        },
        {
            id: "3",
            name: "Pin Gato",
            description: "Pin metálico de un gato.",
            category: this.categories[1],
            variants: [
                {
                    id: "5",
                    productId: "3",
                    size: "MEDIUM",
                    price: 80,
                    available: true
                }
            ]
        },
        {
            id: "4",
            name: "Pin Estrella",
            description: "Pin metálico con diseño de estrella.",
            category: this.categories[1],
            variants: [
                {
                    id: "6",
                    productId: "4",
                    size: "SMALL",
                    price: 60,
                    available: true
                },
                {
                    id: "7",
                    productId: "4",
                    size: "LARGE",
                    price: 100,
                    available: true
                }
            ]
        }
    ];

    findById(id: string): Product | null {
        return this.products.find(product => product.id === id) ?? null;
    }

    findVariantById(id: string): ProductVariant | null {
        for (const product of this.products) {
            const variant = product.variants.find(item => item.id === id);

            if (variant) {
                return variant;
            }
        }

        return null;
    }

    findMany(filters: ProductFilters): Product[] {
        let result = [...this.products];

        if (filters.categoryId) {
            result = result.filter(
                product => product.category.id === filters.categoryId
            );
        }

        if (filters.size) {
            result = result.filter(product =>
                product.variants.some(
                    variant => variant.size === filters.size
                )
            );
        }

        if (filters.maxPrice !== undefined) {
            result = result.filter(product =>
                product.variants.some(
                    variant => variant.price <= filters.maxPrice!
                )
            );
        }

        const page = Math.max(filters.page ?? 1, 1);
        const limit = Math.max(filters.limit ?? 10, 1);
        const start = (page - 1) * limit;

        return result.slice(start, start + limit);
    }
}