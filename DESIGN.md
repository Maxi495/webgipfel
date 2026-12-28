---
name: webgipfel
description: Webdesign, Landing Pages und SEO aus München – klare Sicht vom Gipfel.
colors:
  summit-white: "#ffffff"
  mist-50: "#f5f6f8"
  mist-100: "#eceef1"
  mist-200: "#dde1e6"
  slate-mist: "#5b6472"
  glacier-ice: "#e9f0f9"
  alpine-blue: "#1f5aa6"
  alpine-blue-deep: "#194c8f"
  night-ridge: "#0f3466"
  ink: "#0e1a2b"
  slate: "#3d4b5e"
  sandstone: "#f3ede3"
  sandstone-ochre: "#b0742c"
typography:
  display:
    fontFamily: "Inter Tight, Helvetica Neue, Arial, sans-serif"
    fontSize: "min(16rem, 10vw)"
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Inter Tight, Helvetica Neue, Arial, sans-serif"
    fontSize: "min(8rem, 5vw)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Inter Tight, Helvetica Neue, Arial, sans-serif"
    fontSize: "3.2rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Inter Tight, Helvetica Neue, Arial, sans-serif"
    fontSize: "2.4rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Inter Tight, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.8rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter Tight, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0.02em"
rounded:
  sm: "1.6rem"
  md: "2rem"
  panel: "8rem"
  pill: "99999px"
spacing:
  "1": "0.6rem"
  "2": "0.8rem"
  "3": "1.6rem"
  "4": "2rem"
  "5": "2.4rem"
  "6": "3rem"
  "7": "4rem"
  "8": "6rem"
  "9": "8rem"
  "10": "10rem"
  "11": "12rem"
  "12": "15rem"
  "13": "20rem"
components:
  button-primary:
    backgroundColor: "{colors.alpine-blue}"
    textColor: "{colors.summit-white}"
    rounded: "{rounded.pill}"
    padding: "0 3rem"
    height: "5.8rem"
  button-primary-hover:
    backgroundColor: "{colors.mist-100}"
    textColor: "{colors.alpine-blue}"
  button-secondary:
    backgroundColor: "{colors.mist-100}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 3rem"
    height: "5.8rem"
  button-inverse:
    backgroundColor: "{colors.summit-white}"
    textColor: "{colors.alpine-blue}"
    rounded: "{rounded.pill}"
    padding: "0 3rem"
    height: "5.8rem"
  tag:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.6rem"
    height: "3.6rem"
    typography: "{typography.label}"
  tile:
    backgroundColor: "{colors.mist-50}"
    rounded: "{rounded.md}"
    padding: "4rem"
  tile-accent:
    backgroundColor: "{colors.glacier-ice}"
    rounded: "{rounded.md}"
    padding: "4rem"
  project-card-preview:
    backgroundColor: "{colors.mist-100}"
    rounded: "{rounded.md}"
  panel-dark:
    backgroundColor: "{colors.night-ridge}"
    textColor: "{colors.summit-white}"
    rounded: "{rounded.panel}"
---

# Design System: webgipfel

## Overview

**Creative North Star: "Klare Sicht vom Gipfel"**

webgipfel looks the way a clear day in the Alps feels from Munich: a lot of air, one cool blue, and a sharp outline on the horizon. The canvas is white and pale mist-grey. A single Alpine Blue carries every action and every emphasis. Large, tightly set Inter Tight headlines provide the structure. Nothing shouts. Confidence comes from scale, space and precise detail, not from colour or decoration.

The mood is calm, clear and high-quality. Motion is a reward, not a decoration:
- Buttons fill softly from below.
- Labels roll upwards.
- Reference cards play their showreel only when they are hovered (desktop) or in view (touch).
- Long scroll sequences (quote pin, "Wie wir arbeiten" panels) give the page a slow, deliberate climb.

