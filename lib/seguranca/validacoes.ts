import type { NotasPMA } from "@/lib/pma";

export function textoObrigatorio(value: FormDataEntryValue | null, nome: string, max = 200) {
  if (typeof value !== "string" || value.trim().length < 1 || value.trim().length > max) {
    throw new Error(`${nome} inválido.`);
  }
  return value.trim();
}

export function uuidObrigatorio(value: FormDataEntryValue | null, nome: string) {
  const id = textoObrigatorio(value, nome, 36);
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    throw new Error(`${nome} inválido.`);
  }
  return id;
}

export function competenciaValida(value: FormDataEntryValue | null) {
  const x = textoObrigatorio(value, "Mês da competência", 7);
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(x)) throw new Error("Competência inválida.");
  return x;
}

export function notasValidas(form: FormData): NotasPMA {
  const ler = (key: string) => {
    const valor = Number(form.get(key));
    if (!Number.isInteger(valor) || valor < 1 || valor > 10) throw new Error(`Nota ${key} inválida.`);
    return valor;
  };
  return { atencao: ler("atencao"), disciplina: ler("disciplina"), respeito: ler("respeito"), tecnica: ler("tecnica") };
}
