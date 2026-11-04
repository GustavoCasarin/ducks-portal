import { test } from "node:test";
import { strict as assert } from "node:assert";
import { competenciaValida, notaValida } from "../lib/seguranca/validacoes.mjs";

test("competências PMA devem identificar mês real", () => {
  assert.equal(competenciaValida("2026-11"), true);
  assert.equal(competenciaValida("2026-13"), false);
  assert.equal(competenciaValida("2026-00"), false);
});

test("PMA aceita inteiros de 1 a 10", () => {
  assert.equal(notaValida(1), true);
  assert.equal(notaValida(10), true);
  assert.equal(notaValida(0), false);
  assert.equal(notaValida(11), false);
  assert.equal(notaValida(1.5), false);
});
