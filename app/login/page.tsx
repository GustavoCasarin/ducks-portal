import BrandMark from "@/components/BrandMark";
import Link from "next/link";
import { entrar } from "./actions";

export const metadata = { title: "Entrar | Ducks BJJ" };

export default async function Login({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const { erro } = await searchParams;
  const configurado = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center bg-[#0F0F11] px-5 py-12 text-zinc-100">
      <div className="mb-8 text-center">
        <div data-ducks-branding="login" className="mb-4 flex justify-center"><BrandMark /></div><p className="text-xs font-bold tracking-[.24em] text-[#FF6B00]">DUCKS JIU-JITSU</p><h1 className="mt-2 text-3xl font-black">A Jornada do Guerreiro</h1><p className="mt-2 text-sm text-zinc-400">Acesso exclusivo para famílias e equipe Ducks.</p></div>
      <section className="space-y-5 rounded-2xl border border-zinc-800 bg-[#18181B] p-6">
        <h2 className="text-xl font-bold">Entrar no Portal</h2>
        {!configurado && <p className="rounded-lg border border-amber-600 p-3 text-sm text-amber-300">Ambiente ainda não configurado. Veja docs/INTEGRACAO_SUPABASE.md.</p>}
        {erro && <p role="alert" className="rounded-lg border border-red-800 p-3 text-sm text-red-300">{erro === "acesso" ? "Seu perfil ainda não foi ativado pela Ducks." : "E-mail ou senha incorretos."}</p>}
        <form action={entrar} className="space-y-4">
          <label className="block text-sm">E-mail<input name="email" type="email" required autoComplete="email" className="mt-1 block w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3" /></label>
          <label className="block text-sm">Senha<input name="senha" type="password" required autoComplete="current-password" className="mt-1 block w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3" /></label>
          <button disabled={!configurado} className="min-h-11 w-full rounded-lg bg-[#FF6B00] font-bold text-black disabled:opacity-40">Entrar</button>
        </form>
        <Link href="/auth/recuperar" className="block text-center text-sm text-[#FF6B00]">Esqueci minha senha</Link>
      </section>
      <p className="mt-5 text-center text-xs text-zinc-500">Não existe cadastro público. O acesso é concedido pela administração da Ducks.</p>
    </main>
  );
}
