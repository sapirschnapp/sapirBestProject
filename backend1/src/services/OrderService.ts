import { AppDataSource } from "../data-source";
import { Order } from "../entity/Order";
import { OrderItem } from "../entity/OrderItem";
import { DeepPartial, Repository } from "typeorm";
import logger from "../middleware/logger";
import { OrderItemDto } from "../entity/DTO/orderItem.dto";
import { OrderStatus } from "../enums/OrderStatus";
import { updateProductStock } from "../services/ProductService";

const orderRepository: Repository<Order> = AppDataSource.getRepository(Order);
const orderItemRepository: Repository<OrderItem> =
  AppDataSource.getRepository(OrderItem);

const createOrder = async (
  userId: number,
  totalPrice,
  orderItems: OrderItemDto[]
): Promise<Order> => {
  try {
    const calculatedTotalPrice = orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    if (totalPrice !== calculatedTotalPrice) {
      logger.error(
        `Price mismatch: Expected ${calculatedTotalPrice}, but got ${totalPrice}`
      );
      throw new Error("Price mismatch error");
    }

    const orderData: DeepPartial<Order> = {
      orderDate: new Date(),
      totalPrice: calculatedTotalPrice,
      status: OrderStatus.PENDING,
      user: { id: userId }
    };

    const order = orderRepository.create(orderData);
    const savedOrder = await orderRepository.save(order);

    const itemPromises = orderItems.map(async (itemData) => {
      await updateProductStock(itemData.productId, itemData.quantity);

      const item: DeepPartial<OrderItem> = {
        order: savedOrder,
        product: { id: itemData.productId },
        quantity: itemData.quantity,
        price: itemData.price,
      };
      const savedItem = orderItemRepository.create(item);
      return orderItemRepository.save(savedItem);
    });

    await Promise.all(itemPromises);

    logger.info(`Created order with ID: ${savedOrder.id}`);
    console.log(savedOrder)
    return savedOrder;
  } catch (error) {
    logger.error(`Error creating order: ${error.message}`);
    throw new Error("Error creating order");
  }
};


const getOrders = async (): Promise<Order[]> => {
  try {
    const orders = await orderRepository.find({ relations: ["orderItems"] });
    logger.info(`Fetched ${orders.length} orders`);
    return orders;
  } catch (error) {
    logger.error(`Error fetching orders: ${error.message}`);
    throw new Error("Error fetching orders");
  }
};

const getOrderById = async (id: number): Promise<Order | null> => {
  try {
    const order = await orderRepository.findOne({
      where: { id },
      relations: ["orderItems", 'orderItems.product'],
    });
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

const updateOrder = async (
  id: number,
  orderData: Partial<Order>
): Promise<Order | null> => {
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
    await orderItemRepository.delete({ order: { id } });
    await orderRepository.delete(id);

    logger.info(`Deleted order with ID: ${id}`);
  } catch (error) {
    logger.error(`Error deleting order: ${error.message}`);
    throw new Error("Error deleting order");
  }
};

const getOrdersByUserId = async (userId) => {
  try {
    const orders = await orderRepository.find({
      where: {
        user: {
          id: userId,
        },
      },
      relations: ['orderItems', 'orderItems.product'],
    });

    return orders;
  } catch (error) {
    logger.error(
      `Error fetching orders for user with ID ${userId}: ${error.message}`
    );
    throw new Error("Error fetching orders");
  }
};

export {
  getOrdersByUserId,
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
};
