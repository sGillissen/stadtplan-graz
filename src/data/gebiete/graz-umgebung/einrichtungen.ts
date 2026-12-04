// Einrichtungen in Graz-Umgebung (Kainbach, Laßnitzhöhe, Nestelbach, St. Marein) – von Hand gepflegt.
//
// Geprüft am 04.12.2026 gegen:
//   Schulen:  Schulverzeichnis des Bundes (schulen-online.at), Suche nach PLZ 8301/8302/8323 und Ort
//   Pflege:   Land Steiermark, Liste „Standorte Pflegewohnheime“ (Stand 11.06.2025)
//   Spitäler: Sozialministerium, Krankenanstalten-Verzeichnis (Stand 18.09.2026)
// Koordinaten: OpenStreetMap bzw. Nominatim (Adresse geokodiert).
//
// Bewusst NICHT aufgenommen:
//   - „Sanatorium“ und „Luisenheim“ (OSM): keine eigenen Krankenanstalten (Sanatorium = heutige Privatklinik, Luisenheim = Pension)
//   - Schwarzl Klinik, Hauptstraße 140, Laßnitzhöhe: nicht im Krankenanstalten-Verzeichnis, Status ungeklärt
//   - ORG Laßnitzhöhe: im Gebäude der Mittelschule, kein eigener Eintrag im Schulverzeichnis
//   - Waldorfschule Karl Schubert, Riesstraße 351: liegt knapp außerhalb der Gemeindegrenze (Graz)
//   - alpha nova Wohnhaus Nestelbach: Behinderteneinrichtung, kein Pflegeheim
//   - Laßnitzhöhe hat keine eigene Volksschule (Kinder gehen nach Hönigtal, Nestelbach, Pachern)
import type { Poi } from "../typen";

// Farben wie in Graz: Volksschule amber, Mittelschule cyan
const VS = "#f59e0b";
const MS = "#06b6d4";

export const schulen: Poi[] = [
  { lat: 47.091072, lng: 15.56204, name: "Volksschule Hönigtal", details: "Schulstraße 19, Hönigtal, 8301 Kainbach bei Graz\n📞 03133/2336\n🎓 Volksschule", color: VS },
  { lat: 47.05878, lng: 15.610228, name: "Volksschule Nestelbach", details: "Schulstraße 4, 8302 Nestelbach bei Graz\n📞 03133/2488\n🎓 Volksschule", color: VS },
  { lat: 47.018872, lng: 15.688488, name: "Volksschule St. Marein bei Graz", details: "Markt 15, 8323 St. Marein bei Graz\n📞 03119/2286\n🎓 Volksschule", color: VS },
  { lat: 47.018744, lng: 15.63592, name: "Volksschule Krumegg", details: "Krumegg 11, 8323 St. Marein bei Graz\n📞 0664/88259688\n🎓 Volksschule", color: VS },
  { lat: 47.075786, lng: 15.589855, name: "Mittelschule Laßnitzhöhe", details: "Hauptstraße 75, 8301 Laßnitzhöhe\n📞 03133/2343\n🎓 Mittelschule", color: MS },
  { lat: 47.019057, lng: 15.688336, name: "Mittelschule St. Marein bei Graz", details: "Markt 15, 8323 St. Marein bei Graz\n📞 0664/5319124\n🎓 Mittelschule", color: MS },
];

// Farben: Pflegeheim blau (wie „privat“ in Graz), Betreutes Wohnen grün
const PFLEGE = "#2563eb";
const BETREUT = "#16a34a";

export const seniorenheime: Poi[] = [
  { lat: 47.075187, lng: 15.586176, name: "Seniorenzentrum Laßnitzhöhe", details: "Hauptstraße 50, 8301 Laßnitzhöhe\n📞 03133/2242\n🏠 Pflegeheim (Volkshilfe Steiermark)", color: PFLEGE },
  { lat: 47.075776, lng: 15.583798, name: "Seniorenresidenz Laßnitzhöhe", details: "Schulzweg 6, 8301 Laßnitzhöhe\n📞 03133/21019\n🏠 Pflegeheim (Anima)", color: PFLEGE },
  { lat: 47.060259, lng: 15.607942, name: "Pflegehaus Nestelbach", details: "Dorfplatz 20, 8302 Nestelbach bei Graz\n📞 03133/32590\n🏠 Pflegeheim", color: PFLEGE },
  {
    lat: 47.091679,
    lng: 15.527996,
    name: "Lebenswelten der Barmherzigen Brüder – Kainbach",
    details: "Johannes von Gott-Straße 12, 8047 Kainbach bei Graz\n📞 0316/301081\n🏥 Pflegeanstalt für chronisch Kranke; vor allem für Menschen mit Behinderung oder psychischer Erkrankung",
    color: PFLEGE,
  },
  { lat: 47.014239, lng: 15.689649, name: "Betreutes Wohnen St. Marein bei Graz", details: "Markt 180, 8323 St. Marein bei Graz\n📞 0664/807853018\n🏠 Betreutes Wohnen für Senioren (Hilfswerk Steiermark), kein Pflegeheim", color: BETREUT },
];

// Farbe wie „Privatklinik“ in Graz
export const spitaeler: Poi[] = [
  { lat: 47.075748, lng: 15.57799, name: "Privatklinik Laßnitzhöhe", details: "Miglitzpromenade 18, 8301 Laßnitzhöhe\n📞 03133/2274\n🏥 Privatklinik (Rehabilitation und Akutversorgung)", color: "#9333ea" },
];
