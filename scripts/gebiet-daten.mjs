#!/usr/bin/env node
// Erzeugt die Straßen- und Grenzdaten eines Gebiets aus OpenStreetMap (Overpass API).
//
// Aufruf:   node scripts/gebiet-daten.mjs graz-umgebung
// Ergebnis: src/data/gebiete/<gebiet>/strassen-hn.ts   (Haupt- und Nebenstraßen, sofort geladen)
//           src/data/gebiete/<gebiet>/strassen-alle.ts (alle übrigen, erst bei Klick auf „Alle“)
//           src/data/gebiete/<gebiet>/grenzen.ts       (Gemeindegrenzen als Polygone)
//
// Rohdaten werden in scripts/.cache/ zwischengespeichert (nicht im Repo). Zum Neuabruf den Ordner löschen.
// Einrichtungen (Schulen, Heime, Spitäler) werden NICHT erzeugt, sondern von Hand in
// src/data/gebiete/<gebiet>/einrichtungen.ts gepflegt und gegen offizielle Listen geprüft.

import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CACHE = join(ROOT, "scripts", ".cache");

// ── Gebiete ────────────────────────────────────────────────────────────────
// rel = OSM-Relation der Gemeindegrenze (admin_level=8). Suche:
//   rel["boundary"="administrative"]["admin_level"="8"]["name"~"…"];out tags;
// Achtung Schreibweise: „St. Marein bei Graz“ steht in OSM mit „St.“, nicht „Sankt“.
const GEBIETE = {
  // Bis 04.12.2026 nur vier Gemeinden (Kainbach 34878, Laßnitzhöhe 34880, Nestelbach 3813847, St. Marein 3815771),
  // als Liste eingetragen: "graz-umgebung": { gemeinden: [{ name: "Kainbach", rel: 34878 }, …] }
  // Diese Listen-Form gibt es weiterhin für Gebiete, die kein ganzer Bezirk sind.
  // Ganzer politischer Bezirk: Gemeinden werden über die Gemeindekennzahl (ref:at:gkz) selbst gesucht.
  // bezirk = OSM-Relation der Bezirksgrenze (admin_level=6), gkz = Anfang der Gemeindekennzahlen
  // grenzAbstand: Mindestabstand der Grenzpunkte in Grad (0.0003 ≈ 30 m) – bei großen Gebieten gröber, spart Dateigröße
  leibnitz: { bezirk: 36182, gkz: "610", grenzAbstand: 0.0003 },
  "graz-umgebung": { bezirk: 34676, gkz: "606", grenzAbstand: 0.0003 },
};

/** Gemeindenamen für Liste und Filter kürzen: „Sankt Veit in der Südsteiermark“ → „St. Veit“ */
const kurzname = (n) => n.replace(/Sankt /g, "St. ").replace(/ (an der|am|im|in der|in|bei|ob) .+$/, "");

// ── Einteilung der Straßen am Land ─────────────────────────────────────────
// Haupt  (primary):   Bundes- und Landesstraßen = OSM primary/secondary oder Straßennummer B…/L…
// Neben  (secondary): Verbindungsstraßen zwischen Ortsteilen = OSM tertiary ohne Nummer
// Übrige (other):     Gemeinde-, Wohnstraßen, benannte Zufahrten
// Nicht aufgenommen:  Autobahn, Feld- und Waldwege, Wege ohne Namen
const KLASSEN = ["trunk", "primary", "secondary", "tertiary", "unclassified", "residential", "living_street", "pedestrian", "service"];
function einteilen(tags) {
  const k = tags.highway.replace("_link", "");
  if (k === "trunk" || k === "primary" || k === "secondary") return "primary";
  if (/^[BL]\s?\d/.test(tags.ref || "")) return "primary";
  if (k === "tertiary") return "secondary";
  return "other";
}
const RANG = { primary: 0, secondary: 1, other: 2 };

// ── Overpass mit Ausweichservern und Wartezeit ─────────────────────────────
// Der Hauptserver ist oft überlastet (502/504). Deshalb mehrere Server und wachsende Pausen.
const SERVER = [
  "https://overpass-api.de/api/interpreter",
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
];
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

async function overpass(cacheName, query) {
  mkdirSync(CACHE, { recursive: true });
  const datei = join(CACHE, cacheName);
  if (existsSync(datei)) return JSON.parse(readFileSync(datei, "utf8"));
  for (let versuch = 1; versuch <= 6; versuch++) {
    for (const server of SERVER) {
      try {
        // curl statt fetch: verlässlichere Zeitlimits bei hängenden Servern
        const out = execFileSync(
          "curl",
          ["-s", "-m", "180", "-A", "stadtplan-datenabruf/1.0", server, "--data-urlencode", "data=" + query],
          { maxBuffer: 512 * 1024 * 1024 }
        ).toString();
        const json = JSON.parse(out); // Fehlerseiten sind kein JSON → catch
        writeFileSync(datei, out);
        return json;
      } catch {
        console.error(`  … ${new URL(server).host} antwortet nicht (Versuch ${versuch})`);
      }
    }
    await pause(versuch * 20000);
  }
  throw new Error("Overpass nicht erreichbar: " + cacheName);
}

