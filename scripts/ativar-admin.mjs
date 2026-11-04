/**
 * Primeiro ADMIN (ambiente de DESENVOLVIMENTO).
 * Crie a conta antes no Supabase Auth > Users; configure variáveis locais.
 * Nunca insira IDs de usuários nem senhas no Git.
 */
import { PrismaClient } from "@prisma/client";
const { ADMIN_AUTH_USER_ID, ADMIN_EMAIL, ADMIN_NOME } = process.env;
if (!ADMIN_AUTH_USER_ID || !ADMIN_EMAIL || !ADMIN_NOME) {
  throw new Error("Defina ADMIN_AUTH_USER_ID, ADMIN_EMAIL e ADMIN_NOME apenas no seu .env.local.");
}
const prisma = new PrismaClient();
try {
  await prisma.usuario.upsert({
    where: { authUserId: ADMIN_AUTH_USER_ID },
    create: { authUserId: ADMIN_AUTH_USER_ID, email: ADMIN_EMAIL.toLowerCase(), nome: ADMIN_NOME, papel: "ADMIN", ativo: true },
    update: { email: ADMIN_EMAIL.toLowerCase(), nome: ADMIN_NOME, papel: "ADMIN", ativo: true },
  });
  console.log("Administrador vinculado ao perfil do Auth.");
} finally { await prisma.$disconnect(); }
