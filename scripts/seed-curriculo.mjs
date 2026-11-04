/** Execute somente no banco de desenvolvimento já migrado. */
import { PrismaClient } from "@prisma/client";
import { MODULOS_PUBLICADOS } from "../lib/catalogoJornada.ts";
const prisma = new PrismaClient();
try {
  for (const modulo of MODULOS_PUBLICADOS) {
    const m = await prisma.moduloCurricular.upsert({
      where: { numero: modulo.id },
      update: { titulo: modulo.nome, tema: modulo.tema, objetivoGeral: modulo.objetivoGeral, resumoFamilia: modulo.descricaoFamilia, situacao: "PUBLICADO", fonteNotionUrl: modulo.fonteNotion },
      create: { numero: modulo.id, titulo: modulo.nome, tema: modulo.tema, objetivoGeral: modulo.objetivoGeral, resumoFamilia: modulo.descricaoFamilia, situacao: "PUBLICADO", fonteNotionUrl: modulo.fonteNotion },
    });
    for (const missao of modulo.missoes) {
      await prisma.missaoSemanal.upsert({
        where: { moduloId_numero: { moduloId: m.id, numero: missao.numeroNoModulo } },
        update: { titulo: missao.nome, descricao: missao.resumoFamilia, objetivoPedagogico: missao.objetivoPedagogico, tema: missao.tema, fonteNotionUrl: missao.fonteNotion },
        create: { moduloId: m.id, numero: missao.numeroNoModulo, titulo: missao.nome, descricao: missao.resumoFamilia, objetivoPedagogico: missao.objetivoPedagogico, tema: missao.tema, fonteNotionUrl: missao.fonteNotion },
      });
    }
  }
  console.log("Módulos publicados 1 e 2 e suas 8 missões cadastrados.");
} finally { await prisma.$disconnect(); }
