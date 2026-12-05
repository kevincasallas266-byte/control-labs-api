"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IncidentController = void 0;
class IncidentController {
}
exports.IncidentController = IncidentController;
IncidentController.getIncidents = (_req, res) => {
    res.status(501).json({ success: false, message: 'Historial de novedades no implementado.' });
};
IncidentController.createIncident = (req, res) => {
    res.status(501).json({
        success: false,
        message: 'Novedad no creada .'
    });
};
IncidentController.updateIncident = (req, res) => {
    const { id } = req.params;
    res.status(501).json({
        success: false,
        message: `Actualización parcial de la novedad no creada ${id}.`,
    });
};
