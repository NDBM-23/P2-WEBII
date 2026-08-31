import type { UserRepository } from "../../domain/ports/UserRepository.ts";

export class DeleteUser {
    private readonly userRepository: UserRepository;

    constructor(userRepository: UserRepository) {
        this.userRepository = userRepository;
    }

    execute(userId: string): boolean {
        const deleted = this.userRepository.delete(userId);

        if (!deleted) {
            throw new Error("User not found");
        }

        return true;
    }
}