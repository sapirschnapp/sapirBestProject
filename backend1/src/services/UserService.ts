import { AppDataSource } from '../data-source';
import { User } from '../entity/User';
import { Repository } from 'typeorm';

const userRepository: Repository<User> = AppDataSource.getRepository(User);

const getUsers = async (): Promise<User[]> => {
    try {
        return await userRepository.find();
    } catch (error) {
        throw new Error(`Error in getUsers: ${error}`);
    }
}

const getUserById = async (id: number): Promise<User | null> => {
    try {
        return await userRepository.findOneBy({ id });
    } catch (error) {
        throw new Error(`Error in getUserById: ${error}`);
    }
}

const createUser = async (user: User): Promise<User> => {
    try {
        return await userRepository.save(user);
    } catch (error) {
        throw new Error(`Error in createUser: ${error}`);
    }
}

const updateUser = async (id: number, user: Partial<User>): Promise<User | null> => {
    try {
        const existingUser = await userRepository.findOneBy({ id });
        if (!existingUser) return null;
        Object.assign(existingUser, user);
        return await userRepository.save(existingUser);
    } catch (error) {
        throw new Error(`Error in updateUser: ${error}`);
    }
}

const deleteUser = async (id: number): Promise<void> => {
    try {
        await userRepository.delete(id);
    } catch (error) {
        throw new Error(`Error in deleteUser: ${error}`);
    }
}

export { getUsers, getUserById, createUser, updateUser, deleteUser };
