"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const client_1 = require("@prisma/client");
const process = globalThis.process;
const prisma = new client_1.PrismaClient();
const main = async () => {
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
    const passwordHash = await bcryptjs_1.default.hash(password, 12);
    await prisma.user.update({ where: { email }, data: { passwordHash } });
    const saved = await prisma.user.findUnique({ where: { email } });
    const stored = saved?.passwordHash ?? '';
    const matches = stored.length > 0 && (await bcryptjs_1.default.compare(password, stored));
    console.log(`Usuario: ${email} (${user.rol}, activo=${user.activo})`);
    console.log(`Hash guardado: ${stored.length} caracteres, empieza con ${stored.slice(0, 7)}`);
    console.log(matches ? 'OK: la contraseña coincide con el hash guardado.' : 'FALLO: el hash guardado NO coincide.');
    if (!matches)
        process.exitCode = 1;
};
main()
    .catch((e) => {
    console.error(e);
    process.exitCode = 1;
})
    .finally(() => prisma.$disconnect());
