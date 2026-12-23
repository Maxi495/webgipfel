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
