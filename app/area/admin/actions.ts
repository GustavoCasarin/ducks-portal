"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import { db } from "@/lib/db";
import { exigirPapel } from "@/lib/seguranca/acesso";
import { textoObrigatorio, uuidObrigatorio } from "@/lib/seguranca/validacoes";
import type { Papel, Programa } from "@prisma/client";

function adminAuth() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secret || secret.includes("COLOQUE_AQUI")) throw new Error("Configure SUPABASE_SECRET_KEY somente no servidor.");
  return createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false } });
}

export async function convidar(form: FormData) {
  await exigirPapel("ADMIN");
  const nome = textoObrigatorio(form.get("nome"), "Nome", 120);
  const email = textoObrigatorio(form.get("email"), "E-mail", 200).toLowerCase();
  const papel = textoObrigatorio(form.get("papel"), "Perfil") as Papel;
  if (!["RESPONSAVEL", "PROFESSOR", "ADMIN"].includes(papel) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Perfil ou e-mail inválido.");
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const { data, error } = await adminAuth().auth.admin.inviteUserByEmail(email, {
    redirectTo: `${site}/auth/callback?next=/auth/definir-senha`,
  });
  if (error || !data.user) throw new Error("Não foi possível convidar. Confira se o e-mail já está cadastrado.");
  await db.usuario.upsert({
    where: { authUserId: data.user.id },
    update: { nome, email, papel, ativo: true },
    create: { authUserId: data.user.id, nome, email, papel, ativo: true },
  });
  revalidatePath("/area/admin");
}

export async function cadastrarTurma(form: FormData) {
  await exigirPapel("ADMIN");
  const nome = textoObrigatorio(form.get("nome"), "Turma", 100);
  const programa = textoObrigatorio(form.get("programa"), "Programa") as Programa;
  if (!["KIDS_01", "KIDS_02"].includes(programa)) throw new Error("Programa inválido.");
  await db.turma.create({ data: { nome, programa } });
  revalidatePath("/area/admin");
}

export async function cadastrarAluno(form: FormData) {
  await exigirPapel("ADMIN");
  const nome = textoObrigatorio(form.get("nome"), "Nome do aluno", 150);
  const turmaId = uuidObrigatorio(form.get("turmaId"), "Turma");
  const faixa = textoObrigatorio(form.get("faixa"), "Faixa", 100);
  const turma = await db.turma.findUnique({ where: { id: turmaId } });
  if (!turma || !turma.ativa) throw new Error("Turma não disponível.");
  await db.aluno.create({ data: { nome, programa: turma.programa, faixa, matriculas: { create: { turmaId } } } });
  revalidatePath("/area/admin");
}

export async function vincularResponsavel(form: FormData) {
  await exigirPapel("ADMIN");
  const responsavelId = uuidObrigatorio(form.get("responsavelId"), "Responsável");
  const alunoId = uuidObrigatorio(form.get("alunoId"), "Aluno");
  const responsavel = await db.usuario.findUnique({ where: { id: responsavelId } });
  if (!responsavel || responsavel.papel !== "RESPONSAVEL" || !responsavel.ativo) throw new Error("Responsável inválido.");
  await db.vinculoResponsavel.upsert({ where: { responsavelId_alunoId: { responsavelId, alunoId } }, update: {}, create: { responsavelId, alunoId } });
  revalidatePath("/area/admin");
}

export async function vincularProfessor(form: FormData) {
  await exigirPapel("ADMIN");
  const professorId = uuidObrigatorio(form.get("professorId"), "Professor");
  const turmaId = uuidObrigatorio(form.get("turmaId"), "Turma");
  const professor = await db.usuario.findUnique({ where: { id: professorId } });
  if (!professor || professor.papel !== "PROFESSOR" || !professor.ativo) throw new Error("Professor inválido.");
  await db.professorTurma.upsert({ where: { professorId_turmaId: { professorId, turmaId } }, update: {}, create: { professorId, turmaId } });
  revalidatePath("/area/admin");
}
