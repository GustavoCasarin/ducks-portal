-- CreateEnum
CREATE TYPE "Papel" AS ENUM ('RESPONSAVEL', 'PROFESSOR', 'ADMIN');

-- CreateEnum
CREATE TYPE "Programa" AS ENUM ('KIDS_01', 'KIDS_02');

-- CreateEnum
CREATE TYPE "SituacaoMatricula" AS ENUM ('ATIVA', 'TRANCADA', 'ENCERRADA');

-- CreateEnum
CREATE TYPE "SituacaoPresenca" AS ENUM ('PRESENTE', 'FALTA', 'JUSTIFICADA');

-- CreateEnum
CREATE TYPE "SituacaoAula" AS ENUM ('PREVISTA', 'REALIZADA', 'CANCELADA');

-- CreateEnum
CREATE TYPE "SituacaoConteudoCurricular" AS ENUM ('EM_DESENVOLVIMENTO', 'PUBLICADO');

-- CreateEnum
CREATE TYPE "SituacaoDinamica" AS ENUM ('PLANEJADA', 'REALIZADA', 'CANCELADA');

-- CreateEnum
CREATE TYPE "CategoriaPassaporte" AS ENUM ('ANIMAL', 'CORPO', 'PALAVRA_ANCORA', 'LINGUAGEM_COMBATE');

-- CreateTable
CREATE TABLE "Usuario" (
    "id" UUID NOT NULL,
    "authUserId" UUID NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "papel" "Papel" NOT NULL,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Aluno" (
    "id" UUID NOT NULL,
    "nome" TEXT NOT NULL,
    "fotoUrl" TEXT,
    "faixa" TEXT NOT NULL,
    "programa" "Programa" NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Aluno_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VinculoResponsavel" (
    "responsavelId" UUID NOT NULL,
    "alunoId" UUID NOT NULL,
    "parentesco" TEXT,

    CONSTRAINT "VinculoResponsavel_pkey" PRIMARY KEY ("responsavelId","alunoId")
);

