// Liste der wählbaren Gebiete. Die Daten eines Gebiets werden erst beim Wählen geladen (eigener Chunk).
//
// Neues Gebiet ergänzen:
//   1. In scripts/gebiet-daten.mjs unter GEBIETE eintragen und `node scripts/gebiet-daten.mjs <id>` ausführen
//   2. src/data/gebiete/<id>/einrichtungen.ts von Hand anlegen (gegen offizielle Listen prüfen)
//   3. src/data/gebiete/<id>/index.ts nach dem Muster von graz-umgebung anlegen
//   4. Hier eintragen (bounds = „Ausdehnung“ aus der Ausgabe des Skripts)
import type { Gebiet } from "./typen";

export const gebiete: Gebiet[] = [
  {
    id: "graz",
    name: "Graz",
    center: [47.0707, 15.4387],
    zoom: 13,
    bounds: [[47.02, 15.35], [47.12, 15.55]],
    flaechenName: "Bezirke",
    suchZusatz: "Graz",
    laden: () => import("./graz").then((m) => m.daten),
    ladenAlle: () => import("./graz").then((m) => m.ladenAlle()),
  },
  {
    id: "graz-umgebung",
    name: "Graz-Umgebung",
    // Der Bezirk umschließt Graz ringförmig, daher liegt die Kartenmitte in Graz
    center: [47.1, 15.4],
    zoom: 10,
    bounds: [[46.876, 15.048], [47.344, 15.731]],
    flaechenName: "Gemeinden",
    laden: () => import("./graz-umgebung").then((m) => m.daten),
    ladenAlle: () => import("./graz-umgebung").then((m) => m.ladenAlle()),
  },
  {
    id: "leibnitz",
    name: "Bezirk Leibnitz",
    center: [46.8, 15.53],
    zoom: 11,
    bounds: [[46.612, 15.306], [47.02, 15.759]],
    flaechenName: "Gemeinden",
    laden: () => import("./leibnitz").then((m) => m.daten),
    ladenAlle: () => import("./leibnitz").then((m) => m.ladenAlle()),
  },
];

/** Prefix der „bekannt“-Schlüssel eines Gebiets. Graz-Schlüssel sind reine Straßennamen ohne „|“. */
export function gehoertZuGebiet(key: string, gebietId: string): boolean {
  return gebietId === "graz" ? !key.includes("|") : key.startsWith(gebietId + "|");
}
