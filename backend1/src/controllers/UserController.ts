import { Request, Response } from 'express';
import { registerUser, loginUser, getUsers, getUserById, updateUser, deleteUser, getUserWishlist, addUserWishlist  } from '../services/UserService';
import { StatusCodes } from 'http-status-codes';
import logger from '../middleware/logger';

const addUserWishlistHandler = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = parseInt(req.params.id);
    const { productId } = req.body;
    await addUserWishlist(userId,  productId);
    res.status(StatusCodes.OK).send("Product added to wishlist successfully" );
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
    const token = await loginUser(req.body.email, req.body.password);
    if (!token) {
      res.status(StatusCodes.UNAUTHORIZED).send('Invalid credentials');
      return;
    }
    res.status(StatusCodes.OK).json({ token });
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

export { registerUserHandler, loginUserHandler, getUsersHandler, getUserByIdHandler, updateUserHandler, deleteUserHandler, getUserWishlistHandler, addUserWishlistHandler };
