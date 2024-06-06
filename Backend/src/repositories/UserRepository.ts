import { AppDataSource } from '../typeorm.config.ts';
import { User } from '../entities/User.ts';

export const UserRepository = AppDataSource.getRepository(User);