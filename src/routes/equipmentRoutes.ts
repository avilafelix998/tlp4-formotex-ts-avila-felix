import { Router } from 'express';
import { body } from 'express-validator';
import { EquipmentController } from '../controllers/EquipmentController';
import { EquipmentService } from '../services/equipment.service';
import { EquipmentRepository } from '../repositories/equipment.repository';
import { UserRepository } from '../repositories/user.repository';
import { validateRequest } from '../middlewares/validation.middleware';
import { protect, restrictTo } from '../middlewares/auth.middleware';

const router = Router();
const equipmentRepository = new EquipmentRepository();
const userRepository = new UserRepository();
const equipmentService = new EquipmentService(equipmentRepository, userRepository);
const equipmentController = new EquipmentController(equipmentService);

// Todas las rutas de equipos requieren autenticación
router.use(protect);

const equipmentValidation = [
    body('serialNumber').notEmpty().withMessage('El número de serie es requerido'),
    body('type').notEmpty().withMessage('El tipo es requerido'),
    body('brand').notEmpty().withMessage('La marca es requerida'),
    body('model').notEmpty().withMessage('El modelo es requerido'),
    body('location').notEmpty().withMessage('La ubicación es requerida'),
    body('userId').isInt({ gt: 0 }).withMessage('Se requiere un ID de usuario válido'),
];

router.get('/', equipmentController.getAllEquipments.bind(equipmentController));
router.get('/:id', equipmentController.getEquipmentById.bind(equipmentController));

router.post(
  '/',
  // restrictTo('admin'),
  equipmentValidation,
  validateRequest,
  equipmentController.createEquipment.bind(equipmentController)
);

router.put(
  '/:id',
  // La validación es opcional para el PUT
  validateRequest,
  equipmentController.updateEquipment.bind(equipmentController)
);

router.delete('/:id', restrictTo('admin'), equipmentController.deleteEquipment.bind(equipmentController));

export default router;