import { redirect } from "next/navigation";
import { usuarioAtual } from "@/lib/seguranca/acesso";

export default async function Area() {
  const usuario = await usuarioAtual();
  if (usuario.papel === "ADMIN") redirect("/area/admin");
  if (usuario.papel === "PROFESSOR") redirect("/area/professor");
  redirect("/area/familia");
}
