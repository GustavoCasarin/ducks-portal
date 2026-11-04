import { exigirPapel } from "@/lib/seguranca/acesso";
import { db } from "@/lib/db";
import { definirMissao, registrarChamada, salvarPMA } from "./actions";

const campo = "mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3";
export default async function ProfessorReal() {
  const usuario = await exigirPapel("PROFESSOR", "ADMIN");
  const turmas = await db.turma.findMany({
    where: usuario.papel === "ADMIN" ? { ativa: true } : { ativa: true, professores: { some: { professorId: usuario.id } } },
    include: { missaoAtual: true, matriculas: { where: { situacao: "ATIVA" }, include: { aluno: true } } },
    orderBy: { nome: "asc" },
  });
  const modulos = await db.moduloCurricular.findMany({ where: { situacao: "PUBLICADO" }, include: { missoes: { orderBy: { numero: "asc" } } }, orderBy: { numero: "asc" } });
  const missoes = modulos.flatMap(m => m.missoes.map(x => ({ ...x, moduloTitulo: m.titulo })));
  const hoje = new Date().toISOString().slice(0,10);
  return <div className="space-y-6"><h1 className="text-2xl font-bold">Painel do Professor — dados reais</h1><p className="text-sm text-zinc-400">Operações por turma autorizada. Nesta fase, utilize somente alunos fictícios.</p>
  {!turmas.length && <p className="rounded-lg border border-amber-700 p-4 text-sm">Nenhuma turma vinculada. Solicite acesso ao administrador.</p>}
  {turmas.map(turma => <section key={turma.id} className="space-y-4 rounded-xl border border-zinc-800 bg-[#18181B] p-5"><h2 className="text-xl font-bold">{turma.nome}</h2><p className="text-xs text-zinc-400">Missão atual: {turma.missaoAtual?.titulo ?? "Não definida"}</p>
  <form action={definirMissao} className="flex flex-col gap-3 sm:flex-row"><input type="hidden" name="turmaId" value={turma.id}/><select name="missaoId" required defaultValue={turma.missaoAtualId??undefined} className={campo}><option value="">Escolha a missão da turma</option>{missoes.map(m=><option key={m.id} value={m.id}>{m.moduloTitulo} — {m.titulo}</option>)}</select><button className="rounded-lg bg-[#FF6B00] px-4 py-2 font-bold text-black">Salvar missão</button></form>
  <div className="border-t border-zinc-800 pt-4"><h3 className="mb-2 font-semibold">Chamada rápida</h3><form action={registrarChamada} className="space-y-3"><input type="hidden" name="turmaId" value={turma.id}/><label className="block text-sm">Data<input type="date" defaultValue={hoje} name="data" required className={campo}/></label><p className="text-xs text-zinc-400">Todos presentes por padrão. Marque somente as faltas:</p>{turma.matriculas.map(({ aluno })=><label key={aluno.id} className="flex gap-2 text-sm"><input type="checkbox" name="falta" value={aluno.id}/>{aluno.nome}</label>)}<button className="rounded-lg bg-[#FF6B00] px-4 py-2 font-bold text-black">Salvar chamada</button></form></div>
  <div className="border-t border-zinc-800 pt-4"><h3 className="mb-2 font-semibold">PMA mensal</h3><form action={salvarPMA} className="grid gap-3 sm:grid-cols-2"><input type="hidden" name="turmaId" value={turma.id}/><label className="text-sm">Aluno<select required name="alunoId" className={campo}>{turma.matriculas.map(({aluno})=><option key={aluno.id} value={aluno.id}>{aluno.nome}</option>)}</select></label><label className="text-sm">Competência<input type="month" name="competencia" defaultValue={hoje.slice(0,7)} className={campo} required/></label>{(["atencao","disciplina","respeito","tecnica"] as const).map(chave=><label key={chave} className="text-sm capitalize">{chave}<input type="number" min="1" max="10" step="1" name={chave} defaultValue={7} required className={campo}/></label>)}<label className="text-sm sm:col-span-2">Observação (opcional)<textarea name="observacao" maxLength={280} rows={2} className={campo}/></label><button disabled={!turma.matriculas.length} className="rounded-lg bg-[#FF6B00] px-4 py-2 font-bold text-black sm:col-span-2">Salvar avaliação</button></form></div>
  </section>)}
  </div>;
}
