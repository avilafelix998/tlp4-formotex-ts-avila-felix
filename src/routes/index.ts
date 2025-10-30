import { Router } from 'express';
import authRouter from './auth.routes';
import userRouter from './userRoutes';
import equipmentRouter from './equipmentRoutes';
const router = Router();
router.use('/auth', authRouter);
router.use('/users', userRouter);
router.use('/equipments', equipmentRouter);
export default router;