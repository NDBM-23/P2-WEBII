# P2-WEBII — GraphQL E-commerce API

GraphQL API for a small e-commerce application built with **TypeScript** and **Apollo Server**.

It manages users, products, categories, variants, and orders. The project uses **Hexagonal Architecture (Ports & Adapters)** and an in-memory repository, so no database is required.

## Requirements

* Node.js 20+
* npm

## Run

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd P2-WEBII
npm install
```

Start the server:

```bash
npm run server
```

Open:

```text
http://localhost:4000/graphql
```

## Check TypeScript

```bash
npx tsc --noEmit
```

## Architecture

```text
GraphQL → Resolvers → Use Cases → Ports → Adapters → In-Memory Storage
```

The storage implementation can be replaced later with MySQL, MongoDB, PostgreSQL, etc., without changing the application logic.

> Data is stored in memory and is reset when the server restarts.
