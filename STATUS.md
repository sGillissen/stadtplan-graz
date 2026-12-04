# Stadtplan Graz — Status

**Letzte Aktualisierung:** 04.12.2026
**Slug:** `stadtplan-graz`
**Kontext:** `./CONTEXT.md`
**Repo:** GitHub `sGillissen/stadtplan-graz`
**Deployment:** [stadtplan-graz.pages.dev](https://stadtplan-graz.pages.dev) (Cloudflare Pages, Auto-Deploy bei Push auf `main`)

## Aktueller Stand

Interaktiver Stadtplan mit wählbarem Gebiet (**Graz**, **Graz-Umgebung**: ganzer Bezirk, 36 Gemeinden, **Bezirk Leibnitz**: 29 Gemeinden), Straßenverläufen, Adress-Suche und POI-Layern (Seniorenheime, Spitäler, Schulen, Bezirke bzw. Gemeinden). Startseite zeigt direkt die Kartenansicht.

**Architektur:** Vite + React + TypeScript + Tailwind (SPA), Leaflet für die Karte (OpenStreetMap-Tiles), Supabase als Backend (Auth + DB, aktuell nicht aktiv genutzt).

## Offene Punkte

| Prio | Thema |
|---|---|
| offen | **Leibnitz, Lagen nachschärfen** — 7 Einrichtungen tragen „(Lage ungefähr)“ (VS Empersdorf, VS Laubegg, SeneCura Schwarzau, Gepflegt Wohnen Allerheiligen, Betreutes Wohnen Gralla und Ehrenhausen u. a.): Adresse war nur bis Straße/Ortsteil auffindbar |
| offen | **Pflegeheimliste des Landes ist vom 11.06.2025** — bei Gelegenheit gegen eine neuere Fassung prüfen (betrifft Graz-Umgebung und Leibnitz) |
| offen | **Graz-Umgebung, Entscheidungen von Sven:** Schwarzl Klinik (Laßnitzhöhe, nicht im Krankenanstalten-Verzeichnis) aufnehmen? Lebenswelten Kainbach unter Seniorenheime belassen? LKH-Standort Hörgas (im Verzeichnis ohne Betten, heute Facharztzentrum) aufnehmen? |
| offen | **Graz-Umgebung, Lagen nachschärfen** — 5 Einrichtungen tragen „(Lage ungefähr)“: VS Feldkirchen, VS Kalsdorf, VS Pirka, Haus Weinitzen, Gepflegt Wohnen Hart |
| niedrig | **Exposé-Überreste** — `CreateExpose.tsx`, `PDFTemplate.tsx` u. a. liegen im Repo, Einbindung ungeprüft |
| niedrig | **Quiz-Dateien aufräumen** — `Home.tsx`, `QuizLocation.tsx`, `QuizName.tsx`, `Progress.tsx`, `useProgress.ts`, `streets.ts` liegen noch im Repo (tree-shaked) |
| optional | **Adress-Suche am Handy** — das Suchfeld ist dort ausgeblendet; „Route“ zu einer Adresse geht nur am Desktop |
| optional | **Weitere POI-Layer** — Apotheken, Kindergärten etc. leicht ergänzbar dank generischem `poiMarkers`-System |
| optional | **Bekannte Straßen geräteübergreifend** — aktuell nur localStorage; bei Bedarf Supabase-Anbindung |
| optional | **Bottom-Sheet Drag-Geste** — derzeit nur Toggle-Button (3 States); Drag-Geste später nachrüstbar |

## Verlauf

### 04.12.2026 — Session 17
- ✅ **Gebiets-Auswahl:** Dropdown im Kopf (Graz / Graz-Umgebung), Wahl wird im Browser gemerkt; jedes Gebiet lädt als eigener Chunk. Graz unverändert (147 H+N, 17 Bezirke, 26 Heime, 11 Spitäler, 146 Schulen), alte „bekannt“-Häkchen bleiben gültig
- ✅ **Graz-Umgebung:** 483 Straßen in 4 Gemeinden (20 Haupt, 13 Neben, 450 übrige), Gemeindegrenzen statt Bezirke. Einteilung am Land: Haupt = Bundes-/Landesstraßen, Neben = Verbindungsstraßen, Übrige inkl. benannter Zufahrten
- ✅ **Gemeinde in der Liste** (grau am Eintrag) + Gemeinde-Filter neben „Liste filtern…“; gleichnamige Straßen in verschiedenen Gemeinden sind getrennte Einträge mit eigenem Häkchen
- ✅ **Einrichtungen geprüft** gegen Schulverzeichnis des Bundes, Pflegewohnheim-Liste des Landes und Krankenanstalten-Verzeichnis: 6 Schulen, 5 Pflege/Betreutes Wohnen, 1 Spital. OSM allein war lückenhaft (2 Pflegeheime fehlten, „Sanatorium“ und „Luisenheim“ sind keine eigenen Kliniken)
- ✅ **Bezirk Leibnitz:** 29 Gemeinden, 3.438 Straßen (210 Haupt, 68 Neben), Gemeindegrenzen. Einrichtungen geprüft gegen dieselben drei amtlichen Quellen plus Landesliste „Betreutes Wohnen“: 72 Schulen, 22 Pflegeheime, 9 Betreutes Wohnen, LKH Wagna. Datenskript kann jetzt ganze Bezirke (eine Zeile mit Bezirks-Relation und Gemeindekennzahl)
- ✅ **Graz-Umgebung auf den ganzen Bezirk erweitert** (Svens Hinweis: es fehlten Pflegeheime – sie lagen in den 32 nicht erfassten Gemeinden): 36 Gemeinden, 4.709 Straßen, 78 Schulen, 32 Pflegeheime, 16 Betreutes Wohnen, 7 Spitäler/Reha-Kliniken. Schlüssel der ersten vier Gemeinden unverändert, alte Häkchen gültig
- ✅ **Route in Google Maps:** Link im Popup jedes Pins, in der Fußzeile der Liste bei gewählter Straße und nach einer Adress-Suche. Öffnet Google Maps mit dem Ziel, Start = eigener Standort. Kein eigener Routenplaner (bewusst: kein Dienst, keine Kosten). Suchtreffer heißen jetzt „Dorfplatz 20“ statt „20“
- ✅ **Handy (Symbol am Home-Bildschirm):** „Route“ ist ein blauer Knopf, Fußzeile hält Abstand zum Home-Balken, Kopfzeile zum Bereich der Statusleiste (`viewport-fit=cover` + `env(safe-area-inset-…)`, `theme-color` weiß). Der Schleier blieb – siehe nächster Punkt
- ✅ **Handy, zweiter Anlauf:** Kopfzeile verschwand nach Tippen ins Suchfeld und der Schleier blieb. Seite jetzt festgenagelt (`body` fixed, `h-full` statt `h-screen`, Zurückspringen nach Tastatur in `main.tsx`); in der Home-Bildschirm-App weißer Streifen über der Kopfzeile. Von Sven am iPhone bestätigt
- ✅ **Route ohne Aufklappen (Handy):** Bei gewählter Straße zeigt die zugeklappte Leiste Straßenname + Gemeinde (Tipp öffnet die Liste) und rechts den „Route“-Knopf. Von Sven am iPhone bestätigt
- ✅ **Datenskript im Repo:** `scripts/gebiet-daten.mjs` (Overpass mit Ausweichservern, Zuordnung der Wege zur Gemeinde über die Grenzpolygone)

### 03.05.2026 — Session 16
- ✅ **Bekannte Straßen markieren:** Checkbox pro Straße in der Sidebar (links neben Typ-Punkt); Persistenz in `localStorage` (Key `stadtplan_known_streets`); bekannte Straßen werden in der Liste gedimmt; neuer Filter-Button „Nur unbekannte" als eigene Zeile unter den Typ-Filtern (kostet keine Breite); Footer zeigt Anzahl bekannter Straßen
- ✅ **Mobile-Layout (Bottom-Sheet-Pattern):** Karte vollflächig, Sidebar als Bottom-Sheet mit 3 States (zu/peek/voll) per Toggle-Button; Auto-Collapse nach Klick auf Straße oder Suchergebnis; Header auf Mobile mit Icon-only-Chips; Touch-Targets vergrößert (Listeneintrag py-3, Checkbox 20×20); iOS-Auto-Zoom auf Inputs verhindert (font-size 16px); Default-Sheet-State auf Mobile = voll; Adress-Suche (Nominatim) auf Mobile ausgeblendet (Suche läuft nur via Listen-Filter)

### 16.04.2026 — Session 15
- ✅ **Alle Straßen als 4. Button:** 1.997 zusätzliche Straßen (tertiary, residential, living_street, unclassified, pedestrian) aus Overpass API; neue Datei `streetRoutesAll.ts` (1,4 MB) wird per Lazy-Load (`import()`) erst beim Klick auf „Alle" geladen → eigener Vite-Chunk, kein Impact auf initiale Ladezeit; Buttons umbenannt: H+N / Haupt / Neben / Alle
- ✅ **146 Schulen als neuer POI-Layer:** Daten extrahiert von schulverzeichnis.eu; 7 Kategorien (Volksschule, Sonderschule, Mittelschule, Gymnasium, BHS, Hochschule, Musikschule) mit je eigener Pin-Farbe; Toggle-Button `🎓 Schulen (146)` im Header; Koordinaten via Nominatim geocodiert

### 14.04.2026 — Session 14
- ✅ **Layout-Bug-Fix beim Zoomen mit Pins:** Header + Sidebar verschwanden beim Zoomen, wenn POI-Layer aktiv waren. Ursache: Flex-Kinder haben per Default `min-width/min-height: auto` → Leaflet-Inhalte konnten den Flex-Container aufblasen und Geschwister-Elemente aus dem Viewport drücken. Fix: `min-w-0 min-h-0` auf beide `flex-1`-Container, zusätzlich `overflow-hidden` auf den Map-Wrapper und global `overflow:hidden` auf `html/body` als Sicherheitsnetz
- ✅ **17 Stadtbezirke als neuer Layer:** Toggle-Button `🏛 Bezirke (17)` im Header; Polygone aus OSM Overpass (relation 34719, `admin_level=9`); statische Datei `src/data/bezirke.ts` (~150 kB) mit 6-Farben-Palette (rotierend), 18% Füllung, Tooltip „Nr. Name"
- ✅ **Wichtige OSM-Erkenntnis:** Graz ist „Statutarstadt" → OSM-`admin_level=6` (nicht 8!). Deshalb schlugen die ersten Overpass-Queries mit `area["name"="Graz"]["admin_level"="8"]` fehl. Lösung: Relation-ID direkt verwenden (`area(3600034719)`). Für alle künftigen OSM-Abfragen auf Graz gilt: Graz = `admin_level=6`, Stadtbezirke = `admin_level=9`
- ✅ **GrazMap erweitert:** Neue Prop `polygons` (React-Leaflet `Polygon` mit `rings: [number,number][][]`); zuerst gerendert, damit Straßen + Marker darüber liegen

### 14.04.2026 — Session 13
- ✅ **Straßenverläufe vervollständigt:** Overpass-Abfrage auf alle Highway-Typen erweitert (primary, secondary, tertiary, residential, unclassified); 3.063 Segmente; Straßen wie Jahngasse jetzt komplett dargestellt
- ✅ **Favicon + Titel:** Neues SVG-Karten-Icon statt Lovable-Logo; Titel „Stadtplan Graz"
- ✅ **26 Seniorenheime als POI-Layer:** Toggle-Button im Header; grüne Marker (GGZ/städtisch) + blaue Marker (privat); Klick → Popup mit Name, Adresse, Telefon, Kategorie; Quellen: PDF Sozialamt + kliniken.de
- ✅ **11 Spitäler als POI-Layer:** Zweiter Toggle-Button; rote Marker (öffentlich) + violette Marker (Privatkliniken); Klick → Popup; Quelle: kliniken.de
- ✅ **Leaflet z-Index-Fix:** `isolation: isolate` auf dem Karten-Container verhindert, dass Leaflet-Panes (z-200 bis z-800) Header/Sidebar überdecken
- ✅ **Sonstige-Filter entfernt:** Keine tertiary-Straßen in den Daten, Button hatte keine Funktion
- ✅ **GrazMap um `poiMarkers`-Prop erweitert:** Generische POI-Marker mit SVG-Pin-Icons und Popup-Support; weitere Kategorien leicht ergänzbar

### 14.04.2026 — Session 12
- ✅ Quiz-Bereich komplett entfernt; `/` zeigt direkt MapView; Nominatim-Suche wiederhergestellt

### 14.04.2026 — Session 11
- ✅ Stadtplan-Menüpunkt; 130+ Straßenverläufe via Overpass API; Sidebar mit Filter + Typ-Buttons; GrazMap-Erweiterung
