import { Router } from 'express';
import { UserController } from '../../WebAPI/controllers/UserController';
import { UserService } from '../../Services/users/UserService';
import { UserRepository } from '../../Database/repositories/users/UserRepository';

const router = Router();

const userRepo = new UserRepository();
const userService = new UserService(userRepo);
const userController = new UserController(userService);

// Admin-protected route
router.get('/', userController.getAllUsers.bind(userController));

export default router;