"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const domain_error_1 = require("../errors/domain.error");
const domainErrorStatus = {
    VALIDATION_ERROR: 400,
    NOT_FOUND: 404,
    CONFLICT: 409,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403
};
const errorHandler = (error, _req, res, _next) => {
    if (error instanceof domain_error_1.DomainError) {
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
exports.errorHandler = errorHandler;
