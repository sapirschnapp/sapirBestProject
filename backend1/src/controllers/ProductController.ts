import { Request, Response } from 'express';
import { createProduct, getProducts, getProductById, updateProduct, deleteProduct } from '../services/ProductService';
import { StatusCodes } from 'http-status-codes';
import logger from '../middleware/logger';
import { getCategories  } from '../services/CategoryService';

async function getCategoriesHandler(req: Request, res: Response): Promise<void> {
  try {
    const categories = await getCategories();
    res.status(StatusCodes.OK).json(categories);
    logger.info('Categories retrieved successfully');
  } catch (error) {
    logger.error(`Error in getCategoriesHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error retrieving categories');
  }
}

async function createProductHandler(req: Request, res: Response): Promise<void> {
  try {
    const product = await createProduct(req.body);
    res.status(StatusCodes.CREATED).json(product);
    logger.info(`Product created with ID: ${product.id}`);
  } catch (error) {
    logger.error(`Error in createProductHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error creating product');
  }
}

async function getProductsHandler(req: Request, res: Response): Promise<void> {
  try {
    const products = await getProducts();
    res.status(StatusCodes.OK).json(products);
    logger.info('Fetched products list');
  } catch (error) {
    logger.error(`Error in getProductsHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error fetching products');
  }
}

async function getProductByIdHandler(req: Request, res: Response): Promise<void> {
  try {
    const product = await getProductById(parseInt(req.params.id));
    if (!product) {
      res.status(StatusCodes.NOT_FOUND).send('Product not found');
      logger.warn(`Product with ID: ${req.params.id} not found`);
      return;
    }
    res.status(StatusCodes.OK).json(product);
  } catch (error) {
    logger.error(`Error in getProductByIdHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error fetching product');
  }
}

async function updateProductHandler(req: Request, res: Response): Promise<void> {
  try {
    const product = await updateProduct(parseInt(req.params.id), req.body);
    if (!product) {
      res.status(StatusCodes.NOT_FOUND).send('Product not found');
      logger.warn(`Product with ID: ${req.params.id} not found for update`);
      return;
    }
    res.status(StatusCodes.OK).json(product);
  } catch (error) {
    logger.error(`Error in updateProductHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error updating product');
  }
}

async function deleteProductHandler(req: Request, res: Response): Promise<void> {
  try {
    await deleteProduct(parseInt(req.params.id));
    res.status(StatusCodes.NO_CONTENT).send();
    logger.info(`Product deleted with ID: ${req.params.id}`);
  } catch (error) {
    logger.error(`Error in deleteProductHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error deleting product');
  }
}

export { getCategoriesHandler, createProductHandler, getProductsHandler, getProductByIdHandler, updateProductHandler, deleteProductHandler };
