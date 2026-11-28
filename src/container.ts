import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as PrismaDtoModule from './dtos/prisma';
import { PrismaUserRepository } from './repositories/prisma-user.repository';
import { AuthService } from './services/auth.service';
import { AuthController } from './controllers/auth.controller';
import * as LoanServiceModule from './services/loan.service';
import * as LoanRepoModule from './repositories/loan.repository';
import * as InMemoryLoanRepoModule from './repositories/in-memory-loan.repository';

const resolvePrisma = (): PrismaClient => {
  const mod = PrismaDtoModule as unknown as Record<string, unknown>;
  if (mod.prisma && typeof mod.prisma === 'object') {
    return mod.prisma as PrismaClient;
  }

  const connectionString = process.env.DATABASE_URL ?? '';
  const adapter = new PrismaPg({ connectionString });
  return new PrismaClient({ adapter });
};

export const prisma = resolvePrisma();

export const userRepository = new PrismaUserRepository(prisma);
export const authService = new AuthService(userRepository);
export const authController = new AuthController(authService);

const resolveLoanService = (): unknown => {
  const serviceMod = LoanServiceModule as unknown as Record<string, unknown>;
  const repoMod = LoanRepoModule as unknown as Record<string, unknown>;
  const memMod = InMemoryLoanRepoModule as unknown as Record<string, unknown>;

  if (serviceMod.loanService) {
    return serviceMod.loanService;
  }

  const RepoClass = (repoMod.LoanRepository ??
    repoMod.PrismaLoanRepository ??
    memMod.InMemoryLoanRepository ??
    memMod.LoanRepository) as (new (arg?: unknown) => unknown) | undefined;

  const repoInstance = RepoClass
    ? RepoClass.length > 0
      ? new RepoClass(prisma)
      : new RepoClass()
    : undefined;

  const ServiceClass = (serviceMod.LoanService ?? serviceMod.default) as
    | (new (arg?: unknown) => unknown)
    | undefined;

  if (ServiceClass) {
    return ServiceClass.length > 0 ? new ServiceClass(repoInstance) : new ServiceClass();
  }

  return repoInstance;
};

export const loanService = resolveLoanService();