# Schriften: Quelle, Version, Lizenz

Beide Schriften stehen unter der **SIL Open Font License 1.1** (OFL). Sie dürfen gewerblich genutzt, auf der eigenen Website ausgeliefert und verkleinert (Zeichenauswahl) werden. Verboten ist nur, die Schrift allein zu verkaufen oder eine veränderte Fassung unter dem geschützten Originalnamen weiterzugeben. Die Lizenztexte liegen daneben.

Beide Dateien werden von `webgipfel.com` selbst ausgeliefert. Es wird nichts von Google Fonts oder einem anderen fremden Server geladen.

| Datei | Schrift | Quelle | Version | Zeichenvorrat | Größe | Lizenz |
|---|---|---|---|---|---|---|
| `host-grotesk-variabel.woff2` | Host Grotesk, variable Stärke 300 bis 800, aufrecht | Fontsource-Paket `@fontsource-variable/host-grotesk` 5.3.1 (npm), Datei `host-grotesk-latin-wght-normal.woff2`; Original: [github.com/Element-Type/HostGrotesk](https://github.com/Element-Type/HostGrotesk) über Google Fonts | Schrift-Version 1.003 | Latein (U+0000-00FF, dazu „ “ ‚ ‘ – … € ™ u. a.): deutsche Umlaute, ß, deutsche Anführungszeichen, € vorhanden | 20 KB | OFL 1.1, Copyright 2023 The Host Grotesk Project Authors, Text: `OFL-Host-Grotesk.txt` |
| `geist-mono-variabel.woff2` | Geist Mono, variable Stärke 100 bis 900, aufrecht | Fontsource-Paket `@fontsource-variable/geist-mono` 5.3.1 (npm), Datei `geist-mono-latin-wght-normal.woff2`; Original: [github.com/vercel/geist-font](https://github.com/vercel/geist-font) über Google Fonts | Schrift-Version 1.701 | Latein wie oben | 23 KB | OFL 1.1, Copyright 2024 The Geist Project Authors, Text: `OFL-Geist-Mono.txt` |

Geladen am 14.12.2026. Prüfsummen (SHA-256):
- `host-grotesk-variabel.woff2`: `ce9c9db8a488852eb7e4a52f51fd8ce0c93ef61a8d3bfa054b509ec92958dcfe`
- `geist-mono-variabel.woff2`: `684ad5b531f81d43c1e8c7038262d5db7cdc1f68006e04d6c7769efa8d33c8cc`

## Hinweise

- **Fehlende Zeichen:** Pfeile (→ ← ↗), Häkchen (✓), № und ‰ sind in keiner der beiden Dateien enthalten. Pfeile und Häkchen kommen deshalb immer als Linien-Symbol (SVG) aus `assets/symbol/`, nie als Schriftzeichen.
- **Kursiv** ist nicht dabei und wird nicht gebraucht: Betonung läuft über Stärke und Farbe (`DESIGN.md`).
- **Nicht benutzt** werden die Vergleichsschriften in `stilprobe/schrift-kandidaten/` (Inter, Geist, JetBrains Mono, Spline Sans Mono, Martian Mono). Sie liegen nur für den Schriftvergleich dort, ebenfalls unter OFL, und gehen nicht live (`stilprobe/` steht in `.vercelignore`).
- Eine Ersatzschrift („Host Grotesk Ersatz“) wird in `assets/css/grund.css` aus der Systemschrift Arial gebildet. Dafür wird keine Datei ausgeliefert.
