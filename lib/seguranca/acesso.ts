import "server-only";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";
import type { Papel, Usuario } from "@prisma/client";

export async function usuarioAtual(): Promise<Usuario> {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/login");
  const usuario = await db.usuario.findUnique({ where: { authUserId: user.id } });
  // Convite não basta: perfil ativo e vinculado no banco é obrigatório.
  if (!usuario || !usuario.ativo) redirect("/login?erro=acesso");
  return usuario;
}

export async function exigirPapel(...papeis: Papel[]) {
  const usuario = await usuarioAtual();
  if (!papeis.includes(usuario.papel)) redirect("/area");
  return usuario;
}

export async function exigirProfessorDaTurma(turmaId: string) {
  const usuario = await exigirPapel("PROFESSOR", "ADMIN");
  if (usuario.papel === "ADMIN") return usuario;
  const vinculo = await db.professorTurma.findUnique({
    where: { professorId_turmaId: { professorId: usuario.id, turmaId } },
  });
  if (!vinculo) throw new Error("Sem autorização para esta turma.");
  return usuario;
}