-- CreateTable
CREATE TABLE "Turma" (
    "id" UUID NOT NULL,
    "nome" TEXT NOT NULL,
    "programa" "Programa" NOT NULL,
    "horario" TEXT,
    "ativa" BOOLEAN NOT NULL DEFAULT true,
    "missaoAtualId" UUID,

    CONSTRAINT "Turma_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProfessorTurma" (
    "professorId" UUID NOT NULL,
    "turmaId" UUID NOT NULL,

    CONSTRAINT "ProfessorTurma_pkey" PRIMARY KEY ("professorId","turmaId")
);

-- CreateTable
CREATE TABLE "Matricula" (
    "alunoId" UUID NOT NULL,
    "turmaId" UUID NOT NULL,
    "situacao" "SituacaoMatricula" NOT NULL DEFAULT 'ATIVA',
    "criadaEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Matricula_pkey" PRIMARY KEY ("alunoId","turmaId")
);

-- CreateTable
CREATE TABLE "Aula" (
    "id" UUID NOT NULL,
    "turmaId" UUID NOT NULL,
    "dataInicio" TIMESTAMP(3) NOT NULL,
    "duracaoMinutos" INTEGER NOT NULL DEFAULT 64,
    "situacao" "SituacaoAula" NOT NULL DEFAULT 'PREVISTA',
    "missaoId" UUID,
    "numeroEncontro" INTEGER,
    "conteudoDiaId" UUID,

    CONSTRAINT "Aula_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Presenca" (
    "id" UUID NOT NULL,
    "aulaId" UUID NOT NULL,
    "alunoId" UUID NOT NULL,
    "registradaPorId" UUID NOT NULL,
    "situacao" "SituacaoPresenca" NOT NULL,
    "atualizadaEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Presenca_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AvaliacaoPMA" (
    "id" UUID NOT NULL,
    "alunoId" UUID NOT NULL,
    "avaliadorId" UUID NOT NULL,
    "competencia" TEXT NOT NULL,
    "moduloNome" TEXT NOT NULL,
    "atencao" INTEGER NOT NULL,
    "disciplina" INTEGER NOT NULL,
    "respeito" INTEGER NOT NULL,
    "tecnica" INTEGER NOT NULL,
    "pmaComportamental" DOUBLE PRECISION NOT NULL,
    "pmaTecnico" DOUBLE PRECISION NOT NULL,
    "pmaGeral" DOUBLE PRECISION NOT NULL,
    "dataAvaliacao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "observacao" VARCHAR(280),
    "versaoRegra" TEXT NOT NULL DEFAULT 'provisoria-v1',

    CONSTRAINT "AvaliacaoPMA_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ModuloCurricular" (
    "id" UUID NOT NULL,
    "numero" INTEGER NOT NULL,
    "titulo" TEXT NOT NULL,
    "tema" TEXT,
    "objetivoGeral" TEXT,
    "resumoFamilia" TEXT,
    "situacao" "SituacaoConteudoCurricular" NOT NULL DEFAULT 'EM_DESENVOLVIMENTO',
    "fonteNotionUrl" TEXT,

    CONSTRAINT "ModuloCurricular_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MissaoSemanal" (
    "id" UUID NOT NULL,
    "moduloId" UUID NOT NULL,
    "numero" INTEGER NOT NULL,
    "titulo" TEXT NOT NULL,
    "descricao" TEXT,
    "tema" TEXT,
    "objetivoPedagogico" TEXT,
    "fonteNotionUrl" TEXT,

    CONSTRAINT "MissaoSemanal_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CasaHabilidade" (
    "id" UUID NOT NULL,
    "numero" INTEGER NOT NULL,
    "programa" "Programa" NOT NULL,
    "titulo" TEXT NOT NULL,
    "descricao" TEXT,

    CONSTRAINT "CasaHabilidade_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AulaHabilidade" (
    "aulaId" UUID NOT NULL,
    "casaId" UUID NOT NULL,

    CONSTRAINT "AulaHabilidade_pkey" PRIMARY KEY ("aulaId","casaId")
);

-- CreateTable
CREATE TABLE "Dinamica" (
    "id" UUID NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT,
    "duracaoMinutos" INTEGER,
    "materiais" TEXT,
    "programa" "Programa",
    "testada" BOOLEAN NOT NULL DEFAULT false,
    "ativa" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "Dinamica_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DinamicaHabilidade" (
    "dinamicaId" UUID NOT NULL,
    "casaId" UUID NOT NULL,

    CONSTRAINT "DinamicaHabilidade_pkey" PRIMARY KEY ("dinamicaId","casaId")
);

-- CreateTable
CREATE TABLE "AplicacaoDinamica" (
    "id" UUID NOT NULL,
    "turmaId" UUID NOT NULL,
    "missaoId" UUID NOT NULL,
    "dinamicaId" UUID NOT NULL,
    "periodoLetivo" TEXT NOT NULL,
    "situacao" "SituacaoDinamica" NOT NULL DEFAULT 'PLANEJADA',
    "aulaRealizadaId" UUID,
    "planejadaEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "realizadaEm" TIMESTAMP(3),

    CONSTRAINT "AplicacaoDinamica_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConteudoPassaporte" (
    "id" UUID NOT NULL,
    "categoria" "CategoriaPassaporte" NOT NULL,
    "termoBase" TEXT NOT NULL,
    "traducoes" JSONB,

    CONSTRAINT "ConteudoPassaporte_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConquistaPassaporte" (
    "id" UUID NOT NULL,
    "alunoId" UUID NOT NULL,
    "conteudoId" UUID NOT NULL,
    "aulaId" UUID NOT NULL,
    "recebidoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ConquistaPassaporte_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_authUserId_key" ON "Usuario"("authUserId");

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_email_key" ON "Usuario"("email");

-- CreateIndex
CREATE INDEX "Aula_dataInicio_idx" ON "Aula"("dataInicio");

-- CreateIndex
CREATE UNIQUE INDEX "Aula_turmaId_dataInicio_key" ON "Aula"("turmaId", "dataInicio");

-- CreateIndex
CREATE INDEX "Presenca_alunoId_situacao_idx" ON "Presenca"("alunoId", "situacao");

-- CreateIndex
CREATE UNIQUE INDEX "Presenca_aulaId_alunoId_key" ON "Presenca"("aulaId", "alunoId");

-- CreateIndex
CREATE INDEX "AvaliacaoPMA_alunoId_dataAvaliacao_idx" ON "AvaliacaoPMA"("alunoId", "dataAvaliacao");

-- CreateIndex
CREATE UNIQUE INDEX "AvaliacaoPMA_alunoId_competencia_moduloNome_key" ON "AvaliacaoPMA"("alunoId", "competencia", "moduloNome");

-- CreateIndex
CREATE UNIQUE INDEX "ModuloCurricular_numero_key" ON "ModuloCurricular"("numero");

-- CreateIndex
CREATE UNIQUE INDEX "MissaoSemanal_moduloId_numero_key" ON "MissaoSemanal"("moduloId", "numero");

-- CreateIndex
CREATE UNIQUE INDEX "CasaHabilidade_programa_numero_key" ON "CasaHabilidade"("programa", "numero");

-- CreateIndex
CREATE INDEX "AplicacaoDinamica_turmaId_periodoLetivo_situacao_idx" ON "AplicacaoDinamica"("turmaId", "periodoLetivo", "situacao");

-- CreateIndex
CREATE INDEX "AplicacaoDinamica_dinamicaId_situacao_realizadaEm_idx" ON "AplicacaoDinamica"("dinamicaId", "situacao", "realizadaEm");

-- CreateIndex
CREATE UNIQUE INDEX "ConquistaPassaporte_alunoId_conteudoId_aulaId_key" ON "ConquistaPassaporte"("alunoId", "conteudoId", "aulaId");

-- AddForeignKey
ALTER TABLE "VinculoResponsavel" ADD CONSTRAINT "VinculoResponsavel_responsavelId_fkey" FOREIGN KEY ("responsavelId") REFERENCES "Usuario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VinculoResponsavel" ADD CONSTRAINT "VinculoResponsavel_alunoId_fkey" FOREIGN KEY ("alunoId") REFERENCES "Aluno"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Turma" ADD CONSTRAINT "Turma_missaoAtualId_fkey" FOREIGN KEY ("missaoAtualId") REFERENCES "MissaoSemanal"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProfessorTurma" ADD CONSTRAINT "ProfessorTurma_professorId_fkey" FOREIGN KEY ("professorId") REFERENCES "Usuario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProfessorTurma" ADD CONSTRAINT "ProfessorTurma_turmaId_fkey" FOREIGN KEY ("turmaId") REFERENCES "Turma"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Matricula" ADD CONSTRAINT "Matricula_alunoId_fkey" FOREIGN KEY ("alunoId") REFERENCES "Aluno"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Matricula" ADD CONSTRAINT "Matricula_turmaId_fkey" FOREIGN KEY ("turmaId") REFERENCES "Turma"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Aula" ADD CONSTRAINT "Aula_turmaId_fkey" FOREIGN KEY ("turmaId") REFERENCES "Turma"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Aula" ADD CONSTRAINT "Aula_missaoId_fkey" FOREIGN KEY ("missaoId") REFERENCES "MissaoSemanal"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Aula" ADD CONSTRAINT "Aula_conteudoDiaId_fkey" FOREIGN KEY ("conteudoDiaId") REFERENCES "ConteudoPassaporte"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Presenca" ADD CONSTRAINT "Presenca_aulaId_fkey" FOREIGN KEY ("aulaId") REFERENCES "Aula"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Presenca" ADD CONSTRAINT "Presenca_alunoId_fkey" FOREIGN KEY ("alunoId") REFERENCES "Aluno"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Presenca" ADD CONSTRAINT "Presenca_registradaPorId_fkey" FOREIGN KEY ("registradaPorId") REFERENCES "Usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AvaliacaoPMA" ADD CONSTRAINT "AvaliacaoPMA_alunoId_fkey" FOREIGN KEY ("alunoId") REFERENCES "Aluno"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AvaliacaoPMA" ADD CONSTRAINT "AvaliacaoPMA_avaliadorId_fkey" FOREIGN KEY ("avaliadorId") REFERENCES "Usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MissaoSemanal" ADD CONSTRAINT "MissaoSemanal_moduloId_fkey" FOREIGN KEY ("moduloId") REFERENCES "ModuloCurricular"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AulaHabilidade" ADD CONSTRAINT "AulaHabilidade_aulaId_fkey" FOREIGN KEY ("aulaId") REFERENCES "Aula"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AulaHabilidade" ADD CONSTRAINT "AulaHabilidade_casaId_fkey" FOREIGN KEY ("casaId") REFERENCES "CasaHabilidade"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DinamicaHabilidade" ADD CONSTRAINT "DinamicaHabilidade_dinamicaId_fkey" FOREIGN KEY ("dinamicaId") REFERENCES "Dinamica"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DinamicaHabilidade" ADD CONSTRAINT "DinamicaHabilidade_casaId_fkey" FOREIGN KEY ("casaId") REFERENCES "CasaHabilidade"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AplicacaoDinamica" ADD CONSTRAINT "AplicacaoDinamica_turmaId_fkey" FOREIGN KEY ("turmaId") REFERENCES "Turma"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AplicacaoDinamica" ADD CONSTRAINT "AplicacaoDinamica_missaoId_fkey" FOREIGN KEY ("missaoId") REFERENCES "MissaoSemanal"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AplicacaoDinamica" ADD CONSTRAINT "AplicacaoDinamica_dinamicaId_fkey" FOREIGN KEY ("dinamicaId") REFERENCES "Dinamica"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AplicacaoDinamica" ADD CONSTRAINT "AplicacaoDinamica_aulaRealizadaId_fkey" FOREIGN KEY ("aulaRealizadaId") REFERENCES "Aula"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConquistaPassaporte" ADD CONSTRAINT "ConquistaPassaporte_alunoId_fkey" FOREIGN KEY ("alunoId") REFERENCES "Aluno"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConquistaPassaporte" ADD CONSTRAINT "ConquistaPassaporte_conteudoId_fkey" FOREIGN KEY ("conteudoId") REFERENCES "ConteudoPassaporte"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConquistaPassaporte" ADD CONSTRAINT "ConquistaPassaporte_aulaId_fkey" FOREIGN KEY ("aulaId") REFERENCES "Aula"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
