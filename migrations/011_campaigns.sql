-- Enlaces de campaña reutilizables (QR de las guías en PDF, bio, etc.).
--
-- Una invitación (`invites`) sirve para UNA sola cuenta. Una campaña sirve para muchas:
-- /onboarding?campana=CODIGO deja a quien se registra como cliente del entrenador dueño
-- de la campaña y le copia la rutina plantilla. Si el código no existe, está inactivo o
-- se agotó, el registro sigue normal (entrenador por defecto, sin rutina) y sin error.
--
-- Todo el canje pasa por redeem_campaign() (SECURITY DEFINER): el navegador no puede
-- leer la rutina plantilla ni escribir en la campaña por su cuenta.
--
-- Se puede correr varias veces sin problema.

create table if not exists public.campaigns (
  id                  uuid primary key default gen_random_uuid(),
  code                text not null unique check (code ~ '^[a-z0-9][a-z0-9-]{1,40}$'),
  trainer_id          uuid not null references public.trainers(user_id) on delete cascade,
  template_routine_id uuid references public.routines(id) on delete set null,
  active              boolean not null default true,
  max_uses            integer check (max_uses is null or max_uses > 0),
  uses                integer not null default 0,
  created_at          timestamptz not null default now()
);

alter table public.clients
  add column if not exists source_campaign text;

alter table public.campaigns enable row level security;

-- Solo el entrenador dueño ve y edita sus campañas. Nadie más lee la tabla directamente:
-- lo único público es saber si un código está activo, con campaign_is_active().
drop policy if exists campaigns_select_own on public.campaigns;
create policy campaigns_select_own on public.campaigns
  for select to authenticated using (trainer_id = auth.uid());

drop policy if exists campaigns_write_own on public.campaigns;
create policy campaigns_write_own on public.campaigns
  for all to authenticated
  using (trainer_id = auth.uid())
  with check (trainer_id = auth.uid());

-- Lectura pública mínima: ¿este código existe, está activo y le quedan usos?
create or replace function public.campaign_is_active(p_code text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.campaigns c
    where c.code = lower(trim(p_code))
      and c.active
      and (c.max_uses is null or c.uses < c.max_uses)
  );
$$;

-- Canje: se llama con la sesión del cliente recién creado, DESPUÉS de insertar su fila
-- en `clients`. Devuelve el id de la rutina copiada, o null si no aplicó (código malo,
-- inactivo, agotado, sin fila de cliente o ya canjeado antes).
create or replace function public.redeem_campaign(p_code text)
returns uuid
language plpgsql
volatile
security definer
set search_path = public
as $$
declare
  v_uid     uuid := auth.uid();
  v_camp    public.campaigns%rowtype;
  v_tpl     public.routines%rowtype;
  v_routine uuid;
begin
  if v_uid is null or p_code is null then
    return null;
  end if;

  -- El cliente tiene que existir y no haber venido ya de otra campaña (idempotente:
  -- un doble clic o un reintento no copia la rutina dos veces ni suma dos usos).
  perform 1 from public.clients
    where user_id = v_uid and source_campaign is null;
  if not found then
    return null;
  end if;

  -- Bloquea la fila para que dos registros simultáneos no se pasen de max_uses.
  select * into v_camp from public.campaigns
    where code = lower(trim(p_code))
    for update;
  if not found
     or not v_camp.active
     or (v_camp.max_uses is not null and v_camp.uses >= v_camp.max_uses) then
    return null;
  end if;

  update public.clients
    set trainer_id = v_camp.trainer_id,
        source_campaign = v_camp.code
    where user_id = v_uid;

  if v_camp.template_routine_id is not null then
    select * into v_tpl from public.routines where id = v_camp.template_routine_id;
    if found then
      insert into public.routines
        (trainer_id, client_id, created_by, source, name, notes, days_of_week,
         duration_days, auto_renew, folder, assigned_at)
      values
        (v_camp.trainer_id, v_uid, v_camp.trainer_id, 'trainer', v_tpl.name, v_tpl.notes,
         v_tpl.days_of_week, v_tpl.duration_days, coalesce(v_tpl.auto_renew, false),
         null, now())
      returning id into v_routine;

      insert into public.routine_exercises
        (routine_id, exercise_id, order_index, target_sets, notes, superset_group)
      select v_routine, re.exercise_id, re.order_index, re.target_sets, re.notes, re.superset_group
        from public.routine_exercises re
        where re.routine_id = v_tpl.id;
    end if;
  end if;

  update public.campaigns set uses = uses + 1 where id = v_camp.id;
  return v_routine;
end;
$$;

revoke all on function public.redeem_campaign(text) from public, anon;
grant execute on function public.redeem_campaign(text) to authenticated;
grant execute on function public.campaign_is_active(text) to anon, authenticated;