The reference projects are the visual climax. Each card is its own small world in the client's brand, set inside webgipfel's neutral frame. The mountain imagery bookends the site: a photo of the summit in the hero, and an illustrated Alpine panorama with the Frauenkirche in the footer.

The type scale is fluid. `rem` is tied to the viewport (`html` font-size is `min(2.667vw, 12px)` on phones, `max(.625vw, 8px)` from 768px and fixed at 10px from 1600px). So 1rem ≈ 10px on a large desktop, and every size in this file scales with the window.

**Key Characteristics:**
- White and mist-grey canvas; Alpine Blue is the only accent.
- Inter Tight only, weights 400/500/600, negative tracking on large sizes.
- Soft, precise shapes: pill buttons, 20px tiles, an 80px radius on large dark panels.
- Flat surfaces; depth comes from tonal steps and motion, not shadows.
- Expressive easing (expo out, elastic) with short durations; every effect has a reduced-motion fallback.
- Hover-only effects on desktop (`pointer: fine`); in-view triggers on touch.

## Colors

A cool, nearly monochrome Alpine palette: white air, mist greys, one decisive blue and a deep night-blue for inverted panels.

### Primary
- **Alpine Blue** (`alpine-blue`): the single accent. Used for primary buttons, links in body text, the dot in the wordmark, the second line of the hero headline, highlighted words in the intro quote, text selection and focus rings on light surfaces.
- **Alpine Blue Deep** (`alpine-blue-deep`): the pressed/darker step of Alpine Blue where a darker tone of the same hue is needed.

### Secondary
- **Night Ridge** (`night-ridge`): the inverted world. Used for the large dark panels (contact/FAQ panel, dark landing sections) and the login backdrop tint. On it, text is Summit White, and focus rings switch to white.
- **Glacier Ice** (`glacier-ice`): the light tint of Alpine Blue. Used for accent tiles, the login badge and the fill of inverse buttons.

### Tertiary
- **Sandstone** and **Sandstone Ochre** (`sandstone`, `sandstone-ochre`): a warm counterweight that appears only in the key-figure tiles ("stat--sand"), next to ice and grey tiles. Never used for actions.

### Neutral
- **Ink** (`ink`): all text on light surfaces. Hairlines are Ink at 10% (`rgba(14,26,43,.1)`); muted text is Ink at 60–70% opacity.
- **Slate** (`slate`): the accent of the grey key-figure tile.
- **Summit White** (`summit-white`): page background, text on dark panels and on Alpine Blue.
- **Mist 50 / 100 / 200** (`mist-50`, `mist-100`, `mist-200`): tile surfaces, secondary buttons, card placeholders and button fill layers, from lightest to darkest.
- **Slate Mist** (`slate-mist`, `--ds-grey-600`): the darkest grey for small secondary text, e.g. labels inside the process mock-ups and the process lead. Lighter greys are never used for readable text (they fail 4.5:1).

### Named Rules
**The One Blue Rule.** Alpine Blue is the only interactive colour on webgipfel's own surfaces. If something is blue, it can be clicked or it is the one emphasised word, never decoration.

**The Client World Rule.** Colours inside a reference card or reference project belong to that client (Ladehof green, Isarwave, Kontorhaus …). They stay inside the card's frame and never leak into webgipfel's own UI.

## Typography

**Display Font:** Inter Tight (with Helvetica Neue, Arial, sans-serif)
**Body Font:** Inter Tight (same family)

**Character:** one tight grotesk carries everything. Hierarchy comes from size and tracking, not from changing font or adding many weights. The font is self-hosted (`assets/fonts/inter-tight-latin.woff2`, variable 100–900, `font-display: swap`) and preloaded.

