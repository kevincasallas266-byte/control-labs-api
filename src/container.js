"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.loanService = exports.authController = exports.authService = exports.userRepository = exports.prisma = void 0;
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const PrismaDtoModule = __importStar(require("./dtos/prisma"));
const prisma_user_repository_1 = require("./repositories/prisma-user.repository");
const auth_service_1 = require("./services/auth.service");
const auth_controller_1 = require("./controllers/auth.controller");
const LoanServiceModule = __importStar(require("./services/loan.service"));
const LoanRepoModule = __importStar(require("./repositories/loan.repository"));
const InMemoryLoanRepoModule = __importStar(require("./repositories/in-memory-loan.repository"));
const resolvePrisma = () => {
    const mod = PrismaDtoModule;
    if (mod.prisma && typeof mod.prisma === 'object') {
        return mod.prisma;
    }
    const connectionString = process.env.DATABASE_URL ?? '';
    const adapter = new adapter_pg_1.PrismaPg({ connectionString });
    return new client_1.PrismaClient({ adapter });
};
exports.prisma = resolvePrisma();
exports.userRepository = new prisma_user_repository_1.PrismaUserRepository(exports.prisma);
exports.authService = new auth_service_1.AuthService(exports.userRepository);
exports.authController = new auth_controller_1.AuthController(exports.authService);
const resolveLoanService = () => {
    const serviceMod = LoanServiceModule;
    const repoMod = LoanRepoModule;
    const memMod = InMemoryLoanRepoModule;
    if (serviceMod.loanService) {
        return serviceMod.loanService;
    }
    const RepoClass = (repoMod.LoanRepository ??
        repoMod.PrismaLoanRepository ??
        memMod.InMemoryLoanRepository ??
        memMod.LoanRepository);
    const repoInstance = RepoClass
        ? RepoClass.length > 0
            ? new RepoClass(exports.prisma)
            : new RepoClass()
        : undefined;
    const ServiceClass = (serviceMod.LoanService ?? serviceMod.default);
    if (ServiceClass) {
        return ServiceClass.length > 0 ? new ServiceClass(repoInstance) : new ServiceClass();
    }
    return repoInstance;
};
exports.loanService = resolveLoanService();
