# 14 Recht und Datenschutz

Stand: 13.12.2026, geklärt mit Maxi in 16 Fragen (Protokoll unten).

> **Keine Rechtsberatung.** Diese Datei sammelt Entscheidungen und Hinweise nach bestem Wissen. Vor dem Live-Gang prüft ein Anwalt (Entscheidung unten).

## Kurzfassung

Impressum und Datenschutzerklärung **entwirft Claude**, Maxi und Aleks prüfen, und vor dem Live-Gang **prüft ein Anwalt**. **Rechtsform, Gewerbeanmeldung und Umsatzsteuer sind offen** und müssen vorher geklärt sein. Die **Seitzstraße 23 ist die offizielle Adresse**. Calendly wird per **Zwei-Klick** eingebunden. Assistenten-Gespräche werden **12 Monate** gespeichert. Designreferenzen bleiben **ohne Hinweis**, der Name „KI-Assistent“ gilt als **ausreichender KI-Hinweis**, und KI-Bilder werden **nicht gekennzeichnet**. Für diese drei Punkte habt ihr euch bewusst entschieden, der Anwalt soll sie gezielt prüfen. Eine **Einwilligungs-Vorlage** für Kundenstimmen, Fotos, Logos und Links entwerfe ich. **AGB und Vertragsvorlage** kommen **später**. Englische Rechtstexte gibt es **übersetzt mit Hinweis**, rechtlich gilt die deutsche Fassung.

## Impressum

### Heute (Stand 18.10.2026)
webgipfel, Maximilian Pfeiffer und Aleksandar Djukic, Seitzstraße 23, 80538 München, E-Mail, Kontaktformular, Verantwortliche nach § 18 MStV, Hinweis zur Verbraucherstreitbeilegung, Haftung, Urheberrecht.

### Entscheidungen und offene Angaben
- **Adresse:** Seitzstraße 23 ist die **offizielle Geschäftsadresse**, unter der webgipfel Post sicher erreicht. Sie bleibt im Impressum, auch wenn Kunden dort nicht vorbeikommen.
- **Rechtsform: offen.** Ist es eine GbR, gehört das in den Namen im Impressum (z. B. „webgipfel GbR“ mit beiden Gesellschaftern).
- **Gewerbeanmeldung: unbekannt.**
- **Umsatzsteuer: unbekannt.** Als Kleinunternehmer braucht es keine USt-IdNr. Gibt es eine USt-IdNr. oder eine Wirtschafts-Identifikationsnummer, gehört sie ins Impressum.
- **Telefon:** bleibt weg. E-Mail und Kontaktformular stehen drin. Ob das für die schnelle Erreichbarkeit reicht, prüft der Anwalt.

**Rechtsform, Gewerbe und Steuer müssen vor dem Live-Gang feststehen**, für das Impressum und für Rechnungen an Kunden (MAT ist bereits ein echtes Projekt). Ansprechpartner: Steuerberatung, IHK München oder Finanzamt.

## Datenschutzerklärung

### Wer schreibt
- **Claude entwirft** nach den Diensten, die die Seite wirklich nutzt. Maxi und Aleks prüfen, danach der Anwalt.

### Was sie abdecken muss
| Bereich | Dienst | Neu oder heute |
|---|---|---|
| Hosting, Server-Protokolle | Vercel | heute |
| Projekt-Anfrage, Bestätigungsmail | Resend; Zählung in Supabase | heute (Formular), neu (Bestätigung, Zählung) |
| Rückruf-Bitte (Telefonnummer) | Resend | neu |
| Terminbuchung | Calendly (US-Anbieter) | neu |
| KI-Assistent mit Gedächtnis, Speicherung 12 Monate | Anthropic; Supabase | heute, geändert (Verlauf, Speicherdauer) |
| Kundenbereich mit Projektstand | Supabase | heute, erweitert |
| Webanalyse nach Einwilligung | Google Analytics 4 | heute |
| Cookie-Fenster | eigenes | heute |
| Suchanalyse | Google Search Console (keine Cookies) | neu |
| Ausfall-Warnung, Fehler-Meldungen | externer Prüfdienst; Resend | neu |
| Schriften, Bibliotheken (3D, Animation) | selbst gehostet | Vorschlag: alles selbst hosten, keine fremden Server |
| Referenzprojekte und externe Links | – | heute |

### Speicherdauer
- **KI-Assistent: 12 Monate.** Danach werden Fragen und Antworten automatisch gelöscht (braucht eine regelmäßige Löschung in Supabase, technisch in `13-Technik.md`).
- Für die übrigen Daten (Anfragen-Zählung, Kundenzugänge, Rückruf-Nummern) legt der Entwurf eine Dauer fest; Rückruf-Nummern nur in der Mail, nicht dauerhaft gespeichert (`11-Funktionen.md`).

### Calendly
- **Zwei-Klick-Lösung** (meine Entscheidung auf Maxis Wunsch): Auf der Kontaktseite steht ein Platzhalter mit kurzem Hinweis, der Kalender lädt erst nach Klick auf „Kalender laden“. Vorher fließen keine Daten zu Calendly.

### Verträge zur Auftragsverarbeitung
- **Unbekannt, ob abgeschlossen.** Nötig mit Vercel, Supabase, Resend, Anthropic, Google und künftig Calendly. Bei den meisten Diensten lässt sich der Vertrag im Konto online abschließen oder annehmen. **Vor dem Live-Gang prüfen.**

### Englische Fassung
- **Übersetzt mit Hinweis:** Es gibt Impressum und Datenschutz auf Englisch, mit dem Satz, dass rechtlich die deutsche Fassung gilt.

## Kennzeichnung

