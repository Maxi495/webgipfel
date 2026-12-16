-- =====================================================================
-- Zählung der Kontakte auf webgipfel.com (Projekt-Anfrage und Rückruf-Bitte)
-- ---------------------------------------------------------------------
-- Anleitung für Maxi: supabase/LIESMICH-kontakt.md
--
-- Die Serverfunktion api/kontakt.js schreibt nach jeder Anfrage und jeder
-- Rückruf-Bitte eine Zeile in kontakt_zaehlung, und zwar erst, wenn die Mail
-- an webgipfel raus ist. Die Zeile enthält KEINE persönlichen Daten: kein
-- Name, keine E-Mail, keine Telefonnummer, keine Beschreibung, keine IP.
-- Gespeichert werden nur Art, Leistungen, Sprache, Herkunfts-Kennung und die
-- volle Stunde. Die Angaben selbst stehen nur in der Mail an webgipfel.
--
-- Nicht verwechseln: Die Tabelle "anfragen" (supabase/schema.sql) ist das
-- Protokoll des KI-Assistenten und bleibt unberührt.
--
-- Was hier liegt:
--   kontakt_zaehlung          eine Zeile je Kontakt
--   kontakt_je_monat          Sicht: Anzahl je Monat, Art und Sprache
--   kontakt_leistungen_monat  Sicht: wie oft jede Leistung je Monat angekreuzt wurde
--   kontakt_herkunft_monat    Sicht: Kontakte je Monat und Herkunfts-Kennung
--
-- Das Skript lässt sich mehrfach ausführen, ohne Daten zu verlieren. Es legt
-- nur Neues an und ändert nichts an vorhandenen Tabellen. Zugriff hat nur der
-- Server (Service-Role-Schlüssel); anon und authenticated sehen nichts.
-- =====================================================================

-- Tabelle -----------------------------------------------------------------
create table if not exists public.kontakt_zaehlung (
  id                bigint      generated always as identity primary key,
  -- Zeitpunkt, auf die volle Stunde gekürzt: reicht für Auswertungen und
  -- lässt sich schlechter einer einzelnen Mail im Postfach zuordnen
  zeitpunkt         timestamptz not null default date_trunc('hour', now()),
  art               text        not null check (art in ('anfrage', 'rueckruf')),
  -- angekreuzte Leistungen (Kennungen wie auf der Seite); beim Rückruf leer
  leistungen        text[]      not null default '{}'
                    check (leistungen <@ array['webdesign', 'landing-pages', 'onlineshops', 'seo',
                                               'werbeanzeigen', 'ki-loesungen', '3d', 'logo',
                                               'inhalte', 'betreuung', 'unsicher']::text[]),
  sprache           text        not null default 'de' check (sprache in ('de', 'en')),
  -- Herkunfts-Kennung (UTM) aus dem Link, über den jemand kam; sonst leer
  herkunft_source   text        check (herkunft_source   ~ '^[a-z0-9_-]{1,100}$'),
  herkunft_medium   text        check (herkunft_medium   ~ '^[a-z0-9_-]{1,100}$'),
  herkunft_campaign text        check (herkunft_campaign ~ '^[a-z0-9_-]{1,100}$')
);

comment on table  public.kontakt_zaehlung is 'Zählung der Kontakte über die Website (Projekt-Anfrage, Rückruf-Bitte), ohne persönliche Daten. Schreibt nur api/kontakt.js.';
comment on column public.kontakt_zaehlung.zeitpunkt  is 'Zeitpunkt des Kontakts, auf die volle Stunde gekürzt.';
comment on column public.kontakt_zaehlung.art        is 'anfrage = Projekt-Anfrage, rueckruf = Rückruf-Bitte (ohne Nummer).';
comment on column public.kontakt_zaehlung.leistungen is 'Angekreuzte Leistungen als Kennungen (webdesign, seo, … , unsicher); beim Rückruf leer.';
comment on column public.kontakt_zaehlung.sprache    is 'Sprache der Seite, von der der Kontakt kam: de oder en.';
comment on column public.kontakt_zaehlung.herkunft_source   is 'Herkunfts-Kennung utm_source, z. B. instagram; leer, wenn keine da war.';
comment on column public.kontakt_zaehlung.herkunft_medium   is 'Herkunfts-Kennung utm_medium, z. B. social.';
comment on column public.kontakt_zaehlung.herkunft_campaign is 'Herkunfts-Kennung utm_campaign.';

