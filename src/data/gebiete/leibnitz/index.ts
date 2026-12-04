// Gebiet „Bezirk Leibnitz“: 29 Gemeinden von Wildon bis zur slowenischen Grenze
import { strassenHN } from "./strassen-hn";
import { grenzen } from "./grenzen";
import { seniorenheime, spitaeler, schulen } from "./einrichtungen";
import type { GebietDaten, Strasse, StrasseRoh } from "../typen";

const ID = "leibnitz";

/** Schlüssel mit Gebiet und Gemeinde, weil viele Namen in mehreren Gemeinden vorkommen */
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
