import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';
export class AuthController {
constructor(private authService: AuthService) {}
async register(req: Request, res: Response, next: NextFunction): Promise<void> {
try {
const { name, email, password, role } = req.body;
const newUser = await this.authService.register({ name, email, password, role });
const { password: _, ...userWithoutPassword } = newUser.toJSON();
res.status(201).json({
success: true,
message: 'Usuario registrado exitosamente',
data: userWithoutPassword,
});
} catch (error) {
next(error);
}
}
async login(req: Request, res: Response, next: NextFunction): Promise<void> {
try {
const { email, password } = req.body;
const { token, user } = await this.authService.login(email, password);
res.status(200).json({
success: true,
message: 'Login exitoso',
token,
data: user,
});
} catch (error) {
next(error);
}
}
}