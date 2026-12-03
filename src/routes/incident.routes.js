"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const incident_controller_1 = require("../controllers/incident.controller");
const router = (0, express_1.Router)();
router.get('/', incident_controller_1.IncidentController.getIncidents);
router.post('/', incident_controller_1.IncidentController.createIncident);
router.patch('/:id', incident_controller_1.IncidentController.updateIncident);
exports.default = router;
