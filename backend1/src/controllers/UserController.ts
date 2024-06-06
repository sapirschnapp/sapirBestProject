import { Request, Response } from 'express';
import { getUsers, getUserById, createUser, updateUser, deleteUser } from '../services/UserService';
import { StatusCodes } from 'http-status-codes';
import logger from '../middleware/logger';

async function getUsersHandler(req: Request, res: Response): Promise<void> {
  try {
    const users = await getUsers();
    res.status(StatusCodes.OK).json(users);
  } catch (error) {
    logger.error(`Error in getUsers: ${error}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('An error occurred while fetching users');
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
    logger.error(`Error in getUserById: ${error}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('An error occurred while fetching the user');
  }
}

async function createUserHandler(req: Request, res: Response): Promise<void> {
  try {
    const user = await createUser(req.body);
    res.status(StatusCodes.CREATED).json(user);
  } catch (error) {
    logger.error(`Error in createUser: ${error}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('An error occurred while creating the user');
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
    logger.error(`Error in updateUser: ${error}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('An error occurred while updating the user');
  }
}

async function deleteUserHandler(req: Request, res: Response): Promise<void> {
  try {
    await deleteUser(parseInt(req.params.id));
    res.status(StatusCodes.NO_CONTENT).send();
  } catch (error) {
    logger.error(`Error in deleteUser: ${error}`);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('An error occurred while deleting the user');
  }
}

export { getUsersHandler, getUserByIdHandler, createUserHandler, updateUserHandler, deleteUserHandler };

