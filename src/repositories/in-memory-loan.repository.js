"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryLoanRepository = void 0;
class InMemoryLoanRepository {
    constructor() {
        this.loans = new Map();
        this.nextId = 1;
    }
    async create(input) {
        const loan = {
            ...input,
            id: this.nextId++,
            estado: 'PENDIENTE_APROBACION',
            createdAt: new Date().toISOString(),
            acceptedAt: null
        };
        this.loans.set(loan.id, loan);
        return { ...loan };
    }
    async findAll(filters = {}) {
        const loans = [...this.loans.values()];
        const filtered = filters.roomId
            ? loans.filter((loan) => loan.roomId === filters.roomId)
            : loans;
        return filtered.map((loan) => ({ ...loan }));
    }
    async findById(id) {
        const loan = this.loans.get(id);
        return loan ? { ...loan } : null;
    }
    async updateStatus(id, expectedStatus, status) {
        const current = this.loans.get(id);
        if (!current || current.estado !== expectedStatus) {
            return null;
        }
        const updated = {
            ...current,
            estado: status,
            acceptedAt: status === 'APROBADO_Y_FIRMADO' ? new Date().toISOString() : null
        };
        this.loans.set(id, updated);
        return { ...updated };
    }
}
exports.InMemoryLoanRepository = InMemoryLoanRepository;
