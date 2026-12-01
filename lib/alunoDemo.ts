/** Dados fictícios enquanto o portal não estiver integrado ao banco de dados. */
export const alunoDemo = {
  id: "a1",
  nome: "Joãozinho Casarin",
  faixa: "Branca e Cinza",
  programa: "Kids 01 (5 a 8 anos)",
  programaCodigo: "KIDS_01" as const,
  turmaId: "kids-01-demo",
  fotoUrl: "/aluno-joaozinho.jpg" as string | null,
  pma: { comportamental: 8.5, tecnico: 8.0, geral: 8.25 },
  fraseAncora: {
    ingles: "I can't yet, but if I set my mind into it I will.",
    portugues: "Ainda não consigo, mas se eu me dedicar, eu vou conseguir.",
    palavraChave: "Persistência / Persistence",
  },
};
