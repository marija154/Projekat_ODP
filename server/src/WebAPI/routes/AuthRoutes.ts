import { Router } from 'express';
import { AuthController } from '../../WebAPI/controllers/AuthController';
import { AuthService } from '../../Services/auth/AuthService';
import { UserRepository } from '../../Database/repositories/users/UserRepository';

const router = Router();

const userRepo = new UserRepository();
const authService = new AuthService(userRepo);
const authController = new AuthController(authService);

// Definišemo rute relativno — app.ts već koristi '/api/v1/auth'
router.post('/prijava', authController.prijava.bind(authController));
router.post('/registracija', authController.registracija.bind(authController));

export default router;
