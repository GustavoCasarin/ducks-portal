// Espelho JavaScript testável sem dependências do runtime Next.js.
export function competenciaValida(valor) {
  return typeof valor === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(valor);
}
export function notaValida(valor) {
  return Number.isInteger(valor) && valor >= 1 && valor <= 10;
}
