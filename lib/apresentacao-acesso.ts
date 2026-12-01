"use client";

import { useSyncExternalStore } from "react";

/**
 * Acesso exclusivo da demonstração local; não autentica, não protege dados
 * de usuários reais e não substitui o Supabase Auth da aplicação definitiva.
 * Não utilizar credenciais pessoais reais neste formulário.
 */
export type PerfilApresentacao = "PROFESSOR" | "RESPONSAVEL";

export const CONTAS_APRESENTACAO = [
  { perfil: "PROFESSOR" as const, email: "professor@ducks.test", nome: "Professor Ducks", destino: "/professor" },
  { perfil: "RESPONSAVEL" as const, email: "responsavel@ducks.test", nome: "Família do Joãozinho", destino: "/" },
] as const;

export const SENHA_APRESENTACAO = "Ducks2026!";
const CHAVE = "ducks-apresentacao-acesso-v1";
const EVENTO = "ducks-apresentacao-acesso-atualizado";

function snapshot() {
  try { return window.localStorage.getItem(CHAVE) ?? ""; }
  catch { return ""; }
}
function servidor() { return ""; }
function observar(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === CHAVE || event.key === null) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(EVENTO, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(EVENTO, callback);
  };
}

export function usePerfilApresentacao(): PerfilApresentacao | null {
  const atual = useSyncExternalStore(observar, snapshot, servidor);
  if (atual === "PROFESSOR" || atual === "RESPONSAVEL") return atual;
  return null;
}

export function autenticarApresentacao(email: string, senha: string) {
  const conta = CONTAS_APRESENTACAO.find(c => c.email === email.trim().toLowerCase());
  if (!conta || senha !== SENHA_APRESENTACAO) return null;
  try {
    window.localStorage.setItem(CHAVE, conta.perfil);
    window.dispatchEvent(new Event(EVENTO));
    return conta;
  } catch { return null; }
}

export function sairApresentacao() {
  try { window.localStorage.removeItem(CHAVE); }
  catch { /* Armazenamento desabilitado: apenas esta sessão de prévia é afetada. */ }
  window.dispatchEvent(new Event(EVENTO));
}
