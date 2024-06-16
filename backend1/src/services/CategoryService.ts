import { Repository } from "typeorm";
import { AppDataSource } from "../data-source";
import { Category } from "../entity/Category";
import logger from "../middleware/logger";

const categoryRepository: Repository<Category> = AppDataSource.getRepository(Category);

const getCategories = async (): Promise<Category[]> => {
    try {
        const categories = await categoryRepository.find();
        logger.info(`Returned ${categories.length} categories`);
        return categories;
    } catch (error) {
        logger.error(`Error in getCategories: ${error.message}`);
        throw new Error(`Error in getCategories: ${error.message}`);
    }
};

export { getCategories };
