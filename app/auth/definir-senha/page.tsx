import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

async function definirSenha(form: FormData) {
  "use server";
  const senha = String(form.get("senha") ?? "");
  const repetir = String(form.get("repetir") ?? "");
  if (senha.length < 12 || senha !== repetir) redirect("/auth/definir-senha?erro=senha");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { error } = await supabase.auth.updateUser({ password: senha });
  if (error) redirect("/auth/definir-senha?erro=senha");
  redirect("/area");
}

export default async function DefinirSenha({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const { erro } = await searchParams;
  return <main className="mx-auto min-h-screen max-w-md bg-[#0F0F11] p-6 pt-24 text-white"><h1 className="mb-3 text-2xl font-bold">Definir senha</h1><p className="mb-5 text-sm text-zinc-400">Sua senha deve ter pelo menos 12 caracteres.</p>{erro && <p role="alert" className="mb-3 text-sm text-red-400">Confira se as senhas são iguais e possuem 12 caracteres.</p>}<form action={definirSenha} className="space-y-4"><label className="block text-sm">Nova senha<input name="senha" type="password" minLength={12} required autoComplete="new-password" className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-900 p-3" /></label><label className="block text-sm">Confirmar senha<input name="repetir" type="password" minLength={12} required autoComplete="new-password" className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-900 p-3" /></label><button className="w-full rounded-lg bg-[#FF6B00] p-3 font-bold text-black">Salvar senha</button></form></main>;
}
