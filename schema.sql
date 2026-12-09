-- Execute no SQL Editor do seu projeto Supabase.
-- O registro é separado por usuário e protegido por Row Level Security.
create table if not exists public.user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_data enable row level security;
revoke all on public.user_data from anon;
grant select, insert, update on public.user_data to authenticated;

drop policy if exists "Usuários podem consultar seus próprios dados" on public.user_data;
drop policy if exists "Usuários podem criar seus próprios dados" on public.user_data;
drop policy if exists "Usuários podem atualizar seus próprios dados" on public.user_data;

create policy "Usuários podem consultar seus próprios dados"
  on public.user_data for select to authenticated
  using (auth.uid() = user_id);

create policy "Usuários podem criar seus próprios dados"
  on public.user_data for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Usuários podem atualizar seus próprios dados"
  on public.user_data for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
