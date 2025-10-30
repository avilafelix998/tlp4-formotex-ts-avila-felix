import { User } from "../models";

export class UserRepository {
  async findAll(): Promise<User[]> {
    return User.findAll({ attributes: { exclude: ['password'] } });
  }

  async findById(id: number): Promise<User | null> {
    return User.findByPk(id, { attributes: { exclude: ['password'] } });
  }

  async findByEmail(email: string): Promise<User | null> {
    return User.findOne({ where: { email } });
  }

  async create(userData: any): Promise<User> {
    return User.create(userData);
  }

  async update(id: number, userData: any): Promise<[number]> {
    const { email, ...updateData } = userData;
    return User.update(updateData, { where: { id } });
  }

  async delete(id: number): Promise<number> {
    return User.destroy({ where: { id } });
  }
}