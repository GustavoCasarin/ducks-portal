"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { exigirProfessorDaTurma, exigirPapel } from "@/lib/seguranca/acesso";
import { competenciaValida, notasValidas, textoObrigatorio, uuidObrigatorio } from "@/lib/seguranca/validacoes";
import { calcularPMA } from "@/lib/pma";

export async function definirMissao(form: FormData) {
  const turmaId = uuidObrigatorio(form.get("turmaId"), "Turma");
  const missaoId = uuidObrigatorio(form.get("missaoId"), "Missão");
  await exigirProfessorDaTurma(turmaId);
  const missao = await db.missaoSemanal.findUnique({ where: { id: missaoId }, include: { modulo: true } });
  if (!missao || missao.modulo.situacao !== "PUBLICADO") throw new Error("Esta missão ainda não foi publicada.");
  await db.turma.update({ where: { id: turmaId }, data: { missaoAtualId: missaoId } });
  revalidatePath("/area/professor");
  revalidatePath("/area/familia");
}

/** Marca cada aluno matriculado como presente ou faltante, com autorização e transação. */
export async function registrarChamada(form: FormData) {
  const turmaId = uuidObrigatorio(form.get("turmaId"), "Turma");
  const data = textoObrigatorio(form.get("data"), "Data", 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data) || Number.isNaN(Date.parse(`${data}T12:00:00Z`))) throw new Error("Data inválida.");
  const autor = await exigirProfessorDaTurma(turmaId);
  const turma = await db.turma.findUnique({ where: { id: turmaId }, include: { matriculas: { where: { situacao: "ATIVA" } } } });
  if (!turma) throw new Error("Turma inexistente.");
  const validos = turma.matriculas.map(m=>m.alunoId);
  const faltantes = new Set(form.getAll("falta").filter((v): v is string => typeof v === "string"));
  if ([...faltantes].some(id => !validos.includes(id))) throw new Error("Aluno fora da turma.");
  const dataInicio = new Date(`${data}T12:00:00.000Z`);
  await db.$transaction(async (tx) => {
    const aula = await tx.aula.upsert({
      where: { turmaId_dataInicio: { turmaId, dataInicio } },
      update: { situacao: "REALIZADA", missaoId: turma.missaoAtualId },
      create: { turmaId, dataInicio, situacao: "REALIZADA", missaoId: turma.missaoAtualId },
    });
    for (const alunoId of validos) {
      await tx.presenca.upsert({
        where: { aulaId_alunoId: { aulaId: aula.id, alunoId } },
        create: { aulaId: aula.id, alunoId, registradaPorId: autor.id, situacao: faltantes.has(alunoId) ? "FALTA" : "PRESENTE" },
        update: { registradaPorId: autor.id, situacao: faltantes.has(alunoId) ? "FALTA" : "PRESENTE" },
      });
    }
  });
  revalidatePath("/area/professor");
  revalidatePath("/area/familia");
}

export async function salvarPMA(form: FormData) {
  const turmaId = uuidObrigatorio(form.get("turmaId"), "Turma");
  const alunoId = uuidObrigatorio(form.get("alunoId"), "Aluno");
  const competencia = competenciaValida(form.get("competencia"));
  const autor = await exigirProfessorDaTurma(turmaId);
  const matricula = await db.matricula.findUnique({ where: { alunoId_turmaId: { alunoId, turmaId } } });
  if (!matricula || matricula.situacao !== "ATIVA") throw new Error("Aluno sem matrícula ativa nesta turma.");
  const notas = notasValidas(form);
  const resultado = calcularPMA(notas);
  const observacao = String(form.get("observacao") ?? "").trim();
  if (observacao.length > 280) throw new Error("Observação muito longa.");
  const moduloNome = "Avaliação mensal";
  await db.avaliacaoPMA.upsert({
    where: { alunoId_competencia_moduloNome: { alunoId, competencia, moduloNome } },
    update: { ...notas, pmaComportamental: resultado.comportamental, pmaTecnico: resultado.tecnico, pmaGeral: resultado.geral, observacao, avaliadorId: autor.id, versaoRegra: "provisoria-v1" },
    create: { alunoId, competencia, moduloNome, avaliadorId: autor.id, ...notas, pmaComportamental: resultado.comportamental, pmaTecnico: resultado.tecnico, pmaGeral: resultado.geral, observacao, versaoRegra: "provisoria-v1" },
  });
  revalidatePath("/area/professor");
  revalidatePath("/area/familia");
}
