# Ducks BJJ — Supabase Fase 1 (reconstruída, 04/11/2026)

Este pacote substitui o patch anterior que não estava mais disponível para baixar. Ele **não é uma cópia byte a byte** do arquivo perdido. Contém base equivalente: login único, convite administrativo, rotas autenticadas, primeiro fluxo real de missão da turma, chamada e PMA, e consulta da família. Outros módulos (carimbos/dinâmicas/fotos/graduação) continuam demonstrativos.

## Regra de segurança

**Não utilizar nomes, fotos ou notas reais de crianças nesta fase.** Testar apenas com pessoas e alunos fictícios. A `master` e o protótipo público continuam inalterados; novas telas autenticadas ficam em `/area/...`.

- Usuário comum **não** pode se cadastrar: convites só pela página administrativa.
- Login e cookies: Supabase Auth com `@supabase/ssr`.
- Permissões são verificadas **no servidor** (`Usuario.authUserId`, `ativo`, `papel`, `ProfessorTurma` e `VinculoResponsavel`). Nunca confiar em `user_metadata` editável para permissões.
- Prisma conecta diretamente à base PostgreSQL com credenciais armazenadas **somente no servidor**.
- Chave secreta do Supabase (`sb_secret_...`) é usada apenas em ações de servidor para convite. **Nunca** usar `NEXT_PUBLIC_` nela.
- Restringir as tabelas `public` com o script `supabase/fechar_acesso_direto.sql` antes de trabalhar com dados reais. Auditar RLS e validar o acesso com contas de diferentes perfis.
- O cálculo do PMA permanece como estava: média de Atenção, Disciplina, Respeito; PMA Geral = média da parte comportamental e técnica. Não muda a metodologia sem decisão da academia.

## 1. Aplicar o patch

Parta da `master` após Merge #5 (`ac4cc82`). Crie uma branch própria e aplique o patch. Só continue se `git apply --check` passar. **Não execute a migração em produção.**

## 2. Instalar dependências

```bash
npm install
npm run db:generate
npm run db:validate
npm run test:logic
npm run lint
```

O pacote atualiza `package.json` para Prisma 6, `@supabase/ssr` e `@supabase/supabase-js`. O `package-lock.json` **não acompanha** este patch reconstruído; o `npm install` gera/atualiza o lockfile e ele precisa ser commitado junto com a branch. Use Node.js >= 22.

## 3. Credenciais sem expor segredos

Copie `.env.example` para `.env.local` e preencha:

- `NEXT_PUBLIC_SUPABASE_URL`: URL do projeto, pública;
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: chave publicável do projeto;
- `SUPABASE_SECRET_KEY`: **chave secreta**, apenas servidor, usada nos convites;
- `DATABASE_URL`: connection string Postgres obtida em Supabase > Connect; prefira o pooler adequado para seu ambiente e conexão Prisma;
- `NEXT_PUBLIC_SITE_URL=http://localhost:3000` para testes locais.

Não coloque `.env.local`, credenciais ou senhas nos commits ou nesta conversa.

## 4. Criar tabelas em desenvolvimento

Verifique que está apontando para **ducks-bjj-portal-dev**, projeto `xucivzboxsfutyewacsu`, e não para um banco antigo.

```bash
npm run db:validate
npm run db:migrate -- --name inicial_ducks
npm run db:seed-curriculo
```

Antes de testar perfis, execute `supabase/fechar_acesso_direto.sql` no SQL Editor do **projeto de desenvolvimento**, e depois rode o Security Advisor. Este patch não aplica migrações automaticamente.

## 5. Supabase Auth: convite e primeira conta admin

No Supabase Dashboard > Authentication:

- Desative a possibilidade de cadastro público (em configurações de autenticação / providers, opção de permitir novas inscrições).
- Configure URL do site e Redirect URLs contendo `http://localhost:3000/auth/callback` e a URL de produção futura.
- Configure envio de e-mails conforme a necessidade de convites; no plano Free os envios podem ser limitados.

A primeira conta administrativa é um processo **separado de bootstrap**: crie um usuário de teste manualmente no Supabase Auth > Users, verifique o e-mail, recupere seu UUID de autenticação e preencha LOCALMENTE `ADMIN_AUTH_USER_ID`, `ADMIN_EMAIL`, `ADMIN_NOME`. Rode:

```bash
node --env-file=.env.local scripts/ativar-admin.mjs
```

O script não cria senha nem envia convites; apenas vincula um usuário já existente ao papel ADMIN no banco. Depois de fazer login, abra `/area/admin` e envie convites aos outros perfis.

## 6. Fluxos para testar (somente dados fictícios)

1. Acesse `/login` e entre com o ADMIN.
2. Em `/area/admin`, crie duas turmas, convide professor e responsável, cadastre um aluno fictício e vincule usuários.
3. Professor entra em `/area/professor`, seleciona a missão, faz chamada e salva PMA.
4. Responsável entra em `/area/familia` e confere somente o aluno vinculado.
5. Um segundo responsável não vinculado **não pode** acessar os dados do primeiro.
6. Um professor sem vínculo de turma **não pode** salvar registros daquela turma.
7. Confira a tentativa de acesso direto à API de dados e rode Security Advisor.

## 7. Limites desta Fase 1

- Não foi possível validar autenticação ponta a ponta ou build completo sem as dependências, chaves e banco configurados localmente.
- As rotas públicas demonstrativas (`/`, `/professor`, etc.) continuam destinadas exclusivamente à prévia, com dados fictícios.
- Fluxo real de carimbo, banco de dinâmicas, foto do aluno e graduação fica para uma próxima etapa.
- O armazenamento real das avaliações usa a versão `provisoria-v1` já existente. Um histórico com versões de regras deve ser preservado se o método mudar.
- A frequência calcula as chamadas reais salvas e não equivale à decisão sobre concessão de graus.

## Atenção

Se a instalação ou compilação apresentar erros de incompatibilidade entre dependências, **não publique**. Envie a mensagem do terminal para corrigirmos antes de fazer PR e Merge. O código reconstruído foi verificado estruturalmente, mas o funcionamento real exige testes no seu Supabase.
