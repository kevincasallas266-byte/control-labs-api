import { Router } from 'express';
import { authController } from '../container';
import { createAuthRouter } from './auth.routes';
import { requireAuth } from '../middlewares/auth.middleware';

// Importa aquí los routers que ya tienes en src/routes/
import loanRoutes from './loan.routes';
import equipmentRoutes from './equipment.routes';
import environmentRoutes from './environment.routes';
import incidentRoutes from './incident.routes';
import userRoutes from './user.routes';
import dashboardRoutes from './dashboard.routes';

const router = Router();

// Ruta pública de autenticación -> POST /api/v1/auth/login
router.use('/auth', createAuthRouter(authController));

// Rutas protegidas con JWT
router.use('/loans', requireAuth, loanRoutes);
router.use('/equipment', requireAuth, equipmentRoutes);
router.use('/environments', requireAuth, environmentRoutes);
router.use('/incidents', requireAuth, incidentRoutes);
router.use('/users', requireAuth, userRoutes);
router.use('/dashboard', requireAuth, dashboardRoutes);

export default router;