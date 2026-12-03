"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EquipmentController = void 0;
class EquipmentController {
}
exports.EquipmentController = EquipmentController;
EquipmentController.getEquipment = (req, res) => {
    res.status(501).json({
        success: false,
        message: 'Listado de equipos no esta implementada .',
        filter: req.query
    });
};
EquipmentController.createEquipment = (req, res) => {
    res.status(501).json({ success: false,
        message: 'Equipo registrado no existe .',
    });
};
EquipmentController.updateEquipment = (req, res) => {
    const { id } = req.params;
    res.status(501).json({
        success: false,
        message: ` LA Actualización parcial del equipo ${id} .`,
    });
};