// ── Geometrie ──────────────────────────────────────────────────────────────
const r5 = (x) => Math.round(x * 1e5) / 1e5;

/** Offene Wege einer Grenz-Relation an gemeinsamen Endpunkten zu Ringen verketten */
function ringeBauen(wege) {
  const rest = wege.map((w) => w.slice());
  const ringe = [];
  const gleich = (a, b) => a[0] === b[0] && a[1] === b[1];
  while (rest.length) {
    let ring = rest.shift();
    let gefunden = true;
    while (!gleich(ring[0], ring[ring.length - 1]) && gefunden) {
      gefunden = false;
      for (let i = 0; i < rest.length; i++) {
        const w = rest[i];
        const ende = ring[ring.length - 1];
        if (gleich(w[0], ende)) ring = ring.concat(w.slice(1));
        else if (gleich(w[w.length - 1], ende)) ring = ring.concat(w.slice().reverse().slice(1));
        else continue;
        rest.splice(i, 1);
        gefunden = true;
        break;
      }
    }
    if (ring.length > 3) ringe.push(ring);
  }
  return ringe;
}

/** Punkte ausdünnen: Mindestabstand ~10 m (reicht für die Darstellung, spart Dateigröße) */
function ausduennen(ring, minGrad = 0.0001) {
  const out = [ring[0]];
  for (const p of ring) {
    const l = out[out.length - 1];
    if (Math.abs(p[0] - l[0]) > minGrad || Math.abs(p[1] - l[1]) > minGrad * 1.4) out.push(p);
  }
  out.push(ring[ring.length - 1]);
  return out;
}

function imRing(p, ring) {
  let innen = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [yi, xi] = ring[i], [yj, xj] = ring[j];
    if (yi > p[0] !== yj > p[0] && p[1] < ((xj - xi) * (p[0] - yi)) / (yj - yi) + xi) innen = !innen;
  }
  return innen;
}

// ── Hauptlauf ──────────────────────────────────────────────────────────────
const slug = process.argv[2];
const gebiet = GEBIETE[slug];
if (!gebiet) {
  console.error("Aufruf: node scripts/gebiet-daten.mjs <gebiet>\nBekannt: " + Object.keys(GEBIETE).join(", "));
  process.exit(1);
}

// 0. Bei ganzen Bezirken: Gemeinden suchen
if (gebiet.bezirk) {
  const d = await overpass(
    `gemeinden_${slug}.json`,
    `[out:json][timeout:90];rel["boundary"="administrative"]["admin_level"="8"]["ref:at:gkz"~"^${gebiet.gkz}"];out tags;`
  );
  gebiet.gemeinden = d.elements
    .map((e) => ({ name: kurzname(e.tags.name), rel: e.id }))
    .sort((a, b) => a.name.localeCompare(b.name, "de"));
  if (new Set(gebiet.gemeinden.map((g) => g.name)).size !== gebiet.gemeinden.length) throw new Error("Gekürzte Gemeindenamen nicht eindeutig");
  console.log(`${gebiet.gemeinden.length} Gemeinden: ${gebiet.gemeinden.map((g) => g.name).join(", ")}\n`);
}

// 1. Gemeindegrenzen (bei Bezirken alle in einer Abfrage)
const grenzen = [];
const alleGrenzen = gebiet.bezirk
  ? await overpass(`grenzen_${slug}.json`, `[out:json][timeout:180];rel(id:${gebiet.gemeinden.map((g) => g.rel).join(",")});out geom;`)
  : null;
for (const g of gebiet.gemeinden) {
  const d = alleGrenzen
    ? { elements: alleGrenzen.elements.filter((e) => e.id === g.rel) }
    : await overpass(`grenze_${g.rel}.json`, `[out:json][timeout:120];rel(${g.rel});out geom;`);
  const wege = d.elements[0].members
    .filter((m) => m.type === "way" && m.role !== "inner" && m.geometry)
    .map((m) => m.geometry.map((p) => [p.lat, p.lon]));
  const ringe = ringeBauen(wege);
  if (!ringe.length) throw new Error("Keine Grenze für " + g.name);
  grenzen.push({ name: g.name, ringe });
  console.log(`Grenze ${g.name}: ${ringe.length} Ring(e), ${ringe.reduce((s, r) => s + r.length, 0)} Punkte`);
}
const gemeindeVon = (p) => grenzen.find((g) => g.ringe.some((r) => imRing(p, r)))?.name;

