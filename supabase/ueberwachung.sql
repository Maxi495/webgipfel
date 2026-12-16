-- =====================================================================
-- Überwachung: Fehler-Meldungen bündeln und Supabase wach halten
-- (Phase 5, 16.12.2026; Anleitung: supabase/LIESMICH.md, Abschnitt „Überwachung“,
--  ausführlich: Neuaufbau/Ueberwachung.md)
--
-- Was die Datei tut:
--   - Tabelle ueberwachung_fehler: zählt Fehler der Serverfunktionen je Tag,
--     Funktion und Art (fester Code wie "mail-resend-500"). Keine Angaben zu
--     Personen, keine Inhalte. Zeilen älter als 30 Tage löschen die Funktionen
--     unten selbst.
--   - Tabelle ueberwachung_stand: eine einzige Zeile mit der Zeit des letzten
--     täglichen Aufrufs und dem zuletzt benutzten Mail-Fenster.
--   - Funktionen für die Serverfunktionen (nur mit dem Server-Schlüssel):
--       ueberwachung_fehler_melden(funktion, art, anzahl)  zählt einen Fehler und
--         sagt, ob jetzt eine Mail hinausgehen darf (höchstens eine je
--         Acht-Stunden-Fenster: 0–8, 8–16, 16–24 Uhr deutscher Zeit)
--       ueberwachung_wach()     täglicher Aufruf von api/wach.js: merkt sich die
--         Zeit und gibt offene Fehler für eine Sammelmail frei
--       ueberwachung_pruefen()  nur { in_ordnung: true|false } (letzter täglicher
--         Aufruf jünger als 50 Stunden) für den Prüfdienst
--
-- Wann: vor dem Live-Gang, jederzeit; die heutige Live-Seite (Branch main) benutzt
--   nichts davon und merkt nichts. Danach rechte-nachschaerfen.sql noch einmal.
-- Mehrfach ausführbar. Legt nur Neues an, ändert und löscht nichts Vorhandenes.
-- Rückweg (nur bei Bedarf, von Hand):
--   drop function if exists public.ueberwachung_fehler_melden(text, text, integer),
--     public.ueberwachung_wach(), public.ueberwachung_pruefen(),
--     public.ueberwachung_einsammeln(), public.ueberwachung_fenster();
--   drop table if exists public.ueberwachung_fehler, public.ueberwachung_stand;
-- =====================================================================

create table if not exists public.ueberwachung_fehler (
  tag       date        not null,
  funktion  text        not null check (funktion in ('kontakt', 'anmelden', 'frage', 'wach')),
  art       text        not null check (art ~ '^[a-z0-9_-]{1,60}$'),
  anzahl    integer     not null default 0 check (anzahl >= 0),
  gemeldet  integer     not null default 0 check (gemeldet >= 0),
  erstes    timestamptz not null default now(),
  letztes   timestamptz not null default now(),
  primary key (tag, funktion, art)
);

create table if not exists public.ueberwachung_stand (
  id            smallint    primary key default 1 check (id = 1),
  letzter_lauf  timestamptz,
  mail_fenster  text
);
insert into public.ueberwachung_stand (id) values (1) on conflict (id) do nothing;

-- Fenster in deutscher Zeit, z. B. "2026-12-16/1" (gleiche Schreibweise wie api/_meldung.js)
create or replace function public.ueberwachung_fenster()
returns text
language sql
stable
set search_path = ''
as $$
  select to_char(now() at time zone 'Europe/Berlin', 'YYYY-MM-DD') || '/'
      || (extract(hour from now() at time zone 'Europe/Berlin')::int / 8)::text
$$;

-- Offene Fehler einsammeln, wenn im aktuellen Fenster noch keine Mail hinausging.
-- Die Zeilensperre auf ueberwachung_stand sorgt dafür, dass bei gleichzeitigen
-- Aufrufen nur einer die Mail bekommt.
create or replace function public.ueberwachung_einsammeln()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_fenster text := public.ueberwachung_fenster();
  v_alt     text;
  v_fehler  jsonb;
