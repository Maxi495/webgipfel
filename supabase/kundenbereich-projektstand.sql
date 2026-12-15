-- =====================================================================
-- Kundenbereich „Ihr Projekt": Projektstand
-- ---------------------------------------------------------------------
-- Ergänzt supabase/kundenbereich.sql (muss vorher ausgeführt sein) um
-- den Projektstand, den Kunden nach der Anmeldung sehen: Art des
-- Ablaufs, Schritt, eine kurze Zeile und das Datum der letzten Änderung.
-- Anleitung für das Eintragen: supabase/LIESMICH-kundenbereich.md.
--
-- Einmal im SQL-Editor des Supabase-Projekts ausführen (Dashboard →
-- SQL Editor → New query → einfügen → Run). Das Skript lässt sich
-- mehrfach ausführen, ohne Daten zu verlieren.
--
-- Abwärtsverträglich mit der heutigen Seite (Branch main): Es kommen nur
-- Spalten mit Vorgabewert oder ohne Pflicht dazu, nichts wird umbenannt
-- oder gelöscht. kunden_anmelden() liefert dieselben Schlüssel wie bisher
-- (status, name, ziel, bis) und zusätzlich „stand". Die heutige
-- api/anmelden.js liest „stand" nicht und arbeitet unverändert weiter.
--
-- Achtung: Wird supabase/kundenbereich.sql später noch einmal
-- ausgeführt, setzt es kunden_anmelden() auf die alte Fassung ohne Stand
-- zurück. Dann diese Datei danach noch einmal ausführen.
-- =====================================================================

-- Spalten -----------------------------------------------------------------------
alter table public.kunden add column if not exists ablauf             text not null default 'website';
alter table public.kunden add column if not exists schritt            smallint;
alter table public.kunden add column if not exists stand_zeile        text;
alter table public.kunden add column if not exists stand_geaendert_am timestamptz;

-- Erlaubte Werte (nur anlegen, wenn es die Regel noch nicht gibt)
do $$
begin
  if not exists (select 1 from pg_constraint where conrelid = 'public.kunden'::regclass and conname = 'kunden_ablauf_form') then
    alter table public.kunden add constraint kunden_ablauf_form
      check (ablauf in ('website', 'seo', 'werbeanzeigen', 'ki', 'betreuung'));
  end if;
  if not exists (select 1 from pg_constraint where conrelid = 'public.kunden'::regclass and conname = 'kunden_schritt_form') then
    alter table public.kunden add constraint kunden_schritt_form
      check (schritt is null or schritt between 1 and 4);
  end if;
  if not exists (select 1 from pg_constraint where conrelid = 'public.kunden'::regclass and conname = 'kunden_stand_zeile_form') then
    alter table public.kunden add constraint kunden_stand_zeile_form
      check (stand_zeile is null or char_length(stand_zeile) <= 200);
  end if;
end
$$;

comment on column public.kunden.ablauf             is 'Art des Projekts, bestimmt die Namen der vier Schritte: website (Standard), seo, werbeanzeigen, ki, betreuung (ohne Schritte, läuft monatlich).';
comment on column public.kunden.schritt            is 'Aktueller Schritt 1 bis 4 (website: 1 Erstgespräch und Analyse, 2 Konzept und Design, 3 Entwicklung, 4 Launch). Leer: kein Stand. Bei betreuung ohne Bedeutung.';
comment on column public.kunden.stand_zeile        is 'Kurze Zeile zum Stand, sieht der Kunde (höchstens 200 Zeichen, ein Satz). Leer lassen, wenn es nichts zu sagen gibt.';
comment on column public.kunden.stand_geaendert_am is 'Wird automatisch gesetzt, sobald ablauf, schritt oder stand_zeile sich ändern. Der Kunde sieht es als „Stand vom …“.';

-- Beim Speichern: Stand vereinheitlichen, Datum der Änderung setzen --------------
-- Eigener Trigger neben kunden_vorbereiten (der bleibt unverändert).
create or replace function public.kunden_stand_vorbereiten()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.ablauf := coalesce(nullif(lower(btrim(new.ablauf)), ''), 'website');
  -- Zeilenumbrüche und doppelte Leerzeichen raus, leere Zeile wird zu null
  new.stand_zeile := nullif(btrim(regexp_replace(coalesce(new.stand_zeile, ''), '[[:space:]]+', ' ', 'g')), '');

  if tg_op = 'INSERT' then
    if new.stand_geaendert_am is null
       and (new.schritt is not null or new.stand_zeile is not null or new.ablauf <> 'website') then
      new.stand_geaendert_am := now();
    end if;
  elsif (new.ablauf, new.schritt, new.stand_zeile) is distinct from (old.ablauf, old.schritt, old.stand_zeile)
        and new.stand_geaendert_am is not distinct from old.stand_geaendert_am then
    new.stand_geaendert_am := now();
  end if;
  return new;
end
$$;

drop trigger if exists kunden_stand on public.kunden;
create trigger kunden_stand
  before insert or update on public.kunden
  for each row execute function public.kunden_stand_vorbereiten();

-- Anmeldung prüfen (erweitert) -------------------------------------------------------
-- Gleiche Prüfung wie in supabase/kundenbereich.sql: bcrypt-Vergleich, gleiche
-- Antwort für unbekannten Benutzer und falsches Passwort, Sperre nach 8
-- Fehlversuchen für 15 Minuten. Neu ist nur der Schlüssel „stand" bei ok und
-- kein-ziel: { ablauf, schritt, zeile, geaendert_am }.
create or replace function public.kunden_anmelden(p_benutzer text, p_passwort text)
returns jsonb
language plpgsql
security invoker
set search_path = public, extensions
as $$
declare
  k public.kunden%rowtype;
  v_stand jsonb;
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

  v_stand := jsonb_build_object(
    'ablauf', k.ablauf,
    'schritt', k.schritt,
    'zeile', k.stand_zeile,
    'geaendert_am', k.stand_geaendert_am
  );

  if k.ziel is null then
    return jsonb_build_object('status', 'kein-ziel', 'name', k.name, 'stand', v_stand);
  end if;
  return jsonb_build_object('status', 'ok', 'name', k.name, 'ziel', k.ziel, 'stand', v_stand);
end
$$;

-- Zugriff sperren (wie in supabase/kundenbereich.sql) --------------------------------
alter table public.kunden enable row level security;

revoke all on table public.kunden from anon, authenticated;
revoke all on function public.kunden_anmelden(text, text) from public, anon, authenticated;
revoke all on function public.kunden_stand_vorbereiten() from public, anon, authenticated;

grant select, insert, update, delete on table public.kunden to service_role;
grant execute on function public.kunden_anmelden(text, text) to service_role;
