import type { Product } from "../../domain/entities/Product.ts";
import type {
    ProductFilters,
    ProductRepository
} from "../../domain/ports/ProductRepository.ts";

export class GetProducts {
    private readonly productRepository: ProductRepository;

    constructor(productRepository: ProductRepository) {
        this.productRepository = productRepository;
    }

    execute(filters: ProductFilters): Product[] {
        return this.productRepository.findMany(filters);
    }
}