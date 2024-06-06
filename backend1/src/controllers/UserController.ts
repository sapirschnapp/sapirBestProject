import { Request, Response } from 'express';
import { UserService } from '../services/UserService';
import { StatusCodes } from 'http-status-codes';
import logger from '../middleware/logger';

class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  public async getUsers(req: Request, res: Response): Promise<void> {
    try {
      const users = await this.userService.getUsers();
      res.status(StatusCodes.OK).json(users);
    } catch (error: unknown) {
      this.handleError(res, error);
    }
  }

  public async getUserById(req: Request, res: Response): Promise<void> {
    try {
      const user = await this.userService.getUserById(parseInt(req.params.id));
      if (!user) {
        res.status(StatusCodes.NOT_FOUND).send("User not found");
        return;
      }
      res.status(StatusCodes.OK).json(user);
    } catch (error: unknown) {
      this.handleError(res, error);
    }
  }

  public async createUser(req: Request, res: Response): Promise<void> {
    try {
      const user = await this.userService.createUser(req.body);
      res.status(StatusCodes.CREATED).json(user);
    } catch (error: unknown) {
      this.handleError(res, error);
    }
  }

  public async updateUser(req: Request, res: Response): Promise<void> {
    try {
      const user = await this.userService.updateUser(parseInt(req.params.id), req.body);
      if (!user) {
        res.status(StatusCodes.NOT_FOUND).send("User not found");
        return;
      }
      res.status(StatusCodes.OK).json(user);
    } catch (error: unknown) {
      this.handleError(res, error);
    }
  }

  public async deleteUser(req: Request, res: Response): Promise<void> {
    try {
      await this.userService.deleteUser(parseInt(req.params.id));
      res.status(StatusCodes.NO_CONTENT).send();
    } catch (error: unknown) {
      this.handleError(res, error);
    }
  }

  private handleError(res: Response, error: unknown) {
    if (error instanceof Error) {
      logger.error(error.message);
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).send(error.message);
    } else {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).send("An unknown error occurred");
    }
  }
}

export default new UserController();