### Hierarchy
- **Display** (500, 6rem mobile → min(16rem, 10vw), line-height 0.95, -0.03em): the hero headline only. The second line is set in Alpine Blue.
- **Headline** (500, 4.5rem mobile → min(8rem, 5vw), line-height 1, -0.02em): section titles such as "Projekte", centred and large on the homepage.
- **Intro quote** (400, 3.2rem → 5.6rem, line-height 1.05, -0.02em): the large "Über uns" statement; emphasised words in Alpine Blue.
- **Title** (400–500, 3.2–4.2rem, line-height 1.1): service titles, card titles, login title.
- **Lead** (400–500, 2.4rem, line-height 1.2–1.35): hero intro and lead paragraphs.
- **Body** (400, 1.8–2rem, line-height 1.4–1.5): running text, maximum about 56–80rem wide.
- **Label** (400–600, 1.5rem, uppercase): eyebrows, tags, form labels, tile captions, numbered section markers ("01 — Über uns").

### Named Rules
**The Tight Top Rule.** The bigger the type, the tighter the tracking (-0.01em at title size up to -0.03em/-0.05em at display and key-figure size). Body text keeps neutral or slightly wide tracking.

**The Label Whisper Rule.** Uppercase is reserved for small labels (1.5rem). Headlines are never set in uppercase.

## Layout

- **Container:** max 160rem, centred. Side gutters are 2rem on mobile and 4rem from 768px.
- **Grid:** 12 columns from 768px with a 1.6rem gap. Below 768px everything stacks into a single column.
- **Section rhythm:** 8rem vertical padding on mobile and 10rem from 768px. Section heads sit 6–8rem above their content.
- **Breakpoints:** 768px (tablet/desktop switch, the main breakpoint) and 1024px (full navigation replaces the burger). 1600px fixes the root size.
- **Composition:** generous white space and large type. Long sticky scroll sequences (`.pin`, 220–280vh) pace key moments. "Wie wir arbeiten" scrolls horizontally on desktop and on mobile.
- The header is fixed. It turns to frosted white glass after scrolling and hides on scroll down.

## Elevation & Depth

The system is flat. Depth comes from tonal layering:
- white page
- mist tile
- Glacier Ice accent tile
- Night Ridge panel

Motion (rising tiles, perspective tilt, clip-path reveals) adds a sense of depth during scroll. Shadows are almost absent from webgipfel's own UI.

### Shadow Vocabulary
- **Stack lift** (`box-shadow: 0 -1.2rem 3rem -1.6rem rgba(14,26,43,.25)`): only on mobile, where key-figure tiles stack on top of each other.
- **Hero text halo** (`text-shadow: 0 0 1.2rem rgba(255,255,255,.95), 0 0 3rem rgba(255,255,255,.8), 0 0 6rem rgba(255,255,255,.6)`): keeps the hero intro readable on the mountain photo.
- **Frosted glass** (`backdrop-filter: blur(12px) saturate(300%)` over white at 95%): the scrolled header. Softer blur (8px) is used for glass buttons and the login backdrop.

### Named Rules
**The Flat Summit Rule.** Surfaces are flat at rest. Separate layers by tone, not by shadow; a shadow is only allowed where elements physically overlap.

## Shapes

Soft and precise:
- **Pills** (`rounded.pill`): all buttons, tags and chips.
- **Circles** (50%): round icon buttons, the burger, the close buttons and the login badge.
- **Gently rounded rectangles** (`rounded.md`, 2rem): tiles, service rows, project-card previews and the login dialog. Key-figure tiles use a slightly tighter 1.2rem.
- **Large radii** (`rounded.panel`, 8rem): the dark panels and the bottom of the hero (3rem on mobile). They make the page feel like stacked sheets.
- **Lines:** 1px, in currentColor or Ink at 10–18%. Used for the FAQ dividers, link underlines and form-field underlines.

## Components

