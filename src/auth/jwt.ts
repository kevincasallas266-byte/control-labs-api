import jwt from 'jsonwebtoken';
import { AuthenticatedUser } from './authenticated-user';
import { isUserRole } from './roles';

const ISSUER = 'controllabs-api';
const AUDIENCE = 'controllabs-client';
const DEFAULT_EXPIRES_IN = '15m';

const parseExpiresInToSeconds = (raw?: string): number => {
  if (!raw) return 900;
  const trimmed = raw.trim();

  if (/^\d+$/.test(trimmed)) {
    const secs = Number(trimmed);
    return secs > 0 ? secs : 900;
  }

  const match = trimmed.match(/^(\d+)([smhd])$/i);
  if (!match) return 900;

  const value = Number(match[1]);
  const unit = match[2].toLowerCase();
  const multipliers: Record<string, number> = {
    s: 1,
    m: 60,
    h: 3600,
    d: 86400,
  };

  return value * multipliers[unit];
};

const getTokenLifetimeSeconds = (): number =>
  parseExpiresInToSeconds(process.env.JWT_EXPIRES_IN || DEFAULT_EXPIRES_IN);

const TOKEN_LIFETIME_SECONDS = getTokenLifetimeSeconds();

const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret || Buffer.byteLength(secret, 'utf8') < 32) {
    throw new Error('JWT_SECRET debe estar configurado con al menos 32 bytes.');
  }
  return secret;
};

export const createAccessToken = (user: AuthenticatedUser): string =>
  jwt.sign(
    { email: user.email, rol: user.rol },
    getJwtSecret(),
    {
      algorithm: 'HS256',
      audience: AUDIENCE,
      expiresIn: getTokenLifetimeSeconds(),
      issuer: ISSUER,
      subject: user.id
    }
  );

export const verifyAccessToken = (token: string): AuthenticatedUser | null => {
  const payload = jwt.verify(token, getJwtSecret(), {
    algorithms: ['HS256'],
    audience: AUDIENCE,
    issuer: ISSUER
  });
  if (
    typeof payload === 'string' ||
    typeof payload.sub !== 'string' ||
    typeof payload.email !== 'string' ||
    !isUserRole(payload.rol)
  ) {
    return null;
  }

  return { id: payload.sub, email: payload.email, rol: payload.rol };
};

export { TOKEN_LIFETIME_SECONDS };