-- =====================================================================
-- Supabase-Schema für den KI-Assistenten von webgipfel.com
-- ---------------------------------------------------------------------
-- Einmal im SQL-Editor des Supabase-Projekts ausführen (Dashboard →
-- SQL Editor → New query → einfügen → Run). Die Serverfunktion
-- api/frage.js greift auf diese Tabellen zu, und zwar nur vom Server aus
-- mit dem Service-Role-Schlüssel. Beide Tabellen sind durch Row Level
-- Security ohne Richtlinien gesperrt: Der öffentliche anon-Schlüssel
-- kann nichts lesen und nichts schreiben.
--
-- Was hier liegt:
--   antworten          Zwischenspeicher: eine Zeile je Frage (normalisiert),
--                      Sprache und Stand der Wissensdatei, mit Zähler
--   anfragen           Protokoll: eine Zeile je Anfrage, auch Cache-Treffer
--                      und Fehler
--   antwort_gefragt()  erhöht den Zähler eines Cache-Eintrags
--   fragen_uebersicht  Sicht für den schnellen Blick im Dashboard
--
-- Das Skript lässt sich mehrfach ausführen, ohne Daten zu verlieren.
-- =====================================================================

-- Zwischenspeicher ------------------------------------------------------
create table if not exists public.antworten (
  id                 bigint generated always as identity primary key,
  sprache            text        not null check (sprache in ('de', 'en')),
  frage_normalisiert text        not null,
  frage              text        not null,   -- so, wie sie zuerst gestellt wurde
  antwort            text        not null,
  wissen_hash        text        not null,   -- Stand der Wissensdatei api/_wissen.md
  modell             text,
  gefragt            integer     not null default 1,  -- wie oft diese Frage gestellt wurde
  erstellt_am        timestamptz not null default now(),
  zuletzt_gefragt    timestamptz not null default now(),
  unique (sprache, frage_normalisiert, wissen_hash)
);

comment on table public.antworten is 'Zwischenspeicher des KI-Assistenten: gespeicherte Antworten je Frage, Sprache und Stand der Wissensdatei.';
comment on column public.antworten.gefragt is 'Wie oft diese Frage insgesamt gestellt wurde (erste Frage plus Cache-Treffer).';

-- Protokoll --------------------------------------------------------------
create table if not exists public.anfragen (
  id          bigint generated always as identity primary key,
  erstellt_am timestamptz not null default now(),
  sprache     text        not null check (sprache in ('de', 'en')),
  frage       text        not null,
  antwort     text,                          -- leer, wenn die Antwort fehlgeschlagen ist
  aus_cache   boolean     not null default false,
  antwort_id  bigint      references public.antworten (id) on delete set null,
  wissen_hash text,
  modell      text,
  fehler      text,                          -- z. B. "abgelehnt" oder "technik"
  dauer_ms    integer
);

comment on table public.anfragen is 'Protokoll des KI-Assistenten: jede Anfrage mit Frage, Antwort, Sprache, Datum und Herkunft der Antwort.';

create index if not exists anfragen_erstellt_am_idx on public.anfragen (erstellt_am desc);
create index if not exists anfragen_antwort_id_idx  on public.anfragen (antwort_id);

-- Zähler erhöhen ----------------------------------------------------------
create or replace function public.antwort_gefragt(antwort_id bigint)
returns void
language sql
security invoker
set search_path = public
as $$
  update public.antworten
     set gefragt = gefragt + 1,
         zuletzt_gefragt = now()
   where id = antwort_id;
$$;

-- Sicht für das Dashboard ---------------------------------------------------
-- Vorher löschen (sie enthält keine Daten): Hat supabase/assistent.sql die Sicht schon um Spalten erweitert,
-- könnte „create or replace“ sie sonst nicht wieder verkleinern. Danach assistent.sql noch einmal ausführen.
drop view if exists public.fragen_uebersicht;
create or replace view public.fragen_uebersicht
with (security_invoker = true) as
select a.erstellt_am,
       a.sprache,
       a.frage,
       a.antwort,
       a.aus_cache,
       c.gefragt            as bisher_gestellt,
       a.fehler,
       a.dauer_ms,
       a.antwort_id
  from public.anfragen a
  left join public.antworten c on c.id = a.antwort_id
 order by a.erstellt_am desc;

-- Zugriff sperren -----------------------------------------------------------
-- Row Level Security an, keine Richtlinien: Nur der Service-Role-Schlüssel
-- (umgeht RLS) kommt an die Daten. Zusätzlich werden anon und authenticated
-- alle Rechte entzogen, damit auch ohne RLS nichts offen stünde.
alter table public.antworten enable row level security;
alter table public.anfragen  enable row level security;

revoke all on table public.antworten        from anon, authenticated;
revoke all on table public.anfragen         from anon, authenticated;
revoke all on table public.fragen_uebersicht from anon, authenticated;
revoke all on function public.antwort_gefragt(bigint) from public, anon, authenticated;

-- Die Server-Rolle (Secret key / service_role) bekommt ihre Rechte ausdrücklich.
-- In neuen Supabase-Projekten reichen die Standardrechte dafür nicht aus.
grant usage on schema public to service_role;
grant select, insert, update, delete on table public.antworten to service_role;
grant select, insert, update, delete on table public.anfragen  to service_role;
grant select on table public.fragen_uebersicht to service_role;
-- Nur die eigenen Zähler (nie pauschal alle im Schema: dort können Tabellen anderer Vorhaben liegen)
do $$
declare s text;
begin
  foreach s in array array[pg_get_serial_sequence('public.antworten', 'id'), pg_get_serial_sequence('public.anfragen', 'id')] loop
    if s is not null then execute format('grant usage, select on sequence %s to service_role', s); end if;
  end loop;
end $$;
grant execute on function public.antwort_gefragt(bigint) to service_role;