begin
  insert into public.ueberwachung_stand (id) values (1) on conflict (id) do nothing;
  select mail_fenster into v_alt from public.ueberwachung_stand where id = 1 for update;
  if v_alt is not distinct from v_fenster then
    return jsonb_build_object('senden', false);
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
           'funktion', funktion, 'art', art, 'anzahl', anzahl - gemeldet,
           'erstes', erstes, 'letztes', letztes) order by letztes), '[]'::jsonb)
    into v_fehler
    from public.ueberwachung_fehler
   where anzahl > gemeldet;
  if jsonb_array_length(v_fehler) = 0 then
    return jsonb_build_object('senden', false);
  end if;

  update public.ueberwachung_fehler set gemeldet = anzahl where anzahl > gemeldet;
  update public.ueberwachung_stand set mail_fenster = v_fenster where id = 1;
  return jsonb_build_object('senden', true, 'fenster', v_fenster, 'fehler', v_fehler);
end;
$$;

create or replace function public.ueberwachung_fehler_melden(p_funktion text, p_art text, p_anzahl integer default 1)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_tag date := (now() at time zone 'Europe/Berlin')::date;
begin
  if p_funktion is null or p_funktion not in ('kontakt', 'anmelden', 'frage', 'wach')
     or p_art is null or p_art !~ '^[a-z0-9_-]{1,60}$' then
    return jsonb_build_object('senden', false, 'ungueltig', true);
  end if;

  insert into public.ueberwachung_fehler as f (tag, funktion, art, anzahl)
  values (v_tag, p_funktion, p_art, least(greatest(coalesce(p_anzahl, 1), 1), 10000))
  on conflict (tag, funktion, art) do update
     set anzahl  = least(f.anzahl + excluded.anzahl, 1000000),
         letztes = now();

  delete from public.ueberwachung_fehler where tag < v_tag - 30;
  return public.ueberwachung_einsammeln();
end;
$$;

create or replace function public.ueberwachung_wach()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.ueberwachung_stand (id, letzter_lauf) values (1, now())
  on conflict (id) do update set letzter_lauf = now();
  delete from public.ueberwachung_fehler where tag < (now() at time zone 'Europe/Berlin')::date - 30;
  return public.ueberwachung_einsammeln() || jsonb_build_object('ok', true);
end;
$$;

create or replace function public.ueberwachung_pruefen()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object('in_ordnung', coalesce(
    (select letzter_lauf > now() - interval '50 hours' from public.ueberwachung_stand where id = 1), false))
$$;

-- Zugriff nur über den Server (service_role), nie von außen
alter table public.ueberwachung_fehler enable row level security;
alter table public.ueberwachung_stand  enable row level security;
revoke all on table public.ueberwachung_fehler from anon, authenticated;
revoke all on table public.ueberwachung_stand  from anon, authenticated;

-- Hilfsfunktionen: nur innerhalb der Funktionen unten, auch nicht für den Server direkt
revoke all on function public.ueberwachung_fenster()                            from public, anon, authenticated, service_role;
revoke all on function public.ueberwachung_einsammeln()                         from public, anon, authenticated, service_role;
revoke all on function public.ueberwachung_fehler_melden(text, text, integer)   from public, anon, authenticated;
revoke all on function public.ueberwachung_wach()                               from public, anon, authenticated;
revoke all on function public.ueberwachung_pruefen()                            from public, anon, authenticated;

grant usage on schema public to service_role;
grant select on table public.ueberwachung_fehler to service_role;
grant select on table public.ueberwachung_stand  to service_role;
-- Schreiben nur über die Funktionen oben (security definer); direkt darf service_role nur lesen
revoke insert, update, delete, truncate on table public.ueberwachung_fehler, public.ueberwachung_stand from service_role;
grant execute on function public.ueberwachung_fehler_melden(text, text, integer) to service_role;
grant execute on function public.ueberwachung_wach()                             to service_role;
grant execute on function public.ueberwachung_pruefen()                          to service_role;
