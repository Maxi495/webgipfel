-- =====================================================================
-- Fragebögen für Kunden („Ihr Projekt" → Fragebogen)
-- ---------------------------------------------------------------------
-- Einmal im SQL-Editor des Supabase-Projekts ausführen (Dashboard →
-- SQL Editor → New query → einfügen → Run). Lässt sich mehrfach
-- ausführen, ohne Daten zu verlieren.
--
-- Zwei Tabellen:
--   fragebogen            ein Fragebogen je Kunde: geheimer Schlüssel, die
--                         Seite selbst (Spalte seite, ganzes HTML) und der
--                         aktuelle Stand aller Antworten (wird beim Ausfüllen
--                         laufend gespeichert)
-- Adresse für den Kunden: https://www.webgipfel.com/kunden/<schluessel>
-- (als ziel im Kundenkonto eintragen). Seite und Schlüssel liegen nur hier,
-- nie im öffentlichen Repository.
--   fragebogen_antworten  jedes abgesendete Thema als eigene Zeile, mit den
--                         Antworten als lesbarem Text (Spalte text)
-- Antworten ansehen: Dashboard → Table Editor → fragebogen_antworten.
-- Geschrieben wird nur über api/fragebogen.js mit dem Service-Role-Schlüssel;
-- Row Level Security ohne Richtlinien sperrt alle anderen Zugriffe.
-- =====================================================================

create table if not exists public.fragebogen (
  kunde           text        primary key,
  name            text        not null default '',
  schluessel      text        not null unique,
  seite           text,
  stand           jsonb       not null default '{}'::jsonb,
  aktualisiert_am timestamptz,
  angelegt_am     timestamptz not null default now()
);

create table if not exists public.fragebogen_antworten (
  id          bigint      generated always as identity primary key,
  kunde       text        not null references public.fragebogen (kunde) on delete cascade,
  thema       text        not null,
  text        text        not null,
  stand       jsonb,
  gesendet_am timestamptz not null default now()
);
alter table public.fragebogen add column if not exists seite text;
create index if not exists fragebogen_antworten_kunde_idx on public.fragebogen_antworten (kunde, gesendet_am desc);

comment on table  public.fragebogen           is 'Ein Fragebogen je Kunde. schluessel steckt in der Fragebogen-Seite; stand ist der zuletzt gespeicherte Stand aller Antworten.';
comment on table  public.fragebogen_antworten is 'Jedes abgesendete Thema eines Fragebogens. Spalte text: die Antworten als lesbarer Text.';

alter table public.fragebogen           enable row level security;
alter table public.fragebogen_antworten enable row level security;
revoke all on table public.fragebogen, public.fragebogen_antworten from anon, authenticated;
grant select, insert, update, delete on table public.fragebogen, public.fragebogen_antworten to service_role;
grant usage, select on all sequences in schema public to service_role;

-- Neuen Fragebogen anlegen (Schlüssel zufällig erzeugen und nur in die
-- Fragebogen-Seite eintragen, nie ins öffentliche Repository):
--   insert into public.fragebogen (kunde, name, schluessel, seite)
--   values ('<kunde>', '<Name>', '<zufälliger Schlüssel, 20 bis 80 Zeichen>',
--           $seite$<ganzes HTML des Fragebogens>$seite$);

-- ---------------------------------------------------------------------
-- Übersicht: jede Frage mit Antwort als eigene Zeile (Stand 23.12.2026)
-- Der Fragebogen schickt beim Absenden je Frage {nr, frage, antwort,
-- status} mit (Spalte zeilen). Die Ansicht zeigt davon die zuletzt
-- abgesendete Fassung jedes Themas.
-- Ansehen: Table Editor → fragebogen_uebersicht (oben nach kunde filtern).
-- ---------------------------------------------------------------------
alter table public.fragebogen_antworten add column if not exists thema_nr int;
alter table public.fragebogen_antworten add column if not exists zeilen jsonb;

drop view if exists public.fragebogen_uebersicht;
create view public.fragebogen_uebersicht
with (security_invoker = true) as
with letzte as (
  select distinct on (kunde, thema) kunde, thema, thema_nr, zeilen, gesendet_am
  from public.fragebogen_antworten
  where zeilen is not null
  order by kunde, thema, gesendet_am desc
)
select (l.thema_nr + (z.zeile ->> 'nr')::int / 100.0)::numeric(6,2) as nr,  -- 1.01 = Thema 1, Frage 1
       z.zeile ->> 'frage'                              as frage,
       replace(z.zeile ->> 'antwort', E'\n', ' · ')     as antwort,
       z.zeile ->> 'status'                             as status,
       l.thema,
       l.kunde,
       l.gesendet_am,
       l.thema_nr,
       (z.zeile ->> 'nr')::int                          as frage_nr
from letzte l
cross join lateral jsonb_array_elements(l.zeilen) as z(zeile)
order by l.kunde, l.thema_nr, frage_nr;

comment on view public.fragebogen_uebersicht is 'Jede Frage mit Antwort als eigene Zeile, zuletzt abgesendete Fassung je Thema.';
revoke all on public.fragebogen_uebersicht from anon, authenticated;
grant select on public.fragebogen_uebersicht to service_role;

-- ---------------------------------------------------------------------
-- Wer hat gesendet (Stand 23.12.2026): Name, Gerät, Geräte-Kennung
-- absender   Name, den die Person beim Absenden eingibt
-- geraet     grob aus dem Browser, z. B. „iPhone · Safari“
-- geraet_id  zufällige Kennung, bleibt auf einem Gerät gleich (z. B. K7QF)
-- Ansehen: Table Editor → fragebogen_absendungen (jede Absendung eine Zeile)
--          und fragebogen_uebersicht (Antworten, je Person und Thema die neueste)
-- ---------------------------------------------------------------------
alter table public.fragebogen_antworten add column if not exists absender text;
alter table public.fragebogen_antworten add column if not exists geraet text;
alter table public.fragebogen_antworten add column if not exists geraet_id text;

drop view if exists public.fragebogen_uebersicht;
create view public.fragebogen_uebersicht
with (security_invoker = true) as
with letzte as (
  select distinct on (kunde, thema, coalesce(absender, ''), coalesce(geraet_id, ''))
         kunde, thema, thema_nr, zeilen, gesendet_am, absender, geraet, geraet_id
  from public.fragebogen_antworten
  where zeilen is not null
  order by kunde, thema, coalesce(absender, ''), coalesce(geraet_id, ''), gesendet_am desc
)
select (l.thema_nr + (z.zeile ->> 'nr')::int / 100.0)::numeric(6,2) as nr,  -- 1.01 = Thema 1, Frage 1
       z.zeile ->> 'frage'                                     as frage,
       replace(z.zeile ->> 'antwort', E'\n', ' · ')            as antwort,
       z.zeile ->> 'status'                                    as status,
       coalesce(l.absender, '–')                               as gesendet_von,
       (l.gesendet_am at time zone 'Europe/Berlin')::timestamp(0) as gesendet,
       coalesce(l.geraet, '–') || coalesce(' · ' || l.geraet_id, '') as geraet,
       l.thema,
       l.kunde,
       l.thema_nr,
       (z.zeile ->> 'nr')::int                                 as frage_nr
from letzte l
cross join lateral jsonb_array_elements(l.zeilen) as z(zeile)
order by l.kunde, l.thema_nr, frage_nr, l.gesendet_am desc;

comment on view public.fragebogen_uebersicht is 'Jede Frage mit Antwort als eigene Zeile; je Thema und Person die zuletzt abgesendete Fassung.';
revoke all on public.fragebogen_uebersicht from anon, authenticated;
grant select on public.fragebogen_uebersicht to service_role;

drop view if exists public.fragebogen_absendungen;
create view public.fragebogen_absendungen
with (security_invoker = true) as
select (a.gesendet_am at time zone 'Europe/Berlin')::timestamp(0)  as zeit,  -- deutsche Zeit, sortierbar
       coalesce(a.absender, '–')                                 as gesendet_von,
       coalesce(a.geraet, '–')                                   as geraet,
       coalesce(a.geraet_id, '–')                                as geraet_id,
       a.thema_nr,
       a.thema,
       (select count(*) from jsonb_array_elements(coalesce(a.zeilen, '[]')) z
         where z ->> 'status' in ('beantwortet', 'teilweise offen'))::int as beantwortet,
       (select count(*) from jsonb_array_elements(coalesce(a.zeilen, '[]')) z
         where z ->> 'status' = 'noch offen')::int                as offen,
       a.kunde,
       a.id
from public.fragebogen_antworten a
order by a.gesendet_am desc;

comment on view public.fragebogen_absendungen is 'Jede Absendung eines Themas: wann, von wem, mit welchem Gerät.';
revoke all on public.fragebogen_absendungen from anon, authenticated;
grant select on public.fragebogen_absendungen to service_role;
