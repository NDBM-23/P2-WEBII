import type { User } from "../../../domain/entities/User.ts";
import type { UserRepository } from "../../../domain/ports/UserRepository.ts";

export class InMemoryUserRepository implements UserRepository {
    private readonly users: User[] = [
        {
            id: "1",
            name: "Nestor",
            email: "nestor@example.com"
        }
    ];

    findById(id: string): User | null {
        return this.users.find(user => user.id === id) ?? null;
    }

    findByEmail(email: string): User | null {
        return this.users.find(user => user.email === email) ?? null;
    }

    create(user: User): User {
        this.users.push(user);
        return user;
    }

    update(id: string, data: Partial<User>): User | null {
        const user = this.findById(id);

        if (!user) {
            return null;
        }

        Object.assign(user, data);

        return user;
    }

    delete(id: string): boolean {
        const index = this.users.findIndex(user => user.id === id);

        if (index === -1) {
            return false;
        }

        this.users.splice(index, 1);

        return true;
    }
}