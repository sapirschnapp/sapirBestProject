import { AppDataSource } from "../data-source";
import { User } from "../entity/User";
import { Repository } from "typeorm";
import * as bcrypt from "bcryptjs";
import * as jwt from "jsonwebtoken";
import logger from "../middleware/logger";

const userRepository: Repository<User> = AppDataSource.getRepository(User);


const registerUser = async (userData: Partial<User>): Promise<User> => {
  try {
    const hashedPassword = await bcrypt.hash(userData.password as string, 10);
    const user = userRepository.create({
      ...userData,
      wishlistProducts: [],
      password: hashedPassword,
    });
    const savedUser = await userRepository.save(user);
    logger.info(`Created new user with ID: ${user.id}`);
    return savedUser;
  } catch (error) {
    logger.error(`Error in registerUser: ${error.message}`);
    throw new Error("Error registering user");
  }
};

const loginUser = async (
  email: string,
  password: string
): Promise<{ token: string; user: User } | null> => {
  try {
    const user = await userRepository.findOne({ where: { email } });
    if (!user) {
      logger.warn(`Login attempt failed: email ${email} not found`);
      return null;
    }
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      logger.warn(
        `Login attempt failed: incorrect password for email ${email}`
      );
      return null;
    }
    const token = jwt.sign(
      { userId: user.id },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "24h" }
    );
    logger.info(`User logged in with email: ${email}`);
    return { token, user };
  } catch (error) {
    logger.error(`Error in loginUser: ${error.message}`);
    throw new Error("Error logging in user");
  }
};


const getUsers = async (): Promise<User[]> => {
  try {
    const users = await userRepository.find();
    logger.info(`Returned all ${users.length} users`);
    return users;
  } catch (error) {
    logger.error(`Error in getUsers: ${error.message}`);
    throw new Error(`Error in getUsers: ${error.message}`);
  }
};

const getUserById = async (id: number): Promise<User | null> => {
  try {
    const user = await userRepository.findOneBy({ id });
    if (!user) {
      logger.warn(`User with ID: ${id} not found`);
      return null;
    }

    logger.info(`Returned user with ID: ${id}`);
    return user;
  } catch (error) {
    logger.error(`Error in getUserById: ${error.message}`);
    throw new Error(`Error in getUserById: ${error.message}`);
  }
};

const updateUser = async (
  id: number,
  user: Partial<User>
): Promise<User | null> => {
  try {
    const existingUser = await userRepository.findOneBy({ id });
    if (!existingUser) {
      logger.warn(`User with ID: ${id} not found for update`);
      return null;
    }
    Object.assign(existingUser, user);
    const updatedUser = await userRepository.save(existingUser);
    logger.info(`Updated user with ID: ${id}`);
    return updatedUser;
  } catch (error) {
    logger.error(`Error in updateUser: ${error.message}`);
    throw new Error(`Error in updateUser: ${error.message}`);
  }
};

const deleteUser = async (id: number): Promise<void> => {
  try {
    await userRepository.delete(id);
    logger.info(`Deleted user with ID: ${id}`);
  } catch (error) {
    logger.error(`Error in deleteUser: ${error.message}`);
    throw new Error(`Error in deleteUser: ${error.message}`);
  }
};

const getOrdersByUserId = async (userId) => {
  try {
    const orders = await userRepository.find({
      where: { id: userId },
      relations: ["orders"]
    });

    return orders;
  } catch (error) {
    logger.error(`Error fetching orders for user with ID ${userId}: ${error.message}`);
    throw new Error('Error fetching orders');
  }
};


export {
  registerUser,
  loginUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  getOrdersByUserId,
};
