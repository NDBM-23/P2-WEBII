import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

import { typeDefs } from "./src/graphql/schema/index.ts";
import { createResolvers } from "./src/graphql/resolvers/index.ts";

import { InMemoryProductRepository } from "./src/infrastructure/adapters/in-memory/InMemoryProductRepository.ts";
import { InMemoryUserRepository } from "./src/infrastructure/adapters/in-memory/InMemoryUserRepository.ts";
import { InMemoryOrderRepository } from "./src/infrastructure/adapters/in-memory/InMemoryOrderRepository.ts";

const productRepository = new InMemoryProductRepository();
const userRepository = new InMemoryUserRepository();
const orderRepository = new InMemoryOrderRepository();

const resolvers = createResolvers({
    productRepository,
    userRepository,
    orderRepository
});

const server = new ApolloServer({
    typeDefs,
    resolvers
});

const { url } = await startStandaloneServer(server, {
    listen: {
        port: 4000
    }
});

console.log(`🚀 Servidor GraphQL listo en ${url}`);