import { EquipmentRepository } from '../repositories/equipment.repository';
import { UserRepository } from '../repositories/user.repository';
import Equipment from '../models/Equipment';

export class EquipmentService {
  constructor(
    private equipmentRepository: EquipmentRepository,
    private userRepository: UserRepository
  ) {}

  async getAllEquipments(user: { id: number; role: string }): Promise<Equipment[]> {
    if (user.role === 'admin') {
      return this.equipmentRepository.findAll();
    }
    return this.equipmentRepository.findByUserId(user.id);
  }

  async getEquipmentById(id: number, user: { id: number; role: string }): Promise<Equipment | null> {
    const equipment = await this.equipmentRepository.findById(id);
    if (!equipment) {
      throw new Error('Equipo no encontrado');
    }
    if (user.role === 'user' && equipment.userId !== user.id) {
      throw new Error('Acceso denegado. No eres el responsable de este equipo.');
    }
    return equipment;
  }

  async createEquipment(equipmentData: any): Promise<Equipment> {
    const userExists = await this.userRepository.findById(equipmentData.userId);
    if (!userExists) {
      throw new Error('El usuario responsable asignado no existe');
    }

    const serialExists = await this.equipmentRepository.findBySerialNumber(equipmentData.serialNumber);
    if(serialExists) {
        throw new Error('El número de serie ya está registrado');
    }

    return this.equipmentRepository.create(equipmentData);
  }

  async updateEquipment(id: number, equipmentData: any, user: { id: number; role: string }): Promise<Equipment> {
    const equipment = await this.getEquipmentById(id, user); // Reutiliza la lógica de permisos
    if (!equipment) {
        throw new Error('Equipo no encontrado o sin permisos para modificarlo.');
    }
    await this.equipmentRepository.update(id, equipmentData);
    const updatedEquipment = await this.equipmentRepository.findById(id);
    if(!updatedEquipment) {
        throw new Error('No se pudo encontrar el equipo después de actualizar');
    }
    return updatedEquipment;
  }

  async deleteEquipment(id: number): Promise<void> {
    const result = await this.equipmentRepository.delete(id);
    if (result === 0) {
      throw new Error('Equipo no encontrado');
    }
  }
}