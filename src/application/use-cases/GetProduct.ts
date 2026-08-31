import type { Product } from "../../domain/entities/Product.ts";
import type { ProductRepository } from "../../domain/ports/ProductRepository.ts";

export class GetProduct {
    private readonly productRepository: ProductRepository;

    constructor(productRepository: ProductRepository) {
        this.productRepository = productRepository;
    }

    execute(id: string): Product | null {
        return this.productRepository.findById(id);
    }
}