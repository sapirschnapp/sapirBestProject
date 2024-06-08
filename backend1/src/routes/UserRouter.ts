import { Router } from 'express';
import {
  registerUserHandler,
  loginUserHandler,
  getUsersHandler,
  getUserByIdHandler,
  updateUserHandler,
  deleteUserHandler,
} from '../controllers/UserController';
import authenticateToken from '../middleware/authenticateToken';

const router = Router();

router.post('/register', registerUserHandler);
router.post('/login', loginUserHandler);
router.get('/', authenticateToken, getUsersHandler);
router.get('/:id', authenticateToken, getUserByIdHandler);
router.put('/:id', authenticateToken, updateUserHandler);
router.delete('/:id', authenticateToken, deleteUserHandler);

export default router;
