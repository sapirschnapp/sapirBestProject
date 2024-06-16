import { Request, Response, NextFunction } from 'express';
import { StatusCodes } from 'http-status-codes';
import * as jwt from 'jsonwebtoken';
import logger from '../middleware/logger'; 

function authenticateToken(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    logger.warn('Unauthorized access attempt: No token provided');
    return res.sendStatus(StatusCodes.UNAUTHORIZED);
  }

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) {
      logger.error(`Token verification failed: ${err.message}`);
      return res.sendStatus(StatusCodes.FORBIDDEN);
    }

    logger.info(`Token verified successfully for userId: ${user.id}`);
    req.user = user; 
    next();
  });
}

export default authenticateToken;
