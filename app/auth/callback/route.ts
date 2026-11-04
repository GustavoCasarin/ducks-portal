import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type");
  const requested = url.searchParams.get("next");
  // Só aceitamos destinos internos previamente definidos, nunca URLs externas.
  const next = requested === "/auth/definir-senha" ? requested : "/area";
  const supabase = await createClient();
  let error = true;
  if (code) {
    const result = await supabase.auth.exchangeCodeForSession(code);
    error = Boolean(result.error);
  } else if (tokenHash && (type === "invite" || type === "recovery")) {
    const result = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
    error = Boolean(result.error);
  }
  if (error) return NextResponse.redirect(new URL("/login?erro=convite", url.origin));
  return NextResponse.redirect(new URL(next, url.origin));
}
