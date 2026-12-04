// Gebiet „Graz-Umgebung“: ganzer Bezirk, 36 Gemeinden (bis 04.12.2026 nur Kainbach, Laßnitzhöhe, Nestelbach, St. Marein)
import { strassenHN } from "./strassen-hn";
import { grenzen } from "./grenzen";
import { seniorenheime, spitaeler, schulen } from "./einrichtungen";
import type { GebietDaten, Strasse, StrasseRoh } from "../typen";

const ID = "graz-umgebung";

/** Schlüssel mit Gebiet und Gemeinde, weil z. B. „Hauptstraße“ in mehreren Gemeinden vorkommt */
const alsStrasse = (s: StrasseRoh): Strasse => ({ ...s, key: `${ID}|${s.gemeinde}|${s.name}` });

export const daten: GebietDaten = {
  strassen: strassenHN.map(alsStrasse),
  flaechen: grenzen,
  seniorenheime,
  spitaeler,
  schulen,
};

export async function ladenAlle(): Promise<Strasse[]> {
  const mod = await import("./strassen-alle");
  return mod.strassenAlle.map(alsStrasse);
}
