-- Ritual Desliga — Área de Membros
-- Rodar em: Supabase Dashboard > SQL Editor > New query (cole tudo e Run)
-- Ordem: tabelas -> RLS -> policies -> trigger de perfil -> bucket de áudios

-- 1) Perfil: 1 linha por usuário do Supabase Auth
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  has_access boolean not null default false,
  access_source text, -- 'manual' | 'codigo' | 'ticto_webhook' | 'ticto_manual'
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2) Progresso das 7 noites + tabela de sono
create table if not exists public.progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  night_id int not null check (night_id between 0 and 7),
  -- 0 = Comece Aqui, 1..7 = Noites
  completed boolean not null default false,
  checklist jsonb not null default '[]'::jsonb,
  sleep_hours numeric,
  sleep_quality int check (sleep_quality between 1 and 5),
  wake_energy int check (wake_energy between 1 and 5),
  notes text,
  updated_at timestamptz not null default now(),
  unique (user_id, night_id)
);

-- 3) Códigos de acesso (opcional — liberação manual por código)
create table if not exists public.access_codes (
  code text primary key,
  used_by uuid references auth.users(id),
  used_at timestamptz,
  created_at timestamptz not null default now()
);

-- 3b) Produtos do ecossistema já comprados por cada usuário.
-- product_id: 'ritual-desliga' não vai aqui (usa profiles.has_access);
-- os demais são os ids de ECOSYSTEM_PRODUCTS em lib/content.ts:
-- 'pack-7-chas' | 'pack-blends' | 'rotina-21-dias'.
-- Só o servidor (service_role, via webhook da Ticto) insere aqui.
-- O cliente só lê as próprias linhas — é isso que tira o cadeado na grade.
create table if not exists public.user_products (
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null,
  source text, -- 'ticto_webhook' | 'ticto_manual' | 'codigo'
  purchased_at timestamptz not null default now(),
  primary key (user_id, product_id)
);

-- 3c) Compras aprovadas de quem ainda não criou a conta na área.
-- O webhook grava aqui quando não encontra o usuário pelo e-mail; quando a
-- conta for criada, o dono libera manualmente (ou o webhook da próxima
-- compra do mesmo e-mail encontra o usuário e libera). Não apague sem
-- conferir: é a prova de quem pagou e ainda não recebeu o acesso.
create table if not exists public.pending_purchases (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  product_id text not null,
  source text,
  payload jsonb,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.progress enable row level security;
alter table public.access_codes enable row level security;
alter table public.user_products enable row level security;
alter table public.pending_purchases enable row level security;

-- user_products: cada usuário só lê as próprias linhas. Sem policy de
-- insert/update/delete para o cliente = só o servidor insere (webhook).
drop policy if exists "user_products_select_own" on public.user_products;
create policy "user_products_select_own" on public.user_products
  for select using (auth.uid() = user_id);

-- pending_purchases: ninguém lê/escreve pelo cliente; só o servidor.

-- Perfis: cada um só lê/edita o próprio. Leitura de has_access é do próprio usuário.
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);
drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);
drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = id);

-- Progresso: só o dono
drop policy if exists "progress_select_own" on public.progress;
create policy "progress_select_own" on public.progress
  for select using (auth.uid() = user_id);
drop policy if exists "progress_insert_own" on public.progress;
create policy "progress_insert_own" on public.progress
  for insert with check (auth.uid() = user_id);
drop policy if exists "progress_update_own" on public.progress;
create policy "progress_update_own" on public.progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "progress_delete_own" on public.progress;
create policy "progress_delete_own" on public.progress
  for delete using (auth.uid() = user_id);

-- Códigos: ninguém lê pelo cliente; só o servidor (service_role) usa.
-- Sem policy de select para anon/authenticated = bloqueado no cliente. Correto.

-- 4) Criar perfil automaticamente quando um usuário se cadastra no Auth
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, email, full_name, has_access)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name',''), false)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 5) Storage: bucket privado para os áudios guiados (5 min por noite)
-- Criar pelo Dashboard > Storage > New bucket: nome "audios", Private.
-- Depois, rodar: arquivos em audios/noite-1.mp3 ... noite-7.mp3 e comece-aqui.mp3
-- Acesso via signed URL no servidor, ou via policy abaixo (só quem tem has_access).
-- Policy de Storage (rodar depois de criar o bucket):
-- create policy "audios_read_access" on storage.objects
--   for select using (bucket_id = 'audios' and exists (
--     select 1 from public.profiles p where p.id = auth.uid() and p.has_access = true));
