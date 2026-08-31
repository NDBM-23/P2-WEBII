import type { User } from "../entities/User.ts";

export interface UserRepository {
    findById(id: string): User | null;
    findByEmail(email: string): User | null;

    create(user: User): User;
    update(id: string, data: Partial<User>): User | null;
    delete(id: string): boolean;
}