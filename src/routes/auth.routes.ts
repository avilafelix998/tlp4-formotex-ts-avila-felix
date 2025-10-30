import { Router } from 'express';
import { body } from 'express-validator';
import { AuthController } from '../controllers/AuthController';
import { AuthService } from '../services/auth.service';
import { UserRepository } from '../repositories/user.repository';
import { validateRequest } from '../middlewares/validation.middleware';
import { protect, restrictTo } from '../middlewares/auth.middleware';

const router = Router();
const userRepository = new UserRepository();
const authService = new AuthService(userRepository);
const authController = new AuthController(authService);

const registerValidation = [
  body('name').notEmpty().withMessage('El nombre es requerido'),
  body('email').isEmail().withMessage('Debe ser un email válido'),
  body('password').isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
  body('role').optional().isIn(['admin', 'user']).withMessage('Rol no válido'),
];

const loginValidation = [
  body('email').isEmail().withMessage('Debe ser un email válido'),
  body('password').notEmpty().withMessage('La contraseña es requerida'),
];

router.post(
  '/register',
  registerValidation,
  validateRequest,
  authController.register.bind(authController)
);
router.post('/login', loginValidation, validateRequest, authController.login.bind(authController));

export default router;