// Gebiet „Graz“: bindet die bestehenden Graz-Daten (src/data/*.ts) in die gemeinsame Gebiets-Form ein.
// Die Popup-Texte und Farben stammen unverändert aus MapView.tsx (dorthin vor dem 04.12.2026).
import { streetRoutes } from "@/data/streetRoutes";
import { seniorenheime } from "@/data/seniorenheime";
import { spitaeler } from "@/data/spitaeler";
import { bezirke } from "@/data/bezirke";
import { schulen } from "@/data/schulen";
import type { GebietDaten, Strasse } from "./typen";

const schulFarben: Record<string, string> = {
  volksschule: "#f59e0b",   // amber
  sonderschule: "#8b5cf6",  // violet
  mittelschule: "#06b6d4",  // cyan
  gymnasium: "#2563eb",     // blue
  bhs: "#059669",           // emerald
  hochschule: "#dc2626",    // red
  musikschule: "#ec4899",   // pink
};
const schulLabels: Record<string, string> = {
  volksschule: "Volksschule",
  sonderschule: "Sonderschule",
  mittelschule: "Mittelschule",
  gymnasium: "Gymnasium/AHS",
  bhs: "BHS/Berufsschule",
  hochschule: "Hochschule",
  musikschule: "Musikschule",
};

/** In Graz ist der Straßenname der Schlüssel – so bleiben früher gesetzte „bekannt“-Häkchen gültig. */
const alsStrasse = (s: { name: string; type: string; segments: [number, number][][] }): Strasse => ({
  key: s.name,
  name: s.name,
  type: s.type === "primary" ? "primary" : s.type === "secondary" ? "secondary" : "other",
  segments: s.segments,
});

export const daten: GebietDaten = {
  strassen: streetRoutes.map(alsStrasse),
  flaechen: bezirke.map((b) => ({ label: `${b.nr}. ${b.name}`, rings: b.rings })),
  seniorenheime: seniorenheime.map((h) => ({
    lat: h.lat,
    lng: h.lng,
    name: h.name,
    details: `${h.adresse}, ${h.plz} Graz${h.telefon ? `\n📞 ${h.telefon}` : ""}\n${h.kategorie === "ggz" ? "🏥 GGZ (städtisch)" : "🏠 Privat"}`,
    color: h.kategorie === "ggz" ? "#16a34a" : "#2563eb",
  })),
  spitaeler: spitaeler.map((s) => ({
    lat: s.lat,
    lng: s.lng,
    name: s.name,
    details: `${s.adresse}, ${s.plz} Graz\n${s.kategorie === "oeffentlich" ? "🏥 Öffentlich" : "🏥 Privatklinik"}`,
    color: s.kategorie === "oeffentlich" ? "#dc2626" : "#9333ea",
  })),
  schulen: schulen.map((s) => ({
    lat: s.lat,
    lng: s.lng,
    name: s.name,
    details: `${s.adresse}, ${s.plz} Graz\n🎓 ${schulLabels[s.kategorie] || s.kategorie}`,
    color: schulFarben[s.kategorie] || "#6b7280",
  })),
};

/** Übrige Straßen (1,5 MB) – eigener Chunk, erst bei Klick auf „Alle“ */
export async function ladenAlle(): Promise<Strasse[]> {
  const mod = await import("@/data/streetRoutesAll");
  return mod.streetRoutesAll.map(alsStrasse);
}
