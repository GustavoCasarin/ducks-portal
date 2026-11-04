import { exigirPapel } from "@/lib/seguranca/acesso";
import { db } from "@/lib/db";

function nota(n: number) { return n.toFixed(1).replace(".", ","); }

export default async function FamiliaReal() {
  const usuario = await exigirPapel("RESPONSAVEL");
  const vinculos = await db.vinculoResponsavel.findMany({
    where: { responsavelId: usuario.id },
    include: { aluno: { include: {
      matriculas: { where: { situacao: "ATIVA" }, include: { turma: { include: { missaoAtual: { include: { modulo: true } } } } } },
      avaliacoes: { orderBy: { competencia: "desc" }, take: 12 },
      presencas: { where: { aula: { situacao: "REALIZADA" } }, include: { aula: true }, orderBy: { aula: { dataInicio: "desc" } }, take: 60 },
    } } },
  });
  return <div className="space-y-6"><h1 className="text-2xl font-bold">Portal da Família</h1><p className="text-sm text-zinc-400">Informações exclusivamente dos alunos associados à sua conta.</p>
  {!vinculos.length && <p className="rounded-xl border border-zinc-700 p-4 text-sm">Nenhum aluno vinculado à conta. Procure a administração da Ducks.</p>}
  {vinculos.map(({ aluno })=>{
    const mes=new Date().toISOString().slice(0,7);
    const aulasMes=aluno.presencas.filter(p=>p.aula.dataInicio.toISOString().startsWith(mes));
    const presentes=aulasMes.filter(p=>p.situacao==="PRESENTE").length;
    const percentual=aulasMes.length?Math.round(100*presentes/aulasMes.length):null;
    const aval=aluno.avaliacoes[0];
    const turma=aluno.matriculas[0]?.turma;
    return <section key={aluno.id} className="space-y-4 rounded-xl border border-zinc-800 bg-[#18181B] p-5"><div><h2 className="text-xl font-bold">{aluno.nome}</h2><p className="text-sm text-zinc-400">{aluno.faixa} · {aluno.programa}</p></div>
      <div className="grid grid-cols-2 gap-3"><div className="rounded-lg bg-zinc-900 p-3"><p className="text-xs text-zinc-400">Frequência do mês</p><p className="text-2xl font-bold text-emerald-400">{percentual===null?"—":`${percentual}%`}</p><p className="text-xs text-zinc-500">{presentes}/{aulasMes.length} aulas com chamada</p></div><div className="rounded-lg bg-zinc-900 p-3"><p className="text-xs text-zinc-400">Último PMA</p><p className="text-2xl font-bold text-[#FF6B00]">{aval?nota(aval.pmaGeral):"—"}</p><p className="text-xs text-zinc-500">{aval?.competencia??"Sem avaliação"}</p></div></div>
      <div className="rounded-lg bg-zinc-900 p-3"><p className="text-xs text-zinc-400">Minha Jornada · turma</p><p className="font-semibold">{turma?.missaoAtual?.modulo.titulo??"Módulo não definido"}</p><p className="text-sm">{turma?.missaoAtual?.titulo??"Missão não definida"}</p><p className="mt-1 text-xs text-zinc-400">{turma?.missaoAtual?.descricao??"O planejamento será publicado pelo professor."}</p></div>
      {aluno.avaliacoes.length>0 && <div><h3 className="mb-2 font-semibold">Histórico PMA</h3><div className="space-y-1">{aluno.avaliacoes.map(av=><div key={av.id} className="flex justify-between text-sm"><span>{av.competencia}</span><span>Comportamental {nota(av.pmaComportamental)} · Técnico {nota(av.pmaTecnico)} · Geral {nota(av.pmaGeral)}</span></div>)}</div></div>}
      </section>;
  })}
  </div>;
}
