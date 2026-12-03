"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateNovedadPayload = void 0;
const isCreateNovedadDTO = (value) => {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        return false;
    }
    const novedad = value;
    return (typeof novedad.descripcion === 'string' && novedad.descripcion.trim() !== '' &&
        typeof novedad.tipo === 'string' && novedad.tipo.trim() !== '' &&
        typeof novedad.ambienteId === 'number' && Number.isInteger(novedad.ambienteId) &&
        typeof novedad.equipoId === 'number' && Number.isInteger(novedad.equipoId));
};
const validateNovedadPayload = (req, res, next) => {
    const body = req.body;
    if (!isCreateNovedadDTO(body)) {
        res.status(400).json({
            success: false,
            error: 'Datos de la novedad inválidos.'
        });
        return;
    }
    next();
};
exports.validateNovedadPayload = validateNovedadPayload;
