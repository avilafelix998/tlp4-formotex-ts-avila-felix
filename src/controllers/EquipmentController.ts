import { Request, Response, NextFunction } from 'express';
import { EquipmentService } from '../services/equipment.service';

export class EquipmentController {
  constructor(private equipmentService: EquipmentService) {}

  async getAllEquipments(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const equipments = await this.equipmentService.getAllEquipments(req.user!);
      res.status(200).json({ success: true, data: equipments });
    } catch (error) {
      next(error);
    }
  }

  async getEquipmentById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const equipment = await this.equipmentService.getEquipmentById(Number(id), req.user!);
      res.status(200).json({ success: true, data: equipment });
    } catch (error) {
      next(error);
    }
  }

  async createEquipment(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const newEquipment = await this.equipmentService.createEquipment(req.body);
      res.status(201).json({ success: true, message: 'Equipo creado', data: newEquipment });
    } catch (error) {
      next(error);
    }
  }

  async updateEquipment(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const updatedEquipment = await this.equipmentService.updateEquipment(Number(id), req.body, req.user!);
      res.status(200).json({ success: true, message: 'Equipo actualizado', data: updatedEquipment });
    } catch (error) {
      next(error);
    }
  }

  async deleteEquipment(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      await this.equipmentService.deleteEquipment(Number(id));
      res.status(200).json({ success: true, message: 'Equipo eliminado' });
    } catch (error) {
      next(error);
    }
  }
}