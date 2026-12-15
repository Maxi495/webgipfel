-- =====================================================================
-- KI-Assistent: Gedächtnis, Klick zum Erstgespräch, Löschung nach 12 Monaten
-- ---------------------------------------------------------------------
-- Ergänzt supabase/schema.sql (muss vorher gelaufen sein). Anleitung:
-- supabase/LIESMICH-assistent.md
--
-- Was diese Datei tut:
--   1. Neue Spalten an der Protokolltabelle „anfragen“ (alle freiwillig,
--      ohne Pflicht, ohne Umbenennung):
--        gespraech       zufällige Kennung eines Gesprächs (Folgefragen
--                        tragen dieselbe), keine persönliche Angabe
--        schritt         die wievielte Frage im Gespräch (1 = erste Frage)
--        kennung         zufällige Kennung dieser Zeile; mit ihr meldet die
--                        Seite den Klick auf „Kostenloses Erstgespräch“
--        zur_anfrage_am  Zeitpunkt dieses Klicks (leer = kein Klick)
--   2. Die Sicht „fragen_uebersicht“ bekommt diese Spalten hinten dazu.
--      Die bisherigen Spalten bleiben gleich und in derselben Reihenfolge.
--   3. Funktion assistent_aufraeumen(): löscht alle Fragen und Antworten,
--      die älter als 12 Monate sind:
--        anfragen   nach erstellt_am
--        antworten  nach zuletzt_gefragt (Datum der letzten Frage) oder erstellt_am
--                   (seit Korrektur Phase 4: kein Wortlaut bleibt länger als 12 Monate)
--   4. Tägliche Ausführung um 3:17 Uhr (UTC) mit der Erweiterung pg_cron,
--      sofern das Supabase-Projekt sie anbietet.
--
-- Abwärtsverträglich mit dem Code auf main: Die heutige api/frage.js
-- schreibt die neuen Spalten nicht und liest sie nicht; sie bleiben bei
-- ihren Zeilen leer. Nichts wird umbenannt oder gelöscht (außer den
-- Zeilen, die älter als 12 Monate sind). Mehrfach ausführbar.
-- =====================================================================

-- 1. Neue Spalten ---------------------------------------------------------
alter table public.anfragen add column if not exists gespraech      uuid;
alter table public.anfragen add column if not exists schritt        smallint;
alter table public.anfragen add column if not exists kennung        uuid;
alter table public.anfragen add column if not exists zur_anfrage_am timestamptz;

comment on column public.anfragen.gespraech      is 'Zufällige Kennung des Gesprächs; Folgefragen tragen dieselbe. Keine persönliche Angabe.';
comment on column public.anfragen.schritt        is 'Die wievielte Frage im Gespräch (1 = erste Frage, nur diese nutzt den Zwischenspeicher).';
comment on column public.anfragen.kennung        is 'Zufällige Kennung der Zeile, mit der die Seite den Klick zum Erstgespräch meldet.';
comment on column public.anfragen.zur_anfrage_am is 'Wann unter dieser Antwort „Kostenloses Erstgespräch“ geklickt wurde (leer: kein Klick).';

create unique index if not exists anfragen_kennung_idx   on public.anfragen (kennung);
create index        if not exists anfragen_gespraech_idx on public.anfragen (gespraech);
create index        if not exists antworten_zuletzt_gefragt_idx on public.antworten (zuletzt_gefragt);

-- 2. Sicht für das Dashboard, neue Spalten hinten ---------------------------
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
       a.antwort_id,
       a.gespraech,
       a.schritt,
       a.zur_anfrage_am
  from public.anfragen a
  left join public.antworten c on c.id = a.antwort_id
 order by a.erstellt_am desc;

revoke all on table public.fragen_uebersicht from anon, authenticated;
grant select on table public.fragen_uebersicht to service_role;

-- 3. Löschung nach 12 Monaten ------------------------------------------------
-- Erst das Protokoll, dann der Zwischenspeicher. Verweist eine jüngere
-- Protokollzeile noch auf eine gelöschte Antwort, wird ihr Verweis leer
-- (on delete set null in schema.sql); die Zeile selbst bleibt.
create or replace function public.assistent_aufraeumen()
returns table (anfragen_geloescht integer, antworten_geloescht integer)
language plpgsql
security invoker
set search_path = public
as $$
declare
  grenze timestamptz := now() - interval '12 months';
begin
  delete from public.anfragen where erstellt_am < grenze;
  get diagnostics anfragen_geloescht = row_count;
  -- auch nach erstellt_am: Sonst bliebe der Wortlaut einer oft gestellten Frage länger als 12 Monate stehen
  delete from public.antworten where zuletzt_gefragt < grenze or erstellt_am < grenze;
  get diagnostics antworten_geloescht = row_count;
  return next;
end;
$$;

comment on function public.assistent_aufraeumen() is 'Löscht Fragen und Antworten des KI-Assistenten, die älter als 12 Monate sind (anfragen nach erstellt_am, antworten nach zuletzt_gefragt oder erstellt_am).';

-- Nur die Datenbank selbst (pg_cron, SQL-Editor) ruft die Funktion auf,
-- nicht die Seite und nicht der öffentliche Schlüssel.
revoke all on function public.assistent_aufraeumen() from public, anon, authenticated;

-- 4. Täglich ausführen (pg_cron) -------------------------------------------
-- cron.schedule mit Namen ersetzt einen vorhandenen Auftrag gleichen Namens,
-- mehrfaches Ausführen legt also keinen zweiten an.
do $$
begin
  if exists (select 1 from pg_available_extensions where name = 'pg_cron') then
    create extension if not exists pg_cron with schema pg_catalog;
    perform cron.schedule('assistent-aufraeumen', '17 3 * * *', 'select public.assistent_aufraeumen()');
    raise notice 'Löschung nach 12 Monaten ist eingeplant: täglich 3:17 Uhr (UTC), Auftrag „assistent-aufraeumen“.';
  else
    raise notice 'pg_cron ist in diesem Projekt nicht verfügbar. Die Löschung muss anders angestoßen werden (siehe LIESMICH-assistent.md).';
  end if;
end;
$$;
