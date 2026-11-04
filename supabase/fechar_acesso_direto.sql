-- EXECUTAR SOMENTE APÓS A PRIMEIRA MIGRAÇÃO PRISMA NO PROJETO DE TESTE.
-- A aplicação acessa estas tabelas exclusivamente via servidor Prisma.
-- Sem GRANT para anon/authenticated, não há Data API direta para dados das crianças.
DO $$
DECLARE t record;
BEGIN
  FOR t IN SELECT tablename FROM pg_tables WHERE schemaname = 'public' LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t.tablename);
  END LOOP;
END $$;

REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon, authenticated;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM anon, authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES FROM anon, authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON SEQUENCES FROM anon, authenticated;

-- NÃO criar policies USING (true). Autorização acontece no servidor.
