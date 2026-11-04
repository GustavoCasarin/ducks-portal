import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

async function recuperar(form: FormData) {
  "use server";
  const email = String(form.get("email") ?? "").trim();
  if (!email) redirect("/auth/recuperar");
  const supabase = await createClient();
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${site}/auth/callback?next=/auth/definir-senha` });
  // Resposta indistinguível para e-mails existentes e inexistentes.
  redirect("/auth/recuperar?enviado=1");
}

export default async function Recuperar({ searchParams }: { searchParams: Promise<{ enviado?: string }> }) {
  const { enviado } = await searchParams;
  return <main className="mx-auto min-h-screen max-w-md bg-[#0F0F11] p-6 pt-24 text-white"><h1 className="mb-4 text-2xl font-bold">Recuperar acesso</h1>{enviado ? <p className="text-sm text-zinc-300">Se este e-mail possui acesso, você receberá instruções de recuperação.</p> : <form action={recuperar} className="space-y-4"><label className="block text-sm">E-mail<input name="email" type="email" required className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-900 p-3" /></label><button className="w-full rounded-lg bg-[#FF6B00] p-3 font-bold text-black">Enviar instruções</button></form>}<Link className="mt-8 block text-sm text-[#FF6B00]" href="/login">Voltar ao login</Link></main>;
}
