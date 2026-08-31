import type { User } from "../../domain/entities/User.ts";
import type { UserRepository } from "../../domain/ports/UserRepository.ts";

export interface CreateUserData {
    name: string;
    email: string;
    password: string;
}

export class CreateUser {
    private readonly userRepository: UserRepository;

    constructor(userRepository: UserRepository) {
        this.userRepository = userRepository;
    }

    execute(data: CreateUserData): User {
        if (this.userRepository.findByEmail(data.email)) {
            throw new Error("Email already registered");
        }

        const user: User = {
            id: crypto.randomUUID(),
            name: data.name,
            email: data.email
        };

        return this.userRepository.create(user);
    }
}