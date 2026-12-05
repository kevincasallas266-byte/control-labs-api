"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
class UserController {
}
exports.UserController = UserController;
UserController.createUser = (req, res) => {
    // TODO: llamar al servicio con req.body y responder 201 con el préstamo creado.
    res.status(501).json({
        success: false,
        message: 'El registro de usuario todavía no está implementado.'
    });
};
UserController.getUserByFilter = (req, res) => {
    // TODO: tomar los filtros de req.query, llamar al servicio y responder con los resultados.
    res.status(501).json({
        success: false,
        message: 'La consulta del historial todavía no está implementada.'
    });
};
UserController.getUserById = (req, res) => {
    const { id } = req.params;
    // TODO: pasar id a la operación de consulta y responder con el préstamo encontrado.
    res.status(501).json({
        success: false,
        message: `La consulta del usuario ${id} todavía no está implementada.`
    });
};
UserController.updateUser = (req, res) => {
    const { id } = req.params;
    // TODO: pasar id a la operación de aceptación y responder con el resultado.
    res.status(501).json({
        success: false,
        message: `La actualizacion del usuario ${id} todavía no está implementada.`
    });
};
UserController.deleteteUser = (req, res) => {
    const { id } = req.params;
    // TODO: pasar id a la operación de aceptación y responder con el resultado.
    res.status(501).json({
        success: false,
        message: `La eliminacion del usuario ${id} todavía no está implementada.`
    });
};
