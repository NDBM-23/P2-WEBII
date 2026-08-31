import type { User } from "../../domain/entities/User.ts";
import type { UserRepository } from "../../domain/ports/UserRepository.ts";

export interface UpdateUserData {
    userId: string;
    name?: string;
    email?: string;
    password?: string;
}

export class UpdateUser {
    private readonly userRepository: UserRepository;

    constructor(userRepository: UserRepository) {
        this.userRepository = userRepository;
    }

    execute(data: UpdateUserData): User {
        const user = this.userRepository.update(data.userId, {
            name: data.name,
            email: data.email
        });

        if (!user) {
            throw new Error("User not found");
        }

        return user;
    }
}