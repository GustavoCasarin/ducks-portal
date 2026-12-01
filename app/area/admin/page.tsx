import { exigirPapel } from "@/lib/seguranca/acesso";
import { db } from "@/lib/db";
import { cadastrarAluno, cadastrarTurma, convidar, vincularProfessor, vincularResponsavel } from "./actions";

const inp = "mt-1 block w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3";
const btn = "min-h-11 rounded-lg bg-[#FF6B00] px-4 font-bold text-black";

export default async function AdminPage() {
  await exigirPapel("ADMIN");
  const [turmas, alunos, usuarios] = await Promise.all([
    db.turma.findMany({ where: { ativa: true }, orderBy: { nome: "asc" } }),
    db.aluno.findMany({ orderBy: { nome: "asc" } }),
    db.usuario.findMany({ where: { ativo: true }, orderBy: { nome: "asc" } }),
  ]);
  return <div className="space-y-7"><h1 className="text-2xl font-extrabold">Administração da Ducks</h1><p className="text-sm text-zinc-400">Organize turmas, alunos, professores e responsáveis em um só lugar.</p>
    <section className="rounded-2xl border border-zinc-800 bg-[#18181B] p-5 shadow-sm"><h2 className="mb-3 font-bold">Convidar usuário</h2><form action={convidar} className="grid gap-3 sm:grid-cols-2"><label className="text-sm">Nome<input name="nome" required className={inp}/></label><label className="text-sm">E-mail<input name="email" type="email" required className={inp}/></label><label className="text-sm">Perfil<select name="papel" className={inp}><option value="RESPONSAVEL">Responsável</option><option value="PROFESSOR">Professor</option></select></label><button className={btn}>Enviar convite</button></form></section>
    <section className="rounded-2xl border border-zinc-800 bg-[#18181B] p-5 shadow-sm"><h2 className="mb-3 font-bold">Cadastrar turma</h2><form action={cadastrarTurma} className="grid gap-3 sm:grid-cols-2"><label className="text-sm">Nome<input name="nome" required placeholder="Kids 01 · Turma A" className={inp}/></label><label className="text-sm">Programa<select name="programa" className={inp}><option value="KIDS_01">Kids 01</option><option value="KIDS_02">Kids 02</option></select></label><button className={btn}>Cadastrar turma</button></form></section>
    <section className="rounded-2xl border border-zinc-800 bg-[#18181B] p-5 shadow-sm"><h2 className="mb-3 font-bold">Cadastrar aluno fictício</h2><form action={cadastrarAluno} className="grid gap-3 sm:grid-cols-2"><label className="text-sm">Nome<input name="nome" required className={inp}/></label><label className="text-sm">Faixa<input name="faixa" defaultValue="Branca" required className={inp}/></label><label className="text-sm">Turma<select className={inp} name="turmaId" required>{turmas.map(t=><option key={t.id} value={t.id}>{t.nome}</option>)}</select></label><button disabled={!turmas.length} className={btn}>Cadastrar aluno</button></form></section>
    <section className="rounded-2xl border border-zinc-800 bg-[#18181B] p-5 shadow-sm"><h2 className="mb-3 font-bold">Vincular responsável a aluno</h2><form action={vincularResponsavel} className="grid gap-3 sm:grid-cols-2"><label className="text-sm">Responsável<select name="responsavelId" className={inp}>{usuarios.filter(u=>u.papel==="RESPONSAVEL").map(u=><option key={u.id} value={u.id}>{u.nome}</option>)}</select></label><label className="text-sm">Aluno<select name="alunoId" className={inp}>{alunos.map(a=><option key={a.id} value={a.id}>{a.nome}</option>)}</select></label><button disabled={!alunos.length || !usuarios.some(u=>u.papel==="RESPONSAVEL")} className={btn}>Vincular</button></form></section>
    <section className="rounded-2xl border border-zinc-800 bg-[#18181B] p-5 shadow-sm"><h2 className="mb-3 font-bold">Vincular professor a turma</h2><form action={vincularProfessor} className="grid gap-3 sm:grid-cols-2"><label className="text-sm">Professor<select name="professorId" className={inp}>{usuarios.filter(u=>u.papel==="PROFESSOR").map(u=><option key={u.id} value={u.id}>{u.nome}</option>)}</select></label><label className="text-sm">Turma<select name="turmaId" className={inp}>{turmas.map(t=><option key={t.id} value={t.id}>{t.nome}</option>)}</select></label><button disabled={!turmas.length || !usuarios.some(u=>u.papel==="PROFESSOR")} className={btn}>Vincular</button></form></section>
  </div>;
}
