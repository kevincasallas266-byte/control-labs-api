"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateAmbientePayload = void 0;
const isCreateAmbienteDTO = (value) => {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        return false;
    }
    const ambiente = value;
    return (typeof ambiente.nombre === 'string' && ambiente.nombre.trim() !== '' &&
        typeof ambiente.ubicacion === 'string' && ambiente.ubicacion.trim() !== '' &&
        typeof ambiente.capacidad === 'number' && Number.isInteger(ambiente.capacidad));
};
const validateAmbientePayload = (req, res, next) => {
    const body = req.body;
    if (!isCreateAmbienteDTO(body)) {
        res.status(400).json({
            success: false,
            error: 'Datos del ambiente inválidos.'
        });
        return;
    }
    next();
};
exports.validateAmbientePayload = validateAmbientePayload;
