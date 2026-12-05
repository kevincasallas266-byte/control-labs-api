"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateEquipoPayload = void 0;
const isCreateEquipoDTO = (value) => {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        return false;
    }
    const equipo = value;
    return (typeof equipo.serial === 'string' && equipo.serial.trim() !== '' &&
        typeof equipo.tipo === 'string' && equipo.tipo.trim() !== '' &&
        typeof equipo.marca === 'string' && equipo.marca.trim() !== '' &&
        typeof equipo.ambienteId === 'number' && Number.isInteger(equipo.ambienteId));
};
const validateEquipoPayload = (req, res, next) => {
    const body = req.body;
    if (!isCreateEquipoDTO(body)) {
        res.status(400).json({
            success: false,
            error: 'Datos del equipo inválidos.'
        });
        return;
    }
    next();
};
exports.validateEquipoPayload = validateEquipoPayload;
