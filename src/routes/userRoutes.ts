import { Router } from 'express';
import { body } from 'express-validator';
import { UserController } from '../controllers/UserController';
import { UserService } from '../services/user.service';
import { UserRepository } from '../repositories/user.repository';
import { validateRequest } from '../middlewares/validation.middleware';
import { protect, restrictTo } from '../middlewares/auth.middleware';

const router = Router();
const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);



const userUpdateValidation = [
    body('name').optional().notEmpty().withMessage('El nombre no puede estar vacío'),
    body('role').optional().isIn(['admin', 'user']).withMessage('Rol no válido'),
    body('password').optional().isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
];

router.get('/', userController.getUsers.bind(userController));
router.get('/:id', userController.getUserById.bind(userController));
router.put('/:id', userUpdateValidation, validateRequest, userController.updateUser.bind(userController));
router.delete('/:id', userController.deleteUser.bind(userController));

export default router;