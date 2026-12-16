-- =====================================================================
-- Kundenbereich „Ihr Projekt" auf webgipfel.com
-- ---------------------------------------------------------------------
-- Einmal im SQL-Editor des Supabase-Projekts ausführen (Dashboard →
-- SQL Editor → New query → einfügen → Run). Das Skript lässt sich
-- mehrfach ausführen, ohne Daten zu verlieren.
--
-- Kunden melden sich auf www.webgipfel.com/ihr-projekt mit Benutzername
-- und Passwort an und werden zur Vorschau ihres Projekts weitergeleitet.
-- Die Serverfunktion api/anmelden.js prüft die Anmeldung über die
-- Funktion kunden_anmelden(), nur vom Server aus mit dem Service-Role-
-- Schlüssel. Die Tabelle ist wie die des KI-Assistenten durch Row Level
-- Security ohne Richtlinien gesperrt.
--
-- Zugänge verwalten (Dashboard → Table Editor → kunden):
--   Neuer Kunde   „Insert row": benutzer, name, ziel und neues_passwort
--                 eintragen, speichern. Das Passwort wird beim Speichern
--                 verschlüsselt (bcrypt) und das Feld wieder geleert.
--   Passwort neu  in der Zeile des Kunden neues_passwort ausfüllen, speichern.
--   Neue Adresse  ziel ändern (die Adresse der Projektvorschau, mit https://).
--   Sperren       aktiv auf false setzen, etwa wenn das Projekt fertig ist.
--   Löschen       Zeile löschen.
-- Gesehen wird nie ein Passwort, nur der Hashwert in passwort_hash.
-- =====================================================================

-- bcrypt für die Passwörter (in Supabase meist schon aktiv)
create extension if not exists pgcrypto with schema extensions;

-- Tabelle -----------------------------------------------------------------
create table if not exists public.kunden (
  id                 bigint      generated always as identity primary key,
  benutzer           text        not null,
  name               text        not null default '',
  ziel               text,
  neues_passwort     text,
  passwort_hash      text,
  aktiv              boolean     not null default true,
  notiz              text,
  angelegt_am        timestamptz not null default now(),
  zuletzt_angemeldet timestamptz,
  fehlversuche       integer     not null default 0,
  gesperrt_bis       timestamptz,
  constraint kunden_benutzer_form check (benutzer ~ '^[a-z0-9][a-z0-9._-]{1,47}$'),
  constraint kunden_ziel_form     check (ziel is null or ziel ~* '^https://[^[:space:]]+$')
);

create unique index if not exists kunden_benutzer_idx on public.kunden (benutzer);

comment on table  public.kunden is 'Kundenbereich „Ihr Projekt": ein Zugang je Kunde. Neues Passwort in neues_passwort eintragen, es wird beim Speichern verschlüsselt.';
comment on column public.kunden.benutzer           is 'Benutzername für die Anmeldung: Kleinbuchstaben, Ziffern, Punkt, Bindestrich, Unterstrich (2–48 Zeichen). Großbuchstaben werden beim Speichern klein geschrieben.';
comment on column public.kunden.name               is 'Name des Projekts, z. B. „Mat Elektrotechnik". Nur zur Übersicht.';
comment on column public.kunden.ziel               is 'Adresse der Projektvorschau, zu der der Kunde nach der Anmeldung weitergeleitet wird (mit https://). Leer: Der Kunde sieht, dass die Vorschau noch nicht freigeschaltet ist.';
comment on column public.kunden.neues_passwort     is 'Hier ein neues Passwort eintragen (mindestens 10 Zeichen). Es wird beim Speichern verschlüsselt, das Feld bleibt danach leer.';
comment on column public.kunden.passwort_hash      is 'Wird automatisch gesetzt (bcrypt). Nicht von Hand ändern.';
comment on column public.kunden.aktiv              is 'false sperrt den Zugang, z. B. nach Projektende.';
comment on column public.kunden.notiz              is 'Interne Notiz, sieht der Kunde nie.';
comment on column public.kunden.zuletzt_angemeldet is 'Zeitpunkt der letzten erfolgreichen Anmeldung.';
comment on column public.kunden.fehlversuche       is 'Falsche Passwörter in Folge. Ab 8 ist der Zugang 15 Minuten gesperrt.';
comment on column public.kunden.gesperrt_bis       is 'Bis wann der Zugang nach zu vielen Fehlversuchen gesperrt ist. Leeren hebt die Sperre auf.';

-- Beim Speichern: Benutzername vereinheitlichen, Passwort verschlüsseln -------
create or replace function public.kunden_vorbereiten()
returns trigger
language plpgsql
set search_path = public, extensions
as $$
begin
  new.benutzer := lower(btrim(new.benutzer));
  new.name := btrim(coalesce(new.name, ''));
  new.ziel := nullif(btrim(new.ziel), '');
  if new.neues_passwort is not null and btrim(new.neues_passwort) <> '' then
    if char_length(new.neues_passwort) < 10 then
      raise exception 'Das Passwort braucht mindestens 10 Zeichen.';
    end if;
    new.passwort_hash := extensions.crypt(new.neues_passwort, extensions.gen_salt('bf', 10));
    new.fehlversuche := 0;
    new.gesperrt_bis := null;
  end if;
  new.neues_passwort := null;  -- das Passwort selbst wird nie gespeichert
  return new;
end
$$;

drop trigger if exists kunden_vorbereiten on public.kunden;
create trigger kunden_vorbereiten
  before insert or update on public.kunden
  for each row execute function public.kunden_vorbereiten();

-- Anmeldung prüfen ------------------------------------------------------------
-- Antwort als JSON, Feld „status":
--   ok         Passwort stimmt: dazu name und ziel
--   falsch     Benutzer unbekannt oder Passwort falsch (beides gleich, damit
--              niemand herausfinden kann, welche Benutzernamen es gibt)
--   gesperrt   zu viele Fehlversuche, dazu bis (Zeitpunkt)
--   inaktiv    Passwort stimmt, Zugang aber gesperrt (aktiv = false)
--   kein-ziel  Passwort stimmt, aber noch keine Vorschau-Adresse eingetragen
create or replace function public.kunden_anmelden(p_benutzer text, p_passwort text)
returns jsonb
language plpgsql
security invoker
set search_path = public, extensions
as $$
declare
  k public.kunden%rowtype;
begin
  select * into k
    from public.kunden
   where benutzer = lower(btrim(coalesce(p_benutzer, '')))
   for update;

  if not found or k.passwort_hash is null then
    -- gleich viel Rechenzeit wie bei einem echten Vergleich
    perform extensions.crypt(coalesce(p_passwort, ''), extensions.gen_salt('bf', 10));
    return jsonb_build_object('status', 'falsch');
  end if;

  if k.gesperrt_bis is not null and k.gesperrt_bis > now() then
    return jsonb_build_object('status', 'gesperrt', 'bis', k.gesperrt_bis);
  end if;

  if k.passwort_hash <> extensions.crypt(coalesce(p_passwort, ''), k.passwort_hash) then
    if k.fehlversuche + 1 >= 8 then
      update public.kunden set fehlversuche = 0, gesperrt_bis = now() + interval '15 minutes' where id = k.id;
    else
      update public.kunden set fehlversuche = k.fehlversuche + 1, gesperrt_bis = null where id = k.id;
    end if;
    return jsonb_build_object('status', 'falsch');
  end if;

  if not k.aktiv then
    update public.kunden set fehlversuche = 0, gesperrt_bis = null where id = k.id;
    return jsonb_build_object('status', 'inaktiv');
  end if;

  update public.kunden
     set fehlversuche = 0, gesperrt_bis = null, zuletzt_angemeldet = now()
   where id = k.id;

  if k.ziel is null then
    return jsonb_build_object('status', 'kein-ziel', 'name', k.name);
  end if;
  return jsonb_build_object('status', 'ok', 'name', k.name, 'ziel', k.ziel);
end
$$;

-- Zugriff sperren ---------------------------------------------------------------
-- Row Level Security an, keine Richtlinien: Nur der Service-Role-Schlüssel kommt
-- an die Daten. anon und authenticated werden zusätzlich alle Rechte entzogen,
-- auch an der Anmeldefunktion (sonst wäre sie über die öffentliche Schnittstelle
-- von außen aufrufbar). Die Triggerfunktion lässt sich ohnehin nur als Trigger
-- ausführen.
alter table public.kunden enable row level security;

revoke all on table public.kunden from anon, authenticated;
revoke all on function public.kunden_anmelden(text, text) from public, anon, authenticated;

grant usage on schema public to service_role;
grant select, insert, update, delete on table public.kunden to service_role;
-- Nur der eigene Zähler (nie pauschal alle im Schema: dort können Tabellen anderer Vorhaben liegen)
do $$
declare s text := pg_get_serial_sequence('public.kunden', 'id');
begin
  if s is not null then execute format('grant usage, select on sequence %s to service_role', s); end if;
end $$;
grant execute on function public.kunden_anmelden(text, text) to service_role;
