-- =====================================================================
-- Rechte nachschärfen (Korrektur Phase 4, 15.12.2026)
--
-- Was die Datei tut:
--   Supabase gibt den Rollen anon und authenticated (das sind Besucher mit
--   dem öffentlichen Schlüssel) von Haus aus ein paar Rechte, die webgipfel
--   nicht braucht: Sie dürfen die Zähler der Tabellen von webgipfel
--   (Sequenzen von antworten, anfragen, kunden, kontakt_zaehlung) benutzen
--   und die Hilfsfunktion kunden_vorbereiten() aufrufen. Schaden konnte das
--   nicht, weil beide Rollen an keine Tabelle kommen. Die Datei nimmt die
--   Rechte trotzdem weg, damit wirklich nur der Server (service_role) an die
--   Datenbank kommt.
--
-- Wann: nach allen anderen Dateien (schema.sql, kundenbereich.sql,
--   assistent.sql, kundenbereich-projektstand.sql, kontakt-zaehlung.sql,
--   ueberwachung.sql).
--   Kann schon vor dem Live-Gang laufen; die heutige Seite merkt nichts,
--   weil sie nur über den Server-Schlüssel arbeitet.
-- Mehrfach ausführbar. Rückweg: nicht nötig (es fallen nur unnötige Rechte weg).
-- =====================================================================

-- Nur die Zähler der eigenen Tabellen (antworten, anfragen, kunden,
-- kontakt_zaehlung; die Tabellen der Überwachung ueberwachung_fehler und
-- ueberwachung_stand haben keine Zähler, stehen aber der Vollständigkeit halber
-- in der Liste). Liegen im selben Supabase-Projekt noch andere Tabellen,
-- bleiben deren Zähler und Rechte unberührt.
do $$
declare
  z record;
begin
  for z in
    select c.relname as zaehler
    from pg_class c
    join pg_namespace n on n.oid = c.relnamespace
    join pg_depend d on d.objid = c.oid
                    and d.classid = 'pg_class'::regclass
                    and d.refclassid = 'pg_class'::regclass
                    and d.deptype in ('a', 'i')
    join pg_class t on t.oid = d.refobjid and t.relnamespace = n.oid
    where c.relkind = 'S'
      and n.nspname = 'public'
      and t.relname in ('antworten', 'anfragen', 'kunden', 'kontakt_zaehlung',
                        'ueberwachung_fehler', 'ueberwachung_stand')
  loop
    execute format('revoke all on sequence public.%I from anon, authenticated', z.zaehler);
  end loop;
end;
$$;

-- Trigger-Funktion: Der Trigger läuft weiter, ein direkter Aufruf ist gesperrt.
do $$
begin
  if exists (select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace
             where n.nspname = 'public' and p.proname = 'kunden_vorbereiten') then
    revoke all on function public.kunden_vorbereiten() from public, anon, authenticated;
  end if;
end;
$$;
