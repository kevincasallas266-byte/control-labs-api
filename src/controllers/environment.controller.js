"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnvironmentController = void 0;
class EnvironmentController {
}
exports.EnvironmentController = EnvironmentController;
EnvironmentController.getEnvironments = (_req, res) => {
    res.status(501).json({
        success: false,
        message: 'El registro de ambiente no esta implementado.'
    });
};
EnvironmentController.createEnvironment = (req, res) => {
    res.status(501).json({
        success: false,
        message: 'La creacion de ambiente ${id} no esta implementada.'
    });
};
EnvironmentController.updateEnvironment = (req, res) => {
    const { id } = req.params;
    res.status(501).json({
        success: false,
        message: `Actualización del ambiente ${id} no esta implementada.`,
    });
};
