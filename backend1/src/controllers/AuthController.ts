import { Request, Response } from 'express';
import { registerUser, loginUser } from '../services/AuthService';
import { StatusCodes } from 'http-status-codes';
import logger from '../middleware/logger';

export const registerHandler = async (req: Request, res: Response): Promise<void> => {
    try {
        const user = await registerUser(req.body);
        res.status(StatusCodes.CREATED).json(user);
    } catch (error) {
        logger.error(`Error in registerHandler: ${error}`);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('An error occurred during registration');
    }
};

export const loginHandler = async (req: Request, res: Response): Promise<void> => {
    try {
        const token = await loginUser(req.body.email, req.body.password);
        if (!token) {
            res.status(StatusCodes.UNAUTHORIZED).send('Invalid credentials');
            return;
        }
        res.status(StatusCodes.OK).json({ token });
    } catch (error) {
        logger.error(`Error in loginHandler: ${error}`);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).send('An error occurred during login');
    }
};
