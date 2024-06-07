import { Router } from 'express';
import {
  registerUserHandler,
  loginUserHandler,
  getUsersHandler,
  getUserByIdHandler,
  updateUserHandler,
  deleteUserHandler,
} from '../controllers/UserController';

const router = Router();

router.post('/register', registerUserHandler);
router.post('/login', loginUserHandler);
router.get('/', getUsersHandler);
router.get('/:id', getUserByIdHandler);
router.put('/:id', updateUserHandler);
router.delete('/:id', deleteUserHandler);

export default router;