### Buttons
Soft pills with a liquid fill: precise, never loud.
- **Shape:** pill (`rounded.pill`), height 5.8rem, horizontal padding 3rem, 2rem/500 text.
- **Primary:** Alpine Blue with white text.
- **Hover (pointer: fine only):**
  - A mist layer rises from the bottom with a curved top edge that flattens (0.5s, `cubic-bezier(.4,0,0,1)`).
  - The text turns Alpine Blue and the label rolls up to a duplicate of itself (0.8s expo out).
  - The button stretches very slightly (`scaleX(1.02)`) with an elastic ease.
- **Variants:**
  - Inverse: white with blue text, used on blue or dark surfaces.
  - Secondary: mist with Ink text.
  - Glass: 70% white with an 8px blur, used on the hero photo.
  - Outline: 1px blue inset ring that fills blue on hover.
  - XS: 3.8rem, uppercase label.
- **Focus:** a 2px outline in Alpine Blue, 4px offset (white on dark panels).

### Text Links
- **Underline link:** a 1px line that retracts to the right on hover (1s, `cubic-bezier(.19,1,.22,1)`).
- **Roll link:** the label rolls up to a copy of itself on hover. Used in the navigation.

### Chips / Tags
- **Style:** pill, 3.6rem high, 1px currentColor border, uppercase 1.5rem label.
- **Secondary:** a mist fill with no border.

### Cards / Containers
- **Tiles:** `rounded.md`, mist-50 (or Glacier Ice, mist-100, or Alpine Blue for an emphasised tile), padding 3rem → 4rem, flat.
- **Key-figure tiles:** come in ice, grey and sand variants. Each has its own soft accent, animated bars and a 50-cell grid, and rises into place during the scroll pin.
- **Service rows:** mist rows that expand like an accordion on hover. A coloured glow and illustration fade in from the right.
- **Dark panel:** Night Ridge with an 8rem top radius and white text. Holds the FAQ, contact and closing sections.

### Inputs / Fields
- **Style:** no box, only a 1px bottom line. The label is small and uppercase above the field; the input text is lead size (2.4rem).
- **Focus:** the bottom line switches to full white on dark panels and to Alpine Blue on light dialogs.
- **Error:** a short German message in "Sie" form directly below the field.

