"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const container_1 = require("../container");
const auth_routes_1 = require("./auth.routes");
const auth_middleware_1 = require("../middlewares/auth.middleware");
// Importa aquí los routers que ya tienes en src/routes/
const loan_routes_1 = __importDefault(require("./loan.routes"));
const equipment_routes_1 = __importDefault(require("./equipment.routes"));
const environment_routes_1 = __importDefault(require("./environment.routes"));
const incident_routes_1 = __importDefault(require("./incident.routes"));
const user_routes_1 = __importDefault(require("./user.routes"));
const dashboard_routes_1 = __importDefault(require("./dashboard.routes"));
const router = (0, express_1.Router)();
// Ruta pública de autenticación -> POST /api/v1/auth/login
router.use('/auth', (0, auth_routes_1.createAuthRouter)(container_1.authController));
// Rutas protegidas con JWT
router.use('/loans', auth_middleware_1.requireAuth, loan_routes_1.default);
router.use('/equipment', auth_middleware_1.requireAuth, equipment_routes_1.default);
router.use('/environments', auth_middleware_1.requireAuth, environment_routes_1.default);
router.use('/incidents', auth_middleware_1.requireAuth, incident_routes_1.default);
router.use('/users', auth_middleware_1.requireAuth, user_routes_1.default);
router.use('/dashboard', auth_middleware_1.requireAuth, dashboard_routes_1.default);
exports.default = router;
