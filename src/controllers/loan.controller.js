"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoanController = void 0;
const domain_error_1 = require("../errors/domain.error");
const container_1 = require("../container"); // ajusta la ruta si tu instancia está en otro archivo
const loanService = container_1.loanService;
class LoanController {
}
exports.LoanController = LoanController;
LoanController.createLoan = async (req, res) => {
    const loan = await loanService.createLoan(req.body);
    res.status(201).json({ success: true, data: loan });
};
LoanController.getLoansByFilter = async (req, res) => {
    const { roomId } = req.query;
    if (roomId !== undefined && typeof roomId !== 'string') {
        throw new domain_error_1.DomainError('VALIDATION_ERROR', 'El filtro roomId debe ser un texto.');
    }
    const loans = await loanService.getLoans({ roomId });
    res.status(200).json({ success: true, data: loans });
};
LoanController.getLoanById = async (req, res) => {
    const loan = await loanService.getLoanDetail(Number(req.params.id));
    res.status(200).json({ success: true, data: loan });
};
LoanController.acceptLoanInventory = async (req, res) => {
    const loan = await loanService.acceptLoan(Number(req.params.id));
    res.status(200).json({ success: true, data: loan });
};
