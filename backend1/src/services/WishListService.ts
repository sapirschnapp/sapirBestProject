import { AppDataSource } from "../data-source";
import { User } from "../entity/User";
import { Repository } from "typeorm";
import logger from "../middleware/logger";
import { Product } from "../entity/Product";
import { getProductById } from "./ProductService";
import { getUserById } from "./UserService";

const userRepository: Repository<User> = AppDataSource.getRepository(User);

const removeProductFromWishlist = async (
  userId: number,
  productId: number
): Promise<void> => {
  try {
    const user = await userRepository.findOne({
      where: { id: userId },
      relations: ["wishlistProducts"],
    });

    if (!user) {
      logger.error(`User with ID ${userId} not found`);
      throw new Error(`User with ID ${userId} not found`);
    }

    const productIndex = user.wishlistProducts.findIndex(
      (product) => product.id === productId
    );

    if (productIndex === -1) {
      logger.warn(
        `Product with ID: ${productId} not found in wishlist for user ID: ${userId}`
      );
      throw new Error(`Product with ID: ${productId} not found in wishlist`);
    }

    user.wishlistProducts.splice(productIndex, 1);
    await userRepository.save(user);
    logger.info(
      `Product with ID: ${productId} removed from wishlist for user ID: ${userId}`
    );
  } catch (error) {
    logger.error(`Error in removeProductFromWishlist: ${error.message}`);
    throw new Error(
      `Could not remove product from wishlist for user ID ${userId}: ${error.message}`
    );
  }
};

const addUserWishlist = async (
  userId: number,
  productId: number
): Promise<void> => {
  try {
    const user = await userRepository.findOne({
      where: { id: userId },
      relations: ["wishlistProducts"],
    });
    
    if (!user) {
      logger.error(`User with ID ${userId} not found`);
      throw new Error(`User with ID ${userId} not found`);
    }

    const product = await getProductById(productId);

    if (!product) {
      logger.error(`Product with ID ${productId} not found`);
      throw new Error(`Product with ID ${productId} not found`);
    }

    if (!user.wishlistProducts) {
      user.wishlistProducts = [];
    }

    if (user.wishlistProducts.some((p) => p.id === productId)) {
      logger.warn(
        `Product with ID: ${productId} is already in the wishlist for user with ID: ${userId}`
      );
      throw new Error(
        `Product with ID: ${productId} is already in the wishlist`
      );
    }

    user.wishlistProducts.push(product);
    await userRepository.save(user);
    logger.info(
      `Product with ID ${productId} added to wishlist for user with ID: ${userId}`
    );
  } catch (error) {
    logger.error(`Error in addUserWishlist: ${error.message}`);
    throw new Error(
      `Could not add product to wishlist for user with ID ${userId}: ${error.message}`
    );
  }
};

const getUserWishlist = async (userId: number): Promise<Product[]> => {
  try {
    const user = await userRepository.findOne({
      where: { id: userId },
      relations: ["wishlistProducts"],
    });
    logger.info(`retrieve wishlist for user with ID ${userId}`);
    return user.wishlistProducts;
  } catch (error) {
    logger.error(`Error in getUserWishlist: ${error.message}`);
    throw new Error(`Could not retrieve wishlist for user with ID ${userId}:`);
  }
};

export { getUserWishlist, addUserWishlist, removeProductFromWishlist };
