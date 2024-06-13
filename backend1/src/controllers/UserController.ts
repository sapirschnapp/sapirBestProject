import { Request, Response } from 'express';
import { getOrdersByUserId, registerUser, loginUser, getUsers, getUserById, updateUser, deleteUser,} from '../services/UserService';
import { StatusCodes } from 'http-status-codes';
import logger from '../middleware/logger';
import { createCreditCard, getCreditCards, deleteCreditCard, updateCreditCard  } from '../services/CreditCardService';
import { createAddress, getAddresses, deleteAddress, updateAddress  } from '../services/AddressService';
import { getUserWishlist, addUserWishlist , removeProductFromWishlist,} from '../services/WishListService';

async function updateCreditCardHandler(req: Request, res: Response): Promise<void> {
  try {
    const cardId = parseInt(req.params.cardId);
    const creditCard = await updateCreditCard(cardId, req.body);
    res.status(StatusCodes.OK).json(creditCard);
    logger.info(`Credit card updated with ID: ${cardId}`);
  } catch (error) {
    logger.error(`Error in updateCreditCardHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error updating credit card');
  }
}

async function deleteAddressHandler(req: Request, res: Response): Promise<void> {
  try {
    const addressId = parseInt(req.params.addressId);
    await deleteAddress(addressId);
    res.status(StatusCodes.NO_CONTENT).send();
    logger.info(`Address deleted with ID: ${addressId}`);
  } catch (error) {
    logger.error(`Error in deleteAddressHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error deleting address');
  }
}

async function getAddressesHandler(req: Request, res: Response): Promise<void> {
  try {
    const userId = parseInt(req.params.userId);
    const addresses = await getAddresses(userId);
    res.status(StatusCodes.OK).json(addresses);
    logger.info(`Fetched addresses for user ID: ${userId}`);
  } catch (error) {
    logger.error(`Error in getAddressesHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error fetching addresses');
  }
}

async function createAddressHandler(req: Request, res: Response): Promise<void> {
  try {
    const userId = parseInt(req.params.userId);
    const address = await createAddress(userId, req.body);
    res.status(StatusCodes.CREATED).json(address);
    logger.info(`Address created with ID: ${address.id} for user ID: ${userId}`);
  } catch (error) {
    logger.error(`Error in createAddressHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error creating address');
  }
}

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

async function createCreditCardHandler(req: Request, res: Response): Promise<void> {
  try {
    const userId = parseInt(req.params.userId);
    const creditCard = await createCreditCard(userId, req.body);
    res.status(StatusCodes.CREATED).json(creditCard);
    logger.info(`Credit card created with ID: ${creditCard.id} for user ID: ${userId}`);
  } catch (error) {
    logger.error(`Error in createCreditCardHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error creating credit card');
  }
}

async function getCreditCardsHandler(req: Request, res: Response): Promise<void> {
  try {
    const userId = parseInt(req.params.userId);
    const creditCards = await getCreditCards(userId);
    res.status(StatusCodes.OK).json(creditCards);
    logger.info(`Fetched credit cards for user ID: ${userId}`);
  } catch (error) {
    logger.error(`Error in getCreditCardsHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error fetching credit cards');
  }
}

async function deleteCreditCardHandler(req: Request, res: Response): Promise<void> {
  try {
    const cardId = parseInt(req.params.cardId);
    await deleteCreditCard(cardId);
    res.status(StatusCodes.NO_CONTENT).send();
    logger.info(`Credit card deleted with ID: ${cardId}`);
  } catch (error) {
    logger.error(`Error in deleteCreditCard: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error deleting credit card');
  }
}

async function removeProductFromWishlistHandler(req: Request, res: Response): Promise<void> {
  try {
    const userId = parseInt(req.params.userId);
    const productId = parseInt(req.params.productId);

    await removeProductFromWishlist(userId, productId);
    res.status(StatusCodes.NO_CONTENT).send();
    logger.info(`Product with ID: ${productId} removed from wishlist for user ID: ${userId}`);
  } catch (error) {
    logger.error(`Error in removeProductFromWishlistHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error removing product from wishlist');
  }
}

const addUserWishlistHandler = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = parseInt(req.params.id);
    const { productId } = req.body;
    await addUserWishlist(userId,  productId);
    res.status(StatusCodes.CREATED).send(`Product added to wishlist`);
  } catch (error) {
    logger.error(`Error in addUserWishlistHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error adding product to user Wishlist');
  }
};

const getUserWishlistHandler = async (req: Request, res: Response): Promise<void> => {
  try {
    const wishlist = await getUserWishlist(parseInt(req.params.id));
    res.status(StatusCodes.OK).json(wishlist);
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error getting user Wishlist');;
  }
};

async function registerUserHandler(req: Request, res: Response): Promise<void> {
  try {
    const user = await registerUser(req.body);
    res.status(StatusCodes.CREATED).json(user);
  } catch (error) {
    logger.error(`Error in registerUserHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error registering user');
  }
}

async function loginUserHandler(req: Request, res: Response): Promise<void> {
  try {
    const { token, user } = await loginUser(req.body.email, req.body.password);
    if (!token) {
      res.status(StatusCodes.UNAUTHORIZED).send('Invalid credentials');
      return;
    }
    res.status(StatusCodes.OK).json({ token, user });
  } catch (error) {
    logger.error(`Error in loginUserHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error logging in');
  }
}

async function getUsersHandler(req: Request, res: Response): Promise<void> {
  try {
    const users = await getUsers();
    res.status(StatusCodes.OK).json(users);
  } catch (error) {
    logger.error(`Error in getUsersHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error fetching users');
  }
}

async function getUserByIdHandler(req: Request, res: Response): Promise<void> {
  try {
    const user = await getUserById(parseInt(req.params.id));
    if (!user) {
      res.status(StatusCodes.NOT_FOUND).send('User not found');
      return;
    }
    res.status(StatusCodes.OK).json(user);
  } catch (error) {
    logger.error(`Error in getUserByIdHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error fetching user');
  }
}

async function updateUserHandler(req: Request, res: Response): Promise<void> {
  try {
    const user = await updateUser(parseInt(req.params.id), req.body);
    if (!user) {
      res.status(StatusCodes.NOT_FOUND).send('User not found');
      return;
    }
    res.status(StatusCodes.OK).json(user);
  } catch (error) {
    logger.error(`Error in updateUserHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error updating user');
  }
}

async function deleteUserHandler(req: Request, res: Response): Promise<void> {
  try {
    await deleteUser(parseInt(req.params.id));
    res.status(StatusCodes.NO_CONTENT).send();
  } catch (error) {
    logger.error(`Error in deleteUserHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error deleting user');
  }
}

async function updateAddressHandler(req: Request, res: Response): Promise<void> {
  try {
    const addressId = parseInt(req.params.addressId);
    const address = await updateAddress(addressId, req.body);
    res.status(StatusCodes.OK).json(address);
    logger.info(`Address updated with ID: ${addressId}`);
  } catch (error) {
    logger.error(`Error in updateAddressHandler: ${error.message}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('Error updating address');
  }
}

export {updateAddressHandler, updateCreditCardHandler, createAddressHandler, getAddressesHandler, deleteAddressHandler, getOrdersByUserIdHandler, removeProductFromWishlistHandler, deleteCreditCardHandler, getCreditCardsHandler, createCreditCardHandler, registerUserHandler, loginUserHandler, getUsersHandler, getUserByIdHandler, updateUserHandler, deleteUserHandler, getUserWishlistHandler, addUserWishlistHandler };
