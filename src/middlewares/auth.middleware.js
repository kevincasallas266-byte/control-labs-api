"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireRoles = exports.requireAuth = void 0;
const JwtModule = __importStar(require("../auth/jwt"));
const resolveJwtPayload = (token) => {
    const mod = JwtModule;
    const candidates = ['verifyJwtToken', 'verifyToken', 'verifyAccessToken', 'decodeToken'];
    for (const name of candidates) {
        const fn = mod[name];
        if (typeof fn === 'function') {
            const decoded = fn(token);
            if (decoded && typeof decoded === 'object') {
                const record = decoded;
                const nested = record.user && typeof record.user === 'object'
                    ? record.user
                    : record;
                return {
                    id: String(nested.id ?? nested.sub ?? ''),
                    email: String(nested.email ?? ''),
                    rol: String(nested.rol ?? nested.role ?? ''),
                };
            }
        }
    }
    throw new Error('No se encontró una función de verificación JWT válida en src/auth/jwt.ts');
};
const requireAuth = (req, res, next) => {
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
    }
    catch {
        res.status(401).json({ success: false, error: 'Token inválido o expirado.' });
    }
};
exports.requireAuth = requireAuth;
const requireRoles = (...allowedRoles) => {
    return (req, res, next) => {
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
exports.requireRoles = requireRoles;