### Navigation
- **Desktop (≥1024px), old header:** wordmark left, roll links, a client login with a lock icon in Alpine Blue, and a primary "Projekt anfragen" pill. (Replaced by the relaunch header below; the client login is now the menu item „Ihr Projekt".)
- **Header:** transparent at the top. After scrolling it turns into frosted white glass and hides on scroll down.
- **Mobile and tablet (<1024px):** the XS "Projekt anfragen" pill stays visible next to the burger (shortened to "Anfragen" below 600px), so the next step is always one tap away. A round mist burger opens a full-screen white menu that reveals top-down (clip-path). Its links are 4.2rem tall.
- **Wordmark:** "web" in 400 weight, "gipfel" in 600, and a full stop in Alpine Blue, all lowercase.
- **Relaunch header (since 3 Dec 2026, on every page since that evening):** wordmark on the left, on the right only the menu button on every screen size: the small uppercase label "Menü" and a round mist button with three hairlines, which turn into a cross when open. It opens the full-screen white menu (Leistungen, Projekte, Über uns, KI-Assistent, Kontakt, English). Styles in `assets/menu.css`, page class `nav-menu`. After scrolling, these pages show no full-width glass bar (with only two items in the header it lay across the hero photo as an empty white stripe): the wordmark and the menu button each sit on their own frosted glass pill instead, flush with the content column. The closed menu is switched to `visibility: hidden` so its links cannot be reached by keyboard, and Escape closes it. Since the evening of 3 Dec 2026 every page uses this header, German and English (English labels "Menu" and "Close"); the English menu has no assistant item because there is no English chat page. The older navigation in the Desktop and Mobile bullets above is no longer in any page's markup; its styles (`.nav`, `.burger`, `.lang-switch`, `.header__cta`) are still in `assets/site.css`.
- A 3D intro of the wordmark was built and live for a few hours on 3 Dec 2026, then taken off the homepage again at the owner's request (no loading screen when the site opens). It is kept in `archiv/intro-3d/` with instructions for bringing it back.

### Client Area „Ihr Projekt" (since 9 Dec 2026)
`ihr-projekt.html` (English: `en/ihr-projekt.html`). Clients sign in with the username and password we set for them and are forwarded to the preview of their project, so they can follow the progress without a meeting.
- **Menu item:** the last entry of the menu list on every page, „Ihr Projekt" („Your project") in Alpine Blue with the lock icon in front, as large as the other entries. It is the only blue entry in the list (the One Blue Rule: blue marks the client's own way in).
- **Page:** no footer. Mist background, in the middle the white sign-in card, which is the same component as the „Kunden-Login" dialog in the footer (`.login`): Glacier Ice badge with the lock, the headline „Ihr Projekt. Jederzeit im Blick." (second half in Alpine Blue), one line of explanation, username and password as bottom-line fields, a full-width primary pill „Anmelden", the help line „Noch keine Zugangsdaten? Schreiben Sie uns". Below the card one small grey line: Impressum · Datenschutz · Cookie-Einstellungen.
- **Messages** under the fields: grey while checking and forwarding, red (#c0392b, as in the contact form) for errors, Ink for notices that are not errors (access is set up but the preview is not unlocked yet, or the access was switched off).
- **The footer dialog** „Kunden-Login" on every page signs in the same way.
- Accounts live in the Supabase table `kunden` (`supabase/kundenbereich.sql`), checked by `api/anmelden.js`; no cookie is set.

### AI Assistant (chat page)
`assistent.html`, reached via the menu item "KI-Assistent" and via the question field on `faq.html`, which hands the typed question over. It has no section on the homepage any more (removed 24 Dec 2026, it drew visitors away right before the contact section). Built like the familiar chat apps, identical on phone and desktop: header on top, the conversation in a centred column (max 84rem), the input bar fixed at the bottom.
- **Empty state:** the assistant's symbol, the headline "Ihre Frage. Sofort beantwortet." (second half in Alpine Blue) and four mist pills with example questions. No explanatory copy.
- **Messages:** the visitor's question sits right in a mist bubble (2.4rem radius, one tight corner). The answer is plain text on the left across the column, without bubble or avatar, in body-lg with 1.55 line-height. Under every answer a secondary pill leads to the Erstgespräch.
- **Input bar:** white field with a 1px mist-200 border and 3.2rem radius, Alpine Blue outline on focus, the round blue send button inside on the right. Below it one small grey line: the privacy hint plus Datenschutz, Impressum and Cookie-Einstellungen.
- **Bit (`.bit`, `assistent.html`):** our character as a flat 2D pixel figure on a 24 x 24 grid (inline SVG, source `Material/minis-website/zwei_d.py`), moved by `chat.js` in whole pixels, one frame every 90 ms, like an old computer game. Large above the greeting; after the first question he stands on the input bar and stays there. Idle: looks around, blinks, lifts an arm. Click on the bar: one jump. Typing: taps his feet. Waiting: walks up and down the bar. While the answer streams in he stands still. Reduced motion: always still, the waiting text is shown.
- Each question is answered on its own (the assistant never sees the conversation). Answers are inserted as plain text.

### Project Card (signature)
The showcase of the site. Each card has:
- a portrait preview (365/420, `rounded.md`) containing a miniature showreel built in the client's own brand (device mock-ups, video, CSS 3D scenes);
- title and subtitle below.
Order on the homepage: MAT Elektrotechnik (client project) as a wide card on top, below it the four design projects Kontorhaus, SCHLOTZ, Isarwave, Ladehof. Tags name the client's industry and the deliverable, never "Konzeptprojekt"; the subtitle reads "Sector · what the site does" in plain owner language. The reel plays on hover on desktop. On touch it plays while at least 60% of the card is visible and stops the moment it leaves. Media is lazy-loaded, and posters are WebP.

**Services on the homepage (`.s-stapel`, since 24 Dec 2026):** modelled on the services section of kota.co.uk, chosen by the owner. Six large white cards (Websites, SEO & Werbung, KI-Assistenten, 3D, Logo & Inhalte, Betreuung) stick below the header and slide over each other on scroll; the covered card shrinks and fades (`--q`), the pictures of the arriving card slide into place (`--p`), both set in `start.js`. Left: a very large title and the services as pill links, **no body copy**. Right: a dark plate with one large round corner, filled with overlapping real work (project screens, our own assistant, our 3D pictures, our portraits). The card "3D" keeps the shape of the others but has a wider plate, filled edge to edge by our own film "Orbit" in full length (50 s, `.s-stapel__clip--voll`, crop follows the action); it starts from the beginning when the card has arrived, with music as soon as the browser allows sound, no buttons, a click on the film turns the sound off and on; videos belong to "Logo & Inhalte". Both have moving pictures (`[data-clip]`, play only while in front). The card "SEO & Werbung" has no plate either: the owner's concept "München 3D" (`Konzepte/Google-Werbung/Muenchen-3D`), a miniature city that builds up in 3.5 s as a silent video on the white card, from the start every time the card comes to the front, reset when it is covered or out of view, with search bar and result as HTML on top (`[data-stadt]`); hovering or focusing "SEO" or "Werbeanzeigen" switches between the organic and the sponsored result, a click opens the page. The café is the only approved fictional example and uses a `.example` address. The card "KI-Assistenten" has no plate: five of our own Minis (Kipp, Bit, Byte, Orbit, Flocke), small and flat in 2D, walk around directly on the white card and talk (`[data-buehne]`, texts in `data-szenen`). Sometimes two talk, sometimes three, sometimes two pairs at once; the others stand quietly or go for a walk. Never invented businesses, customer chats or search results. Behind the cards a still light in brand blue with a touch of alpenglow orange. Low windows and reduced motion: cards simply follow each other. In English, links to German-only pages carry "(DE)".

**No FAQ (since 25 Dec 2026):** the owner removed the FAQ page, menu item and all question sections on every page. Do not add new ones. `/faq` redirects to the assistant; the old state is in `~/Archiv/webgipfel-faq-2026-12-25`.

**One look on every page (`assets/einheit.css`, since 25 Dec 2026):** the hero of the homepage is the model for all pages, DE and EN. Headings 700 with -.045 to -.05em tracking in three sizes (`--e-held`, `--e-schluss`, `--e-titel`), ink `#1A2333`, blue `#2F5B95`, small spaced labels without a box, grey body text, all buttons and chips as boxes with 1.2rem corners and an arrow, no pills, no all-caps headings. The file is loaded last on every page, so new pages need it too. Exempt: scenes that imitate something else (showreels, brand studies, ÉCHO, Google search bars).

**Services in six groups (since 25 Dec 2026):** homepage cards, `leistungen.html` (`.lp-punkt`), menu submenu and footer all use the same six groups: Websites, SEO & Werbung, KI-Assistenten, 3D, Logo & Inhalte, Betreuung. Every group links straight to a page, never to a row on `leistungen.html` (since 28 Dec 2026, owner: no extra click). Groups with several pages open the first one (Webdesign, SEO, Logo), and the switch `.wg-wahl` at the top of each page leads to the others; it replaces the small label above the heading. Changing pages through the switch is a calm fade (`assets/wahl.js` in the `<head>`, styles at the end of `einheit.css`): the switch stays still, the old page fades out before the new one fades in, and the new hero skips its entrance animation. All other page changes keep their own transition. Exception: in English, groups that only have German pages still link to their row on `en/leistungen.html`. Change all four places together (DE and EN; the English menu has no submenu).

**ÉCHO (`.echo`, since 25 Dec 2026):** the card "Websites" shows the owner's concept "Vom Heft zur Website" (`Konzepte/Websites`): an 11 s loop in real HTML, CSS and SVG (`assets/echo.css`, `assets/echo.js`, photos in `assets/bild/echo/`), directly on the white card. A tilted fashion magazine opens in 3D, the spread becomes a website, the website turns and separates into four layers, closes again, scrolls once and fades into the next loop. The cover is cut into six nested strips so the paper bends. One Web Animations timeline, only transform, opacity, clip-path and filter. Plays only while the card is in front, pauses at its position otherwise. No controls, no captions, no browser frame. Reduced motion or no script: the finished website as a still. ÉCHO is an invented magazine.

**SEO page (`seo.html`, `en/seo.html`, since 25 Dec 2026):** the owner's concept "SEO mit ÉCHO" (`Konzepte/SEO`). The invented magazine ÉCHO from the homepage card runs through the whole page as live HTML, never as a screenshot. `data-seite` on `.echo` picks one of three pages (0 magazine, 1 photo series, 2 studio); the three `.s-btn` in the intro switch search text, result and website, and the choice does not affect the rest of the page. "Wie funktioniert es?" shows Aleksandar's list of search results (restored on 28 Dec 2026 at his request) with ÉCHO as the entry that climbs with every step and grows into a large result over three rows at the top. Its search term is fixed and does not follow the choice above. Further down: two phones loading the same ÉCHO page (labelled as simulated), a search term that turns "Startseite" into a proper page title, and an invented business profile. Always label ÉCHO as invented. Styles in `assets/seo-echo.css` on top of `seo.css` (shared with `werbeanzeigen.html`, do not change it for this page) and `echo.css`; behaviour in `assets/seo.js`.

**Website care page (`betreuung.html`, `en/betreuung.html`, since 25 Dec 2026):** role model idstudio.co.uk in the site's blues. The invented café "Café Wolkenmilch" is live HTML (`.cafe`, sized in `cqw`), never a screenshot. `data-monat` 0 to 5 sets its look (March, May, August, October, December, February); the pinned section "Ein Jahr" follows the scroll and also moves wall colour and window light. In the intro a switch turns the blueprint (`.pf-entwurf`) into the finished page. Four messages change the example page, a second tap undoes it. Removed for three days in the regrouping, back since 28 Dec 2026 without its question section and with `einheit.css`. The five package cards stack with their titles left visible. Always label the café as invented. Do not state hours per month, backup interval, outage monitoring or weekend help, these are not decided. Styles in `assets/pflege.css` on top of `seo.css`, behaviour in `assets/pflege.js`, photos (CC0) in `assets/pflege/`. `kontakt.html?thema=Betreuung` preselects the topic.

**Brand studies (`.wg-studie`, since 25 Dec 2026):** the card "Logo & Inhalte" and the intros of `logo.html` and `inhalte.html` share one component (`assets/studie.css`, `assets/studie.js`, media in `assets/bild/studien/`). Card (concept 4): three rotated paper objects directly on the white card, starting with Flect as the large looping film, Orbita as poster and nuva as ticket. A click on poster or ticket makes that brand the main one; order nuva, vyro, murmur, flect, orbita, the next brand is the poster, the one after it the ticket. The film cannot be operated. Logo page: the film plays once, five selectable steps, five studies. Content page: one photo as website banner, square post and 9:16 story, no video. The chosen study travels in the URL (`?studie=`). All five brands are invented; the two subpages label them "Freie Markenstudie", the card carries no caption, no playback bar and no pause on click (owner's decision).

**Isarwave tile:** a 10.4 s looping film (`isarwave-film.mp4`, `-klein` for phones) rendered from the real reference site: camera dives through the particle brain into the website, passes hero, wave field and Munich, and returns to its first frame. No figures or data in it. The still image is the film's first frame.

**Design projects grid (`.s-raster`, since 24 Dec 2026, after exoape.com):** the large word "Designprojekte" (Inter Tight 500, 10vw), then four tiles in four sizes (44.5, 30, 38.5 and 28.5% of the window width), staggered with plenty of white (all measures in `--e`, 1% of the window width, fixed from 1920px). Tiles 1, 3 and 4 line up with the edges of the MAT card above. **Glass edge:** outer radius 3.2rem (2.4rem below 768px) with a 1.4rem ring of frosted glass lying on top of the reel, so the project shows through it blurred and tints it; a fine white inner line, a hairline and a soft Night Ridge shadow finish it. No coloured glows around the tiles. No tags, numbers or buttons on these tiles: name, "Designprojekt" and sector stand in one small line below, which appears on hover and is always visible on touch. While scrolling, each tile glides in from the right; tiles 2 and 4 also drift vertically at their own pace. The cursor turns into a round "Ansehen" label. On click the project page slides in at an angle from below while the homepage tilts away and darkens (`assets/uebergang.css`, cross-document view transition; other browsers simply load the page). On touch only the reel nearest to the middle of the screen plays. Below 768px one column. Reduced motion: no glide, no drift, no transition.

### Enquiry Tile
The cell after the last project in the grid: an Alpine Blue tile (`rounded.md`, same 365/420 ratio as a card preview on desktop) with the two founders' round avatars at the top, a large question headline, one line on what happens next ("innerhalb von 24 Stunden") and an inverse pill button. On mobile it follows the last project as a mid-page call to action.

### Closing Panel
Centred on Night Ridge: headline (second line in muted white), the two founders' avatars overlapping with their names and the 24-hour reply promise, then the inverse "Projekt anfragen" pill next to the plain email link. No phone number.

### Alpine Panorama Footer (signature)
Built after the footer of airlst.com, with our own scene. A full-bleed panorama of Munich on a winter night (Siegestor, Friedensengel, Neues Rathaus, Alter Peter, Frauenkirche, Olympiastadion roof, Olympiaturm, Isar bridges, Alps, moon). It was painted with Higgsfield / Nano Banana 2.1 and is served as WebP in 1200/2400/3600 widths. The top fades into the Night Ridge closing panel, and the bottom fades into the footer's deeper night navy (#0a0e2c).

A canvas overlay animates three things:
- falling snow;
- a third of the detected window lights (`assets/footer-lichter.json`), which switch off and on, while some others softly glow;
- the Isar, which flows through gently wobbling image rows and drifting glints.

It runs only while the panorama is in view and stays still under reduced motion.

Below the panorama sit:
- a brand column (logo, short text, address) with a hairline divider;
- three columns (Leistungen, Agentur, Kontakt), each headed by a small spaced uppercase label;
- a legal row: Impressum, Datenschutz and Kunden-Login on the left, "© 2026 webgipfel, München" on the right.

## Do's and Don'ts

### Do:
- **Do** keep Alpine Blue (#1f5aa6) as the only accent on webgipfel's own UI, and use it for actions and single emphasised words.
- **Do** set every text in Inter Tight, with negative tracking on headlines (-0.02em to -0.03em).
- **Do** use pill buttons (5.8rem high) with the rising-fill and rolling-label hover, and only under `pointer: fine`.
- **Do** separate layers with tone (white → mist → Glacier Ice → Night Ridge) instead of shadows.
- **Do** give every scroll or hover animation a `prefers-reduced-motion` fallback and keep touch targets at least 44px.
- **Do** let reference cards speak in the client's own brand inside their rounded 2rem frame.

### Don't:
- **Don't** add new accent colours, gradients or decorative colour to webgipfel's own surfaces.
- **Don't** add drop shadows to cards, tiles or buttons at rest.
- **Don't** set headlines in uppercase or add a second typeface.
- **Don't** play card animations or videos automatically on desktop; they start on hover only.
- **Don't** use hard edges where the system uses soft ones: no square buttons, no sharp-cornered tiles.
