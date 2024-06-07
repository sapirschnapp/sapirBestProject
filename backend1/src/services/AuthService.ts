import { AppDataSource } from '../data-source';
import { User } from '../entity/User';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';

const userRepository: Repository<User> = AppDataSource.getRepository(User);

const registerUser = async (userData: Partial<User>): Promise<User> => {
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const user = userRepository.create({ ...userData, password: hashedPassword });
    return await userRepository.save(user);
};

const loginUser = async (email: string, password: string): Promise<string | null> => {
    const user = await userRepository.findOne({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return null;
    }
    const token = jwt.sign({ userId: user.id }, 'Hatal_Branch_300_Is_The_Best', { expiresIn: '1h' });
    return token;
};

export { registerUser, loginUser };
