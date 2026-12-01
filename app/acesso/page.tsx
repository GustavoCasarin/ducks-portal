"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, GraduationCap, LockKeyhole, ShieldCheck, UsersRound } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import {
  autenticarApresentacao,
  CONTAS_APRESENTACAO,
} from "@/lib/apresentacao-acesso";

export default function PaginaAcesso() {
  const router = useRouter();
  const [email, setEmail] = useState<string>(CONTAS_APRESENTACAO[0].email);
  const [senha, setSenha] = useState("");
  const [visivel, setVisivel] = useState(false);
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  function entrar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErro("");
    const conta = autenticarApresentacao(email, senha);
    if (!conta) {
      setErro("Não foi possível entrar. Confira o e-mail e a senha de apresentação.");
      setEnviando(false);
      return;
    }
    setEnviando(true);
    router.replace(conta.destino);
  }

  return <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0F0F11] px-4 py-10 text-zinc-100">
    <div aria-hidden="true" className="pointer-events-none absolute -top-36 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-orange-500/10 blur-[110px]" />
    <div className="relative w-full max-w-md">
      <div className="mb-7 flex flex-col items-center gap-3 text-center">
        <BrandMark />
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">A Jornada do Guerreiro</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white">Bem-vindo ao Portal</h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">Conectando a evolução no tatame ao acompanhamento da família.</p>
        </div>
      </div>

      <section className="rounded-3xl border border-zinc-800 bg-[#18181B] p-5 shadow-2xl shadow-black/30 sm:p-7">
        <div className="mb-5">
          <h2 className="text-lg font-bold">Acesse sua conta</h2>
          <p className="mt-1 text-xs text-zinc-400">Selecione o perfil para continuar.</p>
        </div>

        <div className="mb-5 grid grid-cols-2 gap-2" role="group" aria-label="Perfil de acesso">
          {CONTAS_APRESENTACAO.map((conta) => {
            const escolhido = email === conta.email;
            const Icone = conta.perfil === "PROFESSOR" ? GraduationCap : UsersRound;
            return <button key={conta.perfil} type="button" aria-pressed={escolhido}
              onClick={() => { setEmail(conta.email); setSenha(""); setErro(""); }}
              className={`flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-3 text-sm font-bold transition-colors ${escolhido ? "border-orange-500 bg-orange-500/10 text-orange-300" : "border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500"}`}>
              <Icone aria-hidden="true" className="h-5 w-5" />
              {conta.perfil === "PROFESSOR" ? "Professor" : "Responsável"}
            </button>;
          })}
        </div>

        <form onSubmit={entrar} className="space-y-4">
          <label className="block text-sm font-semibold text-zinc-200">E-mail
            <input autoComplete="off" type="email" required value={email} onChange={(e) => { setEmail(e.target.value); setErro(""); }}
              className="mt-2 min-h-12 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 text-sm text-white outline-none transition-colors focus:border-orange-500" />
          </label>
          <label className="block text-sm font-semibold text-zinc-200">Senha
            <span className="relative mt-2 block">
              <input autoComplete="off" type={visivel ? "text" : "password"} required value={senha} onChange={(e) => { setSenha(e.target.value); setErro(""); }}
                placeholder="Digite sua senha" className="min-h-12 w-full rounded-xl border border-zinc-700 bg-zinc-950 pl-4 pr-12 text-sm text-white outline-none transition-colors focus:border-orange-500" />
              <button type="button" onClick={() => setVisivel((v) => !v)} aria-label={visivel ? "Ocultar senha" : "Mostrar senha"}
                className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-zinc-400 hover:text-white">
                {visivel ? <EyeOff aria-hidden="true" className="h-4 w-4" /> : <Eye aria-hidden="true" className="h-4 w-4" />}
              </button>
            </span>
          </label>
          {erro && <p role="alert" className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-200">{erro}</p>}
          <button type="submit" disabled={enviando}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#FF6B00] px-4 text-sm font-extrabold text-black transition-colors hover:bg-orange-400 disabled:opacity-60">
            <LockKeyhole aria-hidden="true" className="h-4 w-4" /> Entrar no Portal <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </form>
        <div className="mt-5 border-t border-zinc-800 pt-4 text-center">
          <Link href="/login" className="text-xs font-semibold text-zinc-400 transition-colors hover:text-orange-400">Administração · acesso autenticado</Link>
        </div>
      </section>
      <p className="mx-auto mt-5 max-w-sm text-center text-[11px] leading-relaxed text-zinc-500">
        Ambiente de apresentação acadêmica. Não utilize credenciais ou informações pessoais reais.
      </p>
    </div>
  </main>;
}
