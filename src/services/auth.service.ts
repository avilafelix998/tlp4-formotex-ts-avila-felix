import { User } from '../models';
import { UserRepository } from '../repositories/user.repository';
import { generateToken } from '../utils/jwt.helper';
import { comparePasswords, hashPassword } from '../utils/password.helper';

export class AuthService {
  constructor(private userRepository: UserRepository) {}

  async register(userData: any): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(userData.email);
    if (existingUser) {
      throw new Error('El email ya está en uso');
    }

    const {password, ...rest} = userData;
    const hashed = await hashPassword(password);
    
    const createdUser = await this.userRepository.create({
      ...rest,
      password: hashed
    });
    return createdUser;
  }

  async login(email: string, password: string): Promise<{ token: string; user: any }> {
    const user = await this.userRepository.findByEmail(email);

    if(!user){
      
      throw new Error('usuario no encontrado')
    }

    const isMatch= await comparePasswords(password, user.get('password'))

    if(!isMatch){
      throw new Error('Credenciales inválidas');
    }
    

    const token = generateToken({ id: user.id, role: user.role });
    const { password: _, ...userWithoutPassword } = user.toJSON();

    return { token, user: userWithoutPassword };
  }
}