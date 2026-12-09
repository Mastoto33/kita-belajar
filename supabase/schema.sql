-- Kita Belajar — table de synchronisation de la progression.
-- À coller dans Supabase › SQL Editor › New query, puis « Run ».
-- Peut être ajoutée au même projet Supabase que ZCENE : elle n'interfère pas avec ses tables.

create table if not exists public.learn_state (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.learn_state enable row level security;

drop policy if exists "kb lire mes données" on public.learn_state;
drop policy if exists "kb créer mes données" on public.learn_state;
drop policy if exists "kb modifier mes données" on public.learn_state;
drop policy if exists "kb supprimer mes données" on public.learn_state;
create policy "kb lire mes données"      on public.learn_state for select using (auth.uid() = user_id);
create policy "kb créer mes données"     on public.learn_state for insert with check (auth.uid() = user_id);
create policy "kb modifier mes données"  on public.learn_state for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "kb supprimer mes données" on public.learn_state for delete using (auth.uid() = user_id);

grant usage on schema public to authenticated;
grant select, insert, update, delete on public.learn_state to authenticated;