create index if not exists kontakt_zaehlung_zeitpunkt_idx on public.kontakt_zaehlung (zeitpunkt desc);

-- Sichten für den schnellen Blick im Dashboard --------------------------------
create or replace view public.kontakt_je_monat
with (security_invoker = true) as
select date_trunc('month', zeitpunkt)::date as monat,
       art,
       sprache,
       count(*)                            as anzahl
  from public.kontakt_zaehlung
 group by 1, 2, 3
 order by 1 desc, 2, 3;

comment on view public.kontakt_je_monat is 'Kontakte je Monat, Art und Sprache.';

create or replace view public.kontakt_leistungen_monat
with (security_invoker = true) as
select date_trunc('month', z.zeitpunkt)::date as monat,
       l.leistung,
       count(*)                              as anzahl
  from public.kontakt_zaehlung z
 cross join lateral unnest(z.leistungen) as l(leistung)
 where z.art = 'anfrage'
 group by 1, 2
 order by 1 desc, 3 desc, 2;

comment on view public.kontakt_leistungen_monat is 'Wie oft jede Leistung je Monat in einer Projekt-Anfrage angekreuzt wurde.';

create or replace view public.kontakt_herkunft_monat
with (security_invoker = true) as
select date_trunc('month', zeitpunkt)::date      as monat,
       coalesce(herkunft_source, '(ohne)')       as source,
       coalesce(herkunft_medium, '(ohne)')       as medium,
       coalesce(herkunft_campaign, '(ohne)')     as campaign,
       count(*) filter (where art = 'anfrage')   as anfragen,
       count(*) filter (where art = 'rueckruf')  as rueckrufe
  from public.kontakt_zaehlung
 group by 1, 2, 3, 4
 order by 1 desc, 5 desc, 6 desc;

comment on view public.kontakt_herkunft_monat is 'Kontakte je Monat und Herkunfts-Kennung (UTM).';

-- Zugriff sperren -----------------------------------------------------------
-- Row Level Security an, keine Richtlinien: Nur der Service-Role-Schlüssel
-- (umgeht RLS) kommt an die Daten. Zusätzlich werden anon und authenticated
-- alle Rechte entzogen, damit auch ohne RLS nichts offen stünde.
alter table public.kontakt_zaehlung enable row level security;

revoke all on table public.kontakt_zaehlung         from anon, authenticated;
revoke all on table public.kontakt_je_monat         from anon, authenticated;
revoke all on table public.kontakt_leistungen_monat from anon, authenticated;
revoke all on table public.kontakt_herkunft_monat   from anon, authenticated;

-- Die Server-Rolle bekommt nur, was sie braucht: Zeilen anlegen und lesen.
-- Ändern und Löschen bleibt dem Dashboard vorbehalten.
grant usage on schema public to service_role;
grant select, insert on table public.kontakt_zaehlung to service_role;
grant select on table public.kontakt_je_monat         to service_role;
grant select on table public.kontakt_leistungen_monat to service_role;
grant select on table public.kontakt_herkunft_monat   to service_role;
grant usage, select on sequence public.kontakt_zaehlung_id_seq to service_role;
-- Supabase gibt service_role auf neue Tabellen sonst alle Rechte; Ändern und Löschen ausdrücklich nicht
revoke update, delete, truncate on table public.kontakt_zaehlung from service_role;
