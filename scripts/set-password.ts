import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const process = (globalThis as unknown as {
  process: {
    argv: string[];
    exitCode?: number;
  };
}).process;

const prisma = new PrismaClient();

const main = async (): Promise<void> => {
  const [rawEmail, password] = process.argv.slice(2);
  if (!rawEmail || !password) {
    console.error("Uso: npx tsx scripts/set-password.ts <correo> '<contraseña>'");
    process.exitCode = 1;
    return;
  }

  const email = rawEmail.trim().toLowerCase();

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    console.error(`No existe ningún usuario con el correo ${email}.`);
    process.exitCode = 1;
    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.user.update({ where: { email }, data: { passwordHash } });

  const saved = await prisma.user.findUnique({ where: { email } });
  const stored = saved?.passwordHash ?? '';
  const matches = stored.length > 0 && (await bcrypt.compare(password, stored));

  console.log(`Usuario: ${email} (${user.rol}, activo=${user.activo})`);
  console.log(`Hash guardado: ${stored.length} caracteres, empieza con ${stored.slice(0, 7)}`);
  console.log(matches ? 'OK: la contraseña coincide con el hash guardado.' : 'FALLO: el hash guardado NO coincide.');
  if (!matches) process.exitCode = 1;
};

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());