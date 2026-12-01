import BrandMark from "@/components/BrandMark";
import type { ReactNode } from "react";
import { sair } from "@/app/login/actions";
import { usuarioAtual } from "@/lib/seguranca/acesso";

export default async function AreaLayout({ children }: { children: ReactNode }) {
  const usuario = await usuarioAtual();
  return <div className="min-h-screen bg-[#0F0F11] text-zinc-100"><header className="flex items-center justify-between border-b border-zinc-800 bg-[#18181B] p-4"><div><div data-ducks-branding="restrito" className="mb-2"><BrandMark compact /></div><p className="text-xs font-bold text-[#FF6B00]">DUCKS BJJ · ÁREA RESTRITA</p><p className="text-sm">{usuario.nome} · {usuario.papel.toLowerCase()}</p></div><form action={sair}><button className="rounded-lg border border-zinc-700 px-4 py-2 text-sm">Sair</button></form></header><main className="mx-auto max-w-4xl p-5">{children}</main></div>;
}
