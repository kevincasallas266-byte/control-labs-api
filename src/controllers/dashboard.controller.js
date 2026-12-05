"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardController = void 0;
class DashboardController {
}
exports.DashboardController = DashboardController;
DashboardController.getSummary = (_req, res) => {
    res.status(501).json({
        success: true,
        data: {
            usuarios: 0,
            ambientesActivos: 0,
            equiposOperativos: 0,
            novedadesCriticas: 0
        }
    });
};
