-- Semilla de la campaña de las guías en PDF. NO se aplica sola: correr a mano en el
-- editor SQL de Supabase DESPUÉS de migrations/011_campaigns.sql.
--
-- Crea la rutina plantilla «Plan 4 semanas · Laboratorio del Fitness» (nivel Empiezo,
-- sin asignar a nadie, en la carpeta «Guías») y la campaña `guia-casa`.
-- Enlace para el QR: https://fitra-co.vercel.app/onboarding?campana=guia-casa
--
-- Si se corre dos veces no duplica nada: busca la plantilla por nombre y la campaña por código.

do $$
declare
  v_trainer uuid;
  v_tpl     uuid;
  v_reps    jsonb := '[{"reps": 10, "weight": 0, "rest_sec": 60, "set_type": "normal"},
                       {"reps": 10, "weight": 0, "rest_sec": 60, "set_type": "normal"},
                       {"reps": 10, "weight": 0, "rest_sec": 60, "set_type": "normal"}]';
begin
  select id into v_trainer from public.users
    where email = 'topero2008@gmail.com' and role = 'trainer';
  if v_trainer is null then
    raise exception 'No encontré el entrenador topero2008@gmail.com';
  end if;

  select id into v_tpl from public.routines
    where trainer_id = v_trainer and client_id is null
      and name = 'Plan 4 semanas · Laboratorio del Fitness';

  if v_tpl is null then
    insert into public.routines
      (trainer_id, client_id, created_by, source, name, notes, days_of_week, duration_days, folder)
    values
      (v_trainer, null, v_trainer, 'trainer',
       'Plan 4 semanas · Laboratorio del Fitness',
       'Nivel Empiezo. 3 series de 8-12 repeticiones (plancha: 20-40 s). Cuando completes 12 limpias en todas las series, pasa a la variante más difícil de la guía.',
       '{1,3,5}', 28, 'Guías')
    returning id into v_tpl;

    insert into public.routine_exercises (routine_id, exercise_id, order_index, target_sets, notes) values
      (v_tpl, '5db1718e-5335-4b34-84ee-21202e99924e', 0, v_reps, '8-12 repeticiones. Baja controlado, pausa 1 s abajo.'),           -- Sentadilla con peso corporal
      (v_tpl, '9abd0d17-6e91-4ca4-9b84-768056ca3bd9', 1, v_reps, '8-12 repeticiones. Si no llegas a 8, apoya las rodillas.'),       -- Flexión
      (v_tpl, 'dc5af489-e8b2-42f9-97d6-e679af73feed', 2, v_reps, '8-12 repeticiones. Aprieta glúteos 1 s arriba.'),                  -- Puente de glúteos, bajo en el suelo
      (v_tpl, '82060744-1452-4141-9c11-58938b696017', 3, v_reps, '8-12 repeticiones bajo una mesa firme o barra baja.'),            -- Remo invertido
      (v_tpl, '36fa3d3b-b408-432a-991c-ba602a4af486', 4,
       '[{"reps": 1, "weight": 0, "rest_sec": 60, "set_type": "normal"},
         {"reps": 1, "weight": 0, "rest_sec": 60, "set_type": "normal"},
         {"reps": 1, "weight": 0, "rest_sec": 60, "set_type": "normal"}]',
       'Mantén 20-40 segundos por serie (cuenta 1 repetición = 1 serie sostenida).');                                           -- Plancha completa (no hay plancha por tiempo en la biblioteca)
  end if;

  insert into public.campaigns (code, trainer_id, template_routine_id, active)
    values ('guia-casa', v_trainer, v_tpl, true)
    on conflict (code) do update set template_routine_id = excluded.template_routine_id;
end $$;

-- Comprobación
select c.code, c.active, c.uses, r.name, count(re.*) as ejercicios
from public.campaigns c
join public.routines r on r.id = c.template_routine_id
left join public.routine_exercises re on re.routine_id = r.id
where c.code = 'guia-casa'
group by c.code, c.active, c.uses, r.name;
