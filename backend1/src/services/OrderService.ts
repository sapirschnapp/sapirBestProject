import { AppDataSource } from "../data-source";
import { Order } from "../entity/Order";
import { OrderItem } from "../entity/OrderItem";
import { Repository } from "typeorm";
import logger from "../middleware/logger";

const orderRepository: Repository<Order> = AppDataSource.getRepository(Order);
const orderItemRepository: Repository<OrderItem> = AppDataSource.getRepository(OrderItem);

const createOrder = async (orderData: Partial<Order>, orderItemsData: Partial<OrderItem>[]): Promise<Order> => {
  try {
    const order = orderRepository.create(orderData);
    const savedOrder = await orderRepository.save(order);
    for (const itemData of orderItemsData) {
      const item = orderItemRepository.create({ ...itemData, order: savedOrder });
      await orderItemRepository.save(item);
    }
    logger.info(`Created order with ID: ${savedOrder.id}`);
    return savedOrder;
  } catch (error) {
    logger.error(`Error creating order: ${error.message}`);
    throw new Error("Error creating order");
  }
};

const getOrders = async (): Promise<Order[]> => {
  try {
    const orders = await orderRepository.find({ relations: ["items"] });
    logger.info(`Fetched ${orders.length} orders`);
    return orders;
  } catch (error) {
    logger.error(`Error fetching orders: ${error.message}`);
    throw new Error("Error fetching orders");
  }
};

const getOrderById = async (id: number): Promise<Order | null> => {
  try {
    const order = await orderRepository.findOne({ where: { id }, relations: ["items"] });
    if (order) {
      logger.info(`Fetched order with ID: ${id}`);
    } else {
      logger.warn(`Order with ID: ${id} not found`);
    }
    return order;
  } catch (error) {
    logger.error(`Error fetching order by ID: ${error.message}`);
    throw new Error("Error fetching order by ID");
  }
};

const updateOrder = async (id: number, orderData: Partial<Order>): Promise<Order | null> => {
  try {
    const order = await orderRepository.findOneBy({ id });
    if (!order) {
      logger.warn(`Order with ID: ${id} not found for update`);
      return null;
    }
    Object.assign(order, orderData);
    const updatedOrder = await orderRepository.save(order);
    logger.info(`Updated order with ID: ${id}`);
    return updatedOrder;
  } catch (error) {
    logger.error(`Error updating order: ${error.message}`);
    throw new Error("Error updating order");
  }
};

const deleteOrder = async (id: number): Promise<void> => {
  try {
    await orderRepository.delete(id);
    logger.info(`Deleted order with ID: ${id}`);
  } catch (error) {
    logger.error(`Error deleting order: ${error.message}`);
    throw new Error("Error deleting order");
  }
};

export { createOrder, getOrders, getOrderById, updateOrder, deleteOrder };
