"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TOKEN_LIFETIME_SECONDS = exports.verifyAccessToken = exports.createAccessToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const roles_1 = require("./roles");
const ISSUER = 'controllabs-api';
const AUDIENCE = 'controllabs-client';
const DEFAULT_EXPIRES_IN = '15m';
const parseExpiresInToSeconds = (raw) => {
    if (!raw)
        return 900;
    const trimmed = raw.trim();
    if (/^\d+$/.test(trimmed)) {
        const secs = Number(trimmed);
        return secs > 0 ? secs : 900;
    }
    const match = trimmed.match(/^(\d+)([smhd])$/i);
    if (!match)
        return 900;
    const value = Number(match[1]);
    const unit = match[2].toLowerCase();
    const multipliers = {
        s: 1,
        m: 60,
        h: 3600,
        d: 86400,
    };
    return value * multipliers[unit];
};
const getTokenLifetimeSeconds = () => parseExpiresInToSeconds(process.env.JWT_EXPIRES_IN || DEFAULT_EXPIRES_IN);
const TOKEN_LIFETIME_SECONDS = getTokenLifetimeSeconds();
exports.TOKEN_LIFETIME_SECONDS = TOKEN_LIFETIME_SECONDS;
const getJwtSecret = () => {
    const secret = process.env.JWT_SECRET;
    if (!secret || Buffer.byteLength(secret, 'utf8') < 32) {
        throw new Error('JWT_SECRET debe estar configurado con al menos 32 bytes.');
    }
    return secret;
};
const createAccessToken = (user) => jsonwebtoken_1.default.sign({ email: user.email, rol: user.rol }, getJwtSecret(), {
    algorithm: 'HS256',
    audience: AUDIENCE,
    expiresIn: getTokenLifetimeSeconds(),
    issuer: ISSUER,
    subject: user.id
});
exports.createAccessToken = createAccessToken;
const verifyAccessToken = (token) => {
    const payload = jsonwebtoken_1.default.verify(token, getJwtSecret(), {
        algorithms: ['HS256'],
        audience: AUDIENCE,
        issuer: ISSUER
    });
    if (typeof payload === 'string' ||
        typeof payload.sub !== 'string' ||
        typeof payload.email !== 'string' ||
        !(0, roles_1.isUserRole)(payload.rol)) {
        return null;
    }
    return { id: payload.sub, email: payload.email, rol: payload.rol };
};
exports.verifyAccessToken = verifyAccessToken;
