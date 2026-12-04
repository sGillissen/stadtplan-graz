// Gemeinsame Datentypen für alle Gebiete (Graz, Graz-Umgebung, …)

/** Straße, wie sie das Datenskript schreibt */
export interface StrasseRoh {
  name: string;
  /** Gemeinde – nur bei Gebieten mit mehreren Gemeinden */
  gemeinde?: string;
  /** primary = Haupt, secondary = Neben, other = übrige */
  type: "primary" | "secondary" | "other";
  segments: [number, number][][];
}

/** Straße in der App: mit eindeutigem Schlüssel (für Auswahl und „bekannt“-Häkchen) */
export interface Strasse extends StrasseRoh {
  key: string;
}

/** Fläche auf der Karte (Stadtbezirk oder Gemeinde) */
export interface Flaeche {
  label: string;
  rings: [number, number][][];
}

/** Einrichtung als Pin mit Popup */
export interface Poi {
  lat: number;
  lng: number;
  name: string;
  details: string;
  color: string;
}

/** Alles, was beim Wählen eines Gebiets geladen wird */
export interface GebietDaten {
  /** Haupt- und Nebenstraßen */
  strassen: Strasse[];
  flaechen: Flaeche[];
  seniorenheime: Poi[];
  spitaeler: Poi[];
  schulen: Poi[];
}

export interface Gebiet {
  id: string;
  name: string;
  /** Kartenmitte und Zoomstufe beim Wählen */
  center: [number, number];
  zoom: number;
  /** Suchbereich der Adress-Suche: [[Süd, West], [Nord, Ost]] */
  bounds: [[number, number], [number, number]];
  /** Beschriftung des Flächen-Knopfs: „Bezirke“ oder „Gemeinden“ */
  flaechenName: string;
  /** Wird bei der Adress-Suche an den Suchbegriff angehängt (z. B. „Graz“) */
  suchZusatz?: string;
  laden: () => Promise<GebietDaten>;
  /** Übrige Straßen, erst bei Klick auf „Alle“ */
  ladenAlle: () => Promise<Strasse[]>;
}
