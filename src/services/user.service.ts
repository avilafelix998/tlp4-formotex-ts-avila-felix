import { UserRepository } from '../repositories/user.repository';
import User from '../models/User';

export class UserService {
  constructor(private userRepository: UserRepository) {}

  async getAllUsers(): Promise<User[]> {
    return this.userRepository.findAll();
  }

  async getUserById(id: number): Promise<User | null> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error('Usuario no encontrado');
    }
    return user;
  }

  async updateUser(id: number, userData: any): Promise<User> {
    await this.userRepository.update(id, userData);
    const updatedUser = await this.getUserById(id);
    if (!updatedUser) {
        throw new Error('No se pudo encontrar el usuario después de actualizar');
    }
    return updatedUser;
  }

  async deleteUser(id: number): Promise<void> {
    const result = await this.userRepository.delete(id);
    if (result === 0) {
      throw new Error('Usuario no encontrado');
    }
  }
}