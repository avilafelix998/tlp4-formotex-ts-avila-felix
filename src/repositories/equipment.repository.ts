import Equipment from '../models/Equipment';
import User from '../models/User';

export class EquipmentRepository {
  async findAll(): Promise<Equipment[]> {
    return Equipment.findAll({ include: [{ model: User, as: 'user', attributes: ['id', 'name', 'email'] }] });
  }

  async findById(id: number): Promise<Equipment | null> {
    return Equipment.findByPk(id, { include: [{ model: User, as: 'user', attributes: ['id', 'name', 'email'] }] });
  }

  async findByUserId(userId: number): Promise<Equipment[]> {
    return Equipment.findAll({
      where: { userId },
      include: [{ model: User, as: 'user', attributes: ['id', 'name', 'email'] }],
    });
  }
  
  async findBySerialNumber(serialNumber: string): Promise<Equipment | null> {
    return Equipment.findOne({ where: { serialNumber } });
  }

  async create(equipmentData: any): Promise<Equipment> {
    return Equipment.create(equipmentData);
  }

  async update(id: number, equipmentData: any): Promise<[number]> {
    return Equipment.update(equipmentData, { where: { id } });
  }

  async delete(id: number): Promise<number> {
    return Equipment.destroy({ where: { id } });
  }
}