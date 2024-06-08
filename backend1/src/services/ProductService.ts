import { AppDataSource } from "../data-source";
import { Product } from "../entity/Product";
import { Repository } from "typeorm";
import logger from "../middleware/logger";

const productRepository: Repository<Product> = AppDataSource.getRepository(Product);

const createProduct = async (productData: Partial<Product>): Promise<Product> => {
  try {
    const product = productRepository.create(productData);
    const savedProduct = await productRepository.save(product);
    logger.info(`Created product with ID: ${savedProduct.id}`);
    return savedProduct;
  } catch (error) {
    logger.error(`Error creating product: ${error.message}`);
    throw new Error("Error creating product");
  }
};

const getProducts = async (): Promise<Product[]> => {
  try {
    const products = await productRepository.find();
    logger.info(`Fetched ${products.length} products`);
    return products;
  } catch (error) {
    logger.error(`Error fetching products: ${error.message}`);
    throw new Error("Error fetching products");
  }
};

const getProductById = async (id: number): Promise<Product | null> => {
  try {
    const product = await productRepository.findOneBy({ id });
    if (product) {
      logger.info(`Fetched product with ID: ${id}`);
    } else {
      logger.warn(`Product with ID: ${id} not found`);
    }
    return product;
  } catch (error) {
    logger.error(`Error fetching product by ID: ${error.message}`);
    throw new Error("Error fetching product by ID");
  }
};

const updateProduct = async (id: number, productData: Partial<Product>): Promise<Product | null> => {
  try {
    const product = await productRepository.findOneBy({ id });
    if (!product) {
      logger.warn(`Product with ID: ${id} not found for update`);
      return null;
    }
    Object.assign(product, productData);
    const updatedProduct = await productRepository.save(product);
    logger.info(`Updated product with ID: ${id}`);
    return updatedProduct;
  } catch (error) {
    logger.error(`Error updating product: ${error.message}`);
    throw new Error("Error updating product");
  }
};

const deleteProduct = async (id: number): Promise<void> => {
  try {
    await productRepository.delete(id);
    logger.info(`Deleted product with ID: ${id}`);
  } catch (error) {
    logger.error(`Error deleting product: ${error.message}`);
    throw new Error("Error deleting product");
  }
};

export { createProduct, getProducts, getProductById, updateProduct, deleteProduct };
