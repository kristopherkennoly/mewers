-- Mewers — programas novos (Mandíbula, Testosterona, etc.)
-- Rodar UMA vez em: Supabase Dashboard > SQL Editor > New query > Run.
-- Pode rodar de novo sem estragar nada.

-- 1) Progresso dos programas novos (o Ritual continua na tabela progress).
create table if not exists public.program_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  program_id text not null,       -- id em lib/programas.ts (ex.: 'mandibula-21')
  module_n int not null check (module_n >= 0), -- índice da etapa
  completed boolean not null default false,
  checklist jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, program_id, module_n)
);

alter table public.program_progress enable row level security;

drop policy if exists "program_progress_select_own" on public.program_progress;
create policy "program_progress_select_own" on public.program_progress
  for select using (auth.uid() = user_id);
drop policy if exists "program_progress_insert_own" on public.program_progress;
create policy "program_progress_insert_own" on public.program_progress
  for insert with check (auth.uid() = user_id);
drop policy if exists "program_progress_update_own" on public.program_progress;
create policy "program_progress_update_own" on public.program_progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 2) Quem já comprou o Ritual antes (has_access) ganha a linha
--    'ritual-desliga' em user_products. O app já trata esses casos mesmo
--    sem isto, mas assim fica tudo num lugar só.
insert into public.user_products (user_id, product_id, source)
select id, 'ritual-desliga', 'migracao'
from public.profiles
where has_access = true and coalesce(access_source, '') <> 'produto'
on conflict (user_id, product_id) do nothing;