// 2. Straßen je Gemeinde abrufen, Wege nur einmal zählen
const wege = new Map();
// Bei Bezirken eine einzige Abfrage über die Bezirksfläche, sonst eine je Gemeinde
const abfragen = gebiet.bezirk ? [{ rel: gebiet.bezirk }] : gebiet.gemeinden;
for (const g of abfragen) {
  const d = await overpass(
    `str_${g.rel}.json`,
    `[out:json][timeout:180];area(${3600000000 + g.rel})->.a;way(area.a)["highway"~"^(${KLASSEN.join("|")})(_link)?$"]["name"];out tags geom;`
  );
  // Reine Zahlen als „Name“ (z. B. „61“) sind Erfassungsfehler in OSM, keine Straßennamen
  for (const w of d.elements) if (w.tags?.name && !/^\d+$/.test(w.tags.name.trim()) && KLASSEN.includes(w.tags.highway.replace("_link", ""))) wege.set(w.id, w);
}

// 3. Jeden Weg der Gemeinde zuordnen, in der die meisten seiner Punkte liegen.
//    Wege, die überwiegend außerhalb des Gebiets liegen (z. B. Grazer Straßen an der Grenze), fallen weg.
const strassen = new Map(); // "Gemeinde|Name" → { name, gemeinde, type, segments }
let ausserhalb = 0;
for (const w of wege.values()) {
  const pts = w.geometry.map((p) => [p.lat, p.lon]);
  const zaehler = {};
  for (const p of pts) {
    const g = gemeindeVon(p) || "";
    zaehler[g] = (zaehler[g] || 0) + 1;
  }
  const gemeinde = Object.entries(zaehler).sort((a, b) => b[1] - a[1])[0][0];
  if (!gemeinde) { ausserhalb++; continue; }
  const key = gemeinde + "|" + w.tags.name;
  const typ = einteilen(w.tags);
  const s = strassen.get(key) || { name: w.tags.name, gemeinde, type: typ, segments: [] };
  if (RANG[typ] < RANG[s.type]) s.type = typ; // höchste Klasse der Teilstücke zählt
  s.segments.push(pts.map(([a, b]) => [r5(a), r5(b)]));
  strassen.set(key, s);
}

const liste = [...strassen.values()].sort((a, b) => a.name.localeCompare(b.name, "de") || a.gemeinde.localeCompare(b.gemeinde, "de"));
const hn = liste.filter((s) => s.type !== "other");
const alle = liste.filter((s) => s.type === "other");

// 4. Dateien schreiben
const ziel = join(ROOT, "src", "data", "gebiete", slug);
mkdirSync(ziel, { recursive: true });
const kopf = `// Automatisch erzeugt von scripts/gebiet-daten.mjs aus OpenStreetMap (Overpass API) – nicht von Hand ändern.\n// Stand: ${new Date().toISOString().slice(0, 10)}\n`;
const zeile = (s) => `  { name: ${JSON.stringify(s.name)}, gemeinde: ${JSON.stringify(s.gemeinde)}, type: "${s.type}", segments: ${JSON.stringify(s.segments)} },`;
const schreibe = (datei, konstante, eintraege) =>
  writeFileSync(
    join(ziel, datei),
    `${kopf}import type { StrasseRoh } from "../typen";\n\nexport const ${konstante}: StrasseRoh[] = [\n${eintraege.map(zeile).join("\n")}\n];\n`
  );
schreibe("strassen-hn.ts", "strassenHN", hn);
schreibe("strassen-alle.ts", "strassenAlle", alle);
writeFileSync(
  join(ziel, "grenzen.ts"),
  `${kopf}import type { Flaeche } from "../typen";\n\nexport const grenzen: Flaeche[] = [\n${grenzen
    .map((g) => `  { label: ${JSON.stringify(g.name)}, rings: ${JSON.stringify(g.ringe.map((r) => ausduennen(r, gebiet.grenzAbstand).map(([a, b]) => [r5(a), r5(b)])))} },`)
    .join("\n")}\n];\n`
);

// 5. Übersicht
console.log(`\n${slug}: ${liste.length} Straßen (${ausserhalb} Wege außerhalb verworfen)`);
for (const g of gebiet.gemeinden) {
  const z = (t) => liste.filter((s) => s.gemeinde === g.name && s.type === t).length;
  console.log(`  ${g.name.padEnd(14)} Haupt ${String(z("primary")).padStart(3)} | Neben ${String(z("secondary")).padStart(3)} | Übrige ${String(z("other")).padStart(4)}`);
}
const lat = grenzen.flatMap((g) => g.ringe.flat().map((p) => p[0]));
const lng = grenzen.flatMap((g) => g.ringe.flat().map((p) => p[1]));
console.log(`  Ausdehnung: Süd ${Math.min(...lat).toFixed(3)} Nord ${Math.max(...lat).toFixed(3)} West ${Math.min(...lng).toFixed(3)} Ost ${Math.max(...lng).toFixed(3)}`);
