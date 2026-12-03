import { NextFunction, Request, Response } from 'express';
import { LoginDTO } from '../dtos/auth.dto';
import { AuthService } from '../services/auth.service';

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  public login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email, password } = (req.body ?? {}) as Partial<LoginDTO>;

      if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password) {
        res.status(400).json({
          success: false,
          error: 'Debes enviar email y password válidos.',
        });
        return;
      }

      const result = await this.authService.login(email.trim().toLowerCase(), password);

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  public me = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) {
        res.status(401).json({ success: false, error: 'No autenticado.' });
        return;
      }

      res.status(200).json({ success: true, data: req.user });
    } catch (error) {
      next(error);
    }
  };
}