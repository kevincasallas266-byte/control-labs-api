"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const equipment_controller_1 = require("../controllers/equipment.controller");
const router = (0, express_1.Router)();
router.get('/', equipment_controller_1.EquipmentController.getEquipment);
router.post('/', equipment_controller_1.EquipmentController.createEquipment);
router.patch('/:id', equipment_controller_1.EquipmentController.updateEquipment);
exports.default = router;
