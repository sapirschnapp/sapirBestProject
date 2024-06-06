import { AppDataSource } from '../data-source';
import { User } from '../entity/User';
import { Repository } from 'typeorm';

export class UserService {
    private userRepository: Repository<User>;

    constructor() {
        this.userRepository = AppDataSource.getRepository(User);
    }

    public async getUsers(): Promise<User[]> {
        return await this.userRepository.find();
    }

    public async getUserById(id: number): Promise<User | null> {
        return await this.userRepository.findOneBy({ id });
    }

    public async createUser(user: User): Promise<User> {
        return await this.userRepository.save(user);
    }

    public async updateUser(id: number, user: Partial<User>): Promise<User | null> {
        const existingUser = await this.userRepository.findOneBy({ id });
        if (!existingUser) return null;
        Object.assign(existingUser, user);
        return await this.userRepository.save(existingUser);
    }

    public async deleteUser(id: number): Promise<void> {
        await this.userRepository.delete(id);
    }
}
