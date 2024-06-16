import { Request, Response } from 'express';
import { getOrdersByUserId, createOrder, getOrders, getOrderById, updateOrder, deleteOrder } from '../services/OrderService';
import { StatusCodes } from 'http-status-codes';
import logger from '../middleware/logger';

async function getOrdersByUserIdHandler(req, res) {
  const userId = parseInt(req.params.userId);
  try {
    const orders = await getOrdersByUserId(userId);
      res.status(StatusCodes.OK).json(orders);
  } catch (error) {
    logger.error(`Error fetching orders for user with ID ${userId}: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: 'Internal server error', error: error.message });
  }
}

async function createOrderHandler(req: Request, res: Response): Promise<void> {
    try {
      const { userId, totalPrice, orderItems } = req.body;
      
      if (!userId || !totalPrice || !orderItems) {
        res.status(StatusCodes.BAD_REQUEST).send('Missing required fields');
        return;
      }
  
      const order = await createOrder(userId, totalPrice, orderItems);
  
      res.status(StatusCodes.CREATED).json(order);
      logger.info(`Order created with ID: ${order.id}`);
    } catch (error) {
      logger.error(`Error in createOrderHandler: ${error.message}`);
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error creating order');
    }
  }

async function getOrdersHandler(req: Request, res: Response): Promise<void> {
  try {
    const orders = await getOrders();
    res.status(StatusCodes.OK).json(orders);
    logger.info('Fetched orders list');
  } catch (error) {
    logger.error(`Error in getOrdersHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error fetching orders');
  }
}

async function getOrderByIdHandler(req: Request, res: Response): Promise<void> {
  try {
    const order = await getOrderById(parseInt(req.params.id));
    if (!order) {
      res.status(StatusCodes.NOT_FOUND).send('Order not found');
      logger.warn(`Order with ID: ${req.params.id} not found`);
      return;
    }
    res.status(StatusCodes.OK).json(order);
  } catch (error) {
    logger.error(`Error in getOrderByIdHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error fetching order');
  }
}

async function updateOrderHandler(req: Request, res: Response): Promise<void> {
  try {
    const order = await updateOrder(parseInt(req.params.id), req.body);
    if (!order) {
      res.status(StatusCodes.NOT_FOUND).send('Order not found');
      logger.warn(`Order with ID: ${req.params.id} not found for update`);
      return;
    }
    res.status(StatusCodes.OK).json(order);
  } catch (error) {
    logger.error(`Error in updateOrderHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error updating order');
  }
}

async function deleteOrderHandler(req: Request, res: Response): Promise<void> {
  try {
    await deleteOrder(parseInt(req.params.id));
    res.status(StatusCodes.NO_CONTENT).send();
    logger.info(`Order deleted with ID: ${req.params.id}`);
  } catch (error) {
    logger.error(`Error in deleteOrderHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error deleting order');
  }
}

export { getOrdersByUserIdHandler, createOrderHandler, getOrdersHandler, getOrderByIdHandler, updateOrderHandler, deleteOrderHandler };
