"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, ShieldCheck } from "lucide-react";
import {
  CONTAS_APRESENTACAO,
  sairApresentacao,
  usePerfilApresentacao,
  type PerfilApresentacao,
} from "@/lib/apresentacao-acesso";

/**
 * Proteção apenas visual da navegação de apresentação. Acesso por localStorage
 * não fornece autenticação/autorização real: a área Supabase permanece separada.
 */
function perfilNecessario(caminho: string): PerfilApresentacao | null {
  if (caminho === "/professor" || caminho.startsWith("/professor/")) return "PROFESSOR";
  if (["/", "/aulas", "/jornada", "/evolucao", "/passaporte", "/trilha"].includes(caminho)) return "RESPONSAVEL";
  return null;
}

export default function AcessoApresentacao({ children }: { children: ReactNode }) {
  const caminho = usePathname();
  const router = useRouter();
  const perfil = usePerfilApresentacao();
  const exigido = perfilNecessario(caminho);
  const correto = exigido === null || exigido === perfil;

  useEffect(() => {
    if (!exigido || correto) return;
    const destino = perfil === null ? "/acesso" : perfil === "PROFESSOR" ? "/professor" : "/";
    router.replace(destino);
  }, [exigido, correto, perfil, router]);

  // Não interfere em /login, /auth, /area e nem em outras rotas reais.
  if (!exigido) return <>{children}</>;

  if (!correto) {
    return <main className="flex min-h-screen items-center justify-center bg-[#0F0F11] px-5 text-center text-sm text-zinc-400">
      Abrindo seu portal…
    </main>;
  }

  const conta = CONTAS_APRESENTACAO.find(c => c.perfil === perfil);
  return <>
    <div className="border-b border-zinc-800 bg-[#121214] text-zinc-100">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2">
        <div className="flex min-w-0 items-center gap-2 text-xs text-zinc-300">
          <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-[#FF6B00]" />
          <span className="truncate">{conta?.nome ?? "Portal Ducks"}</span>
        </div>
        <button type="button" onClick={() => { sairApresentacao(); router.replace("/acesso"); }}
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-zinc-700 px-3 text-xs font-bold text-zinc-200 transition-colors hover:border-orange-500 hover:text-[#FF6B00]">
          <LogOut aria-hidden="true" className="h-3.5 w-3.5" /> Sair
        </button>
      </div>
    </div>
    {children}
  </>;
}
