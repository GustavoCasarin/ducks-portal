import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    // Mantém a prévia demonstrativa sem credenciais, mas não libera a área real.
    if (request.nextUrl.pathname.startsWith("/area")) {
      return Response.redirect(new URL("/login", request.url));
    }
    return;
  }
  return updateSession(request);
}

export const config = {
  matcher: ["/area/:path*", "/auth/:path*", "/login"],
};