| Thema | Entscheidung | Hinweis |
|---|---|---|
| Designreferenzen auf der Startseite | **ohne Hinweis** (bestätigt) | Halten Besucher sie für Kundenarbeit, kann das als irreführende Werbung gelten. Risiko bewusst getragen. Die Textregeln aus `10-Referenzen.md` (nie als Kundenarbeit beschreiben) senken es. **Anwalt prüft gezielt.** |
| KI-Assistent | **Der Name reicht** | Nach meinem Stand verlangt die EU-KI-Verordnung seit August 2026, dass Menschen erkennen, wenn sie mit einer KI schreiben. „KI-Assistent“ im Menü und auf der Seite plus die heutige Hinweiszeile unter dem Eingabefeld könnten reichen. **Anwalt prüft gezielt.** |
| KI-Bilder (z. B. München-Panorama) | **keine Kennzeichnung** | Kennzeichnungspflichten zielen vor allem auf täuschend echte Bilder von Menschen oder Ereignissen. Das gemalte Panorama ist eher unkritisch. **Anwalt prüft gezielt.** |

## Einwilligungen von Kunden
- **Ich entwerfe eine Vorlage** für die Zustimmung zu: Kundenstimme mit Name und Foto, Logo, Fallstudie mit Bildern, Link „Website von webgipfel“ auf der Kundenseite. Als eigene Seite zum Unterschreiben oder als Abschnitt im Vertrag. Vor Nutzung prüfen lassen.
- Google-Bewertungen: Kunden ehrlich bitten, ohne Gegenleistung. Gekaufte, erfundene oder mit Rabatt belohnte Bewertungen sind verboten.

## Bildrechte
- Bergfoto und Fotos in den Referenzen stammen teils von Unsplash. Deren Lizenz erlaubt die Nutzung ohne Namensnennung. Trotzdem gesammelt festhalten, woher jedes Bild kommt.
- KI-Bilder (z. B. Panorama aus Higgsfield / Nano Banana): Nutzungsbedingungen des Werkzeugs für gewerbliche Nutzung prüfen.
- Team-Fotos: eigene Rechte sicherstellen.

## Später
- **AGB:** später.
- **Vertragsvorlage für Kundenprojekte:** später (Leistungsumfang, Korrekturen bis zufrieden, Bezahlung nach Projektgröße, Übergabe von Code, Zugängen und Domain, Referenz-Freigabe).

## Prüfliste für den Anwalt (vor dem Live-Gang)

1. Impressum (mit geklärter Rechtsform, Steuerangaben, ohne Telefon)
2. Datenschutzerklärung, deutsch und englisch
3. Cookie-Fenster und Einbindung von Google Analytics
4. Zwei-Klick-Lösung für Calendly
5. KI-Assistent: Hinweis, Gedächtnis, Speicherdauer 12 Monate
6. Darstellung der Designreferenzen ohne Hinweis
7. Keine Kennzeichnung von KI-Bildern
8. Einwilligungs-Vorlage für Kundenstimmen, Fotos, Logos, Links
9. Rückruf-Bitte und Projekt-Anfrage (Pflichtfelder, Datenschutz-Häkchen)

## Worauf wir später achten müssen

1. **Rechtsform, Gewerbe, Steuer** sind die wichtigste offene Frage dieses Punkts. Ohne sie ist das Impressum unvollständig.
2. **Verträge zur Auftragsverarbeitung** vor dem Live-Gang abschließen.
3. **Barrierefreiheitsstärkungsgesetz:** Für eure eigene Seite (Angebot an Unternehmen) vermutlich nicht verpflichtend, WCAG AA ist trotzdem das Ziel (`13-Technik.md`). Für Kunden mit Onlineshops an Verbraucher kann es gelten. Das ist auch eine Chance im Angebot. → `04-Angebot.md`
4. **Bibliotheken selbst hosten.** Werden 3D- oder Animations-Bibliotheken von fremden Servern geladen, müssen sie in die Datenschutzerklärung. Besser alles selbst hosten.
5. **Datenschutz § 8 und § 9** des heutigen Textes hat Maxi laut Vault noch nicht gegengelesen. Der neue Text ersetzt sie.

## Offen

- Rechtsform, Gewerbeanmeldung, Umsatzsteuer.
- Verträge zur Auftragsverarbeitung.
- Termin mit Anwalt vor dem Live-Gang.
- Einwilligungs-Vorlage (Claude entwirft).

## Fragen-Protokoll

| Nr. | Frage | Antwort |
|---|---|---|
| 1 | Welche Rechtsform? | Weiß nicht / noch offen |
| 2 | Als Gewerbe angemeldet? | Weiß nicht |
| 3 | Umsatzsteuer? | Weiß nicht |
| 4 | Ist die Seitzstraße 23 die offizielle Geschäftsadresse? | Ja, offizielle Adresse |
| 5 | Wer schreibt Impressum und Datenschutz? | Claude entwirft, ihr prüft |
| 6 | Verträge zur Auftragsverarbeitung? | Weiß nicht |
| 7 | Wie wird Calendly eingebunden? | Du entscheidest (→ Zwei-Klick) |
| 8 | Speicherdauer des Assistenten? | 12 Monate |
| 9 | Hinweis bei Designreferenzen? | Bleibt ohne Hinweis |
| 10 | KI-Hinweis im Assistenten? | Der Name reicht |
| 11 | KI-Bilder kennzeichnen? | Nein |
| 12 | Einwilligungs-Vorlage entwerfen? | Ja, als Vorlage |
| 13 | AGB? | Später |
| 14 | Vertragsvorlage? | Später |
| 15 | Rechtstexte auf Englisch? | Übersetzt mit Hinweis |
| 16 | Rechtliche Prüfung vor dem Live-Gang? | Ja, Anwalt |
