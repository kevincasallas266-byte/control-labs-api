import { NextFunction, Request, Response } from 'express';
import { DomainError, DomainErrorCode } from '../errors/domain.error';

const domainErrorStatus: Record<DomainErrorCode, number> = {
  VALIDATION_ERROR: 400,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403
};

export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  if (error instanceof DomainError) {
    const status = domainErrorStatus[error.code] ?? 400;
    res.status(status).json({
      error: error.code,
      message: error.message
    });
    return;
  }

  console.error('Unhandled error:', error);
  res.status(500).json({
    error: 'INTERNAL_SERVER_ERROR',
    message: 'Error interno del servidor.'
  });
};