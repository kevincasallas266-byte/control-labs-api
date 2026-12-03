import { RequestHandler, Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import * as authMiddlewareExports from '../middlewares/auth.middleware';

const authMiddleware = Object.values(authMiddlewareExports).find(
  (value): value is RequestHandler => typeof value === 'function',
) as RequestHandler;

export function createAuthRouter(authController: AuthController): Router {
  const router = Router();

  router.post('/login', authController.login);
  router.get('/me', authMiddleware, authController.me);

  return router;
}