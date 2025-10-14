--criar tabelas

create table categorias (
    id uuid constraint pk_categoria primary key constraint df_categorias_id default gen_random_uuid(),
    descricao varchar(100) not null constraint uq_categorias_descricao unique,
    tipo varchar(7) not null constraint chk_categorias_tipo check (tipo in ('receita', 'despesa'))
)
--uuid = universally unique identifier

-- Habilitar RLS - Row Level Security no Supabase

alter table categorias enable row level security;

--política de segurança para permitir que qualquer usuário autenticado possa selecionar categorias

create policy "Permitir que qualquer usuário autenticado possa ler as categorias" on categorias for select using (true);

create policy "Bloquear inserções diretas na tabela categorias" on categorias for all using (false) with check (false);--bloquear inserções diretas na tabela categorias