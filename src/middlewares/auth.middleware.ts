import { NextFunction, Request, Response } from 'express';
import { AuthenticatedUser } from '../auth/authenticated-user';
import * as JwtModule from '../auth/jwt';
import { UserRole } from '../auth/roles';

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

const resolveJwtPayload = (token: string): AuthenticatedUser => {
  const mod = JwtModule as unknown as Record<string, unknown>;
  const candidates = ['verifyJwtToken', 'verifyToken', 'verifyAccessToken', 'decodeToken'];

  for (const name of candidates) {
    const fn = mod[name];
    if (typeof fn === 'function') {
      const decoded = (fn as (t: string) => unknown)(token);
      if (decoded && typeof decoded === 'object') {
        const record = decoded as Record<string, unknown>;
        const nested =
          record.user && typeof record.user === 'object'
            ? (record.user as Record<string, unknown>)
            : record;

        return {
          id: String(nested.id ?? nested.sub ?? ''),
          email: String(nested.email ?? ''),
          rol: String(nested.rol ?? nested.role ?? '') as UserRole,
        } as AuthenticatedUser;
      }
    }
  }

  throw new Error('No se encontró una función de verificación JWT válida en src/auth/jwt.ts');
};

export const requireAuth = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.header('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ success: false, error: 'Token de autenticación requerido.' });
      return;
    }

    const token = authHeader.slice('Bearer '.length).trim();
    if (!token) {
      res.status(401).json({ success: false, error: 'Token de autenticación vacío.' });
      return;
    }

    req.user = resolveJwtPayload(token);
    next();
  } catch {
    res.status(401).json({ success: false, error: 'Token inválido o expirado.' });
  }
};

export const requireRoles = (...allowedRoles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ success: false, error: 'Usuario no autenticado.' });
      return;
    }

    if (!allowedRoles.includes(req.user.rol)) {
      res.status(403).json({
        success: false,
        error: 'No tienes permisos para acceder a este recurso.',
      });
      return;
    }

    next();
  };
};