import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import GrazMap from "@/components/GrazMap";
import { googleMapsRoute } from "@/lib/route";
import { gebiete, gehoertZuGebiet } from "@/data/gebiete";
import type { GebietDaten, Strasse } from "@/data/gebiete/typen";

// Früher hieß der Typ StreetRoute und kam aus @/data/streetRoutes (nur Graz).
type StreetRoute = Strasse;

const GEBIET_STORAGE_KEY = "stadtplan_gebiet";
// Platzhalter, solange ein Gebiet noch lädt (feste Referenz, damit Listen nicht bei jedem Rendern neu berechnet werden)
const LEER: GebietDaten = { strassen: [], flaechen: [], seniorenheime: [], spitaeler: [], schulen: [] };

interface NominatimResult {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
}

export default function MapView() {
  // Gewähltes Gebiet (Graz, Graz-Umgebung, …) – wird im Browser gemerkt
  const [gebietId, setGebietId] = useState<string>(() => {
    try {
      const id = localStorage.getItem(GEBIET_STORAGE_KEY);
      return gebiete.some((g) => g.id === id) ? (id as string) : gebiete[0].id;
    } catch {
      return gebiete[0].id;
    }
  });
  const gebiet = useMemo(() => gebiete.find((g) => g.id === gebietId) ?? gebiete[0], [gebietId]);
  const mapView = useMemo(() => ({ center: gebiet.center, zoom: gebiet.zoom }), [gebiet]);

  // Daten des Gebiets (Haupt-/Nebenstraßen, Flächen, Einrichtungen) – werden beim Wählen nachgeladen
  const [daten, setDaten] = useState<GebietDaten | null>(null);
  const d = daten ?? LEER;
  const streetRoutes: StreetRoute[] = d.strassen;
  const seniorenheime = d.seniorenheime;
  const spitaeler = d.spitaeler;
  const schulen = d.schulen;
  const bezirke = d.flaechen;

  const [filter, setFilter] = useState("");
  // Filter nach Gemeinde (nur bei Gebieten mit mehreren Gemeinden), "" = alle
  const [gemeindeFilter, setGemeindeFilter] = useState("");
  const [selected, setSelected] = useState<StreetRoute | null>(null);
  const [typeFilter, setTypeFilter] = useState<"hn" | "primary" | "secondary" | "alle">("hn");

  // Lazy-Load: alle Straßen (tertiary, residential etc.)
  const [allStreets, setAllStreets] = useState<StreetRoute[] | null>(null);
  const [loadingAll, setLoadingAll] = useState(false);

  // POI-Layer anzeigen
  const [showSeniorenheime, setShowSeniorenheime] = useState(false);
  const [showSpitaeler, setShowSpitaeler] = useState(false);
  const [showBezirke, setShowBezirke] = useState(false);
  const [showSchulen, setShowSchulen] = useState(false);

  // Bekannte Straßen (persistiert in localStorage)
  const KNOWN_STORAGE_KEY = "stadtplan_known_streets";
  const [knownStreets, setKnownStreets] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(KNOWN_STORAGE_KEY);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  });
  const [hideKnown, setHideKnown] = useState(false);
  // Anzahl bekannter Straßen im gewählten Gebiet
  const knownCount = useMemo(
    () => [...knownStreets].filter((k) => gehoertZuGebiet(k, gebiet.id)).length,
    [knownStreets, gebiet]
  );

  // Mobile Bottom-Sheet State: zu / peek / voll – Default voll auf Mobile
  const [sheetState, setSheetState] = useState<"closed" | "peek" | "full">(() =>
    typeof window !== "undefined" && window.innerWidth < 768 ? "full" : "peek"
  );
  const cycleSheet = () => {
    setSheetState((s) => (s === "closed" ? "peek" : s === "peek" ? "full" : "closed"));
  };

  const toggleKnown = useCallback((name: string) => {
    setKnownStreets((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      try {
        localStorage.setItem(KNOWN_STORAGE_KEY, JSON.stringify([...next]));
      } catch {
        // localStorage voll oder deaktiviert – stillschweigend ignorieren
      }
      return next;
    });
  }, []);

  // Nominatim-Suche
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<NominatimResult[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchMarker, setSearchMarker] = useState<{ lat: number; lng: number; label: string } | null>(null);
  const [flyTarget, setFlyTarget] = useState<[number, number] | undefined>();
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Klick außerhalb schließt Dropdown
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Nominatim-Abfrage mit Debounce
  const doSearch = useCallback((q: string) => {
    if (q.trim().length < 2) {
      setSearchResults([]);
      setShowDropdown(false);
      return;
    }
    const url =
      `https://nominatim.openstreetmap.org/search?` +
      `q=${encodeURIComponent(gebiet.suchZusatz ? q + " " + gebiet.suchZusatz : q)}` +
      `&format=json&limit=6&countrycodes=at&accept-language=de` +
      // viewbox = West,Nord,Ost,Süd
      `&viewbox=${gebiet.bounds[0][1]},${gebiet.bounds[1][0]},${gebiet.bounds[1][1]},${gebiet.bounds[0][0]}&bounded=1`;
    fetch(url)
      .then((r) => r.json())
      .then((data: NominatimResult[]) => {
        setSearchResults(data);
        setShowDropdown(data.length > 0);
      })
      .catch(() => {
        setSearchResults([]);
        setShowDropdown(false);
      });
  }, [gebiet]);

  const handleSearchInput = (val: string) => {
    setSearchQuery(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => doSearch(val), 300);
  };

  const handleSelectResult = (r: NominatimResult) => {
    const lat = parseFloat(r.lat);
    const lng = parseFloat(r.lon);
    // Kurzname: erster Teil vor dem Komma
    // const label = r.display_name.split(",")[0].trim();
    // Bei Adressen steht die Hausnummer vorne („20, Dorfplatz, …“) → „Dorfplatz 20“
    const teile = r.display_name.split(",").map((t: string) => t.trim());
    const label = /^\d+\w?$/.test(teile[0]) && teile[1] ? `${teile[1]} ${teile[0]}` : teile[0];
    setSearchMarker({ lat, lng, label });
    setFlyTarget([lat, lng]);
    setSearchQuery(label);
    setShowDropdown(false);
    // Auswahl in der Straßenliste aufheben
    setSelected(null);
    // Auf Mobile: Sheet einklappen damit Karte sichtbar wird
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setSheetState("closed");
    }
  };

  // Lazy-Load Trigger: beim Klick auf "Alle"
  const handleAlleClick = useCallback(async () => {
    setTypeFilter("alle");
    if (allStreets) return; // schon geladen
    setLoadingAll(true);
    try {
      setAllStreets(await gebiet.ladenAlle());
    } catch (e) {
      console.error("Fehler beim Laden aller Straßen:", e);
    } finally {
      setLoadingAll(false);
    }
  }, [allStreets, gebiet]);

  // Gebiet laden bzw. wechseln: Auswahl, Filter und Suche zurücksetzen, Daten nachladen
  useEffect(() => {
    let abgebrochen = false;
    setDaten(null);
    setAllStreets(null);
    setTypeFilter("hn");
    setGemeindeFilter("");
    setSelected(null);
    setSearchMarker(null);
    setFlyTarget(undefined);
    setSearchQuery("");
    setSearchResults([]);
    setShowDropdown(false);
    gebiet
      .laden()
      .then((d) => {
        if (!abgebrochen) setDaten(d);
      })
      .catch((e) => console.error("Fehler beim Laden des Gebiets:", e));
    try {
      localStorage.setItem(GEBIET_STORAGE_KEY, gebiet.id);
    } catch {
      // localStorage deaktiviert – stillschweigend ignorieren
    }
    return () => {
      abgebrochen = true;
    };
  }, [gebiet]);

  // Gemeinden des Gebiets (leer bei Graz)
  const gemeinden = useMemo(
    () => [...new Set(streetRoutes.map((s) => s.gemeinde).filter((g): g is string => !!g))].sort((a, b) => a.localeCompare(b, "de")),
    [streetRoutes]
  );

  // Zahlen auf den Knöpfen „H+N“ und „Alle“: gelten für die gewählte Gemeinde, sonst fürs ganze Gebiet
  const hnCount = useMemo(
    () => (gemeindeFilter ? streetRoutes.filter((s) => s.gemeinde === gemeindeFilter).length : streetRoutes.length),
    [streetRoutes, gemeindeFilter]
  );
  const alleCount = useMemo(
    () =>
      allStreets
        ? hnCount + (gemeindeFilter ? allStreets.filter((s) => s.gemeinde === gemeindeFilter).length : allStreets.length)
        : null,
    [allStreets, hnCount, gemeindeFilter]
  );

  // Gefilterte Straßenliste
  const filtered = useMemo(() => {
    // Basis: primary+secondary (immer geladen)
    let source: StreetRoute[] = streetRoutes;

    if (typeFilter === "alle") {
      // primary+secondary + nachgeladene Straßen
      source = allStreets ? [...streetRoutes, ...allStreets] : streetRoutes;
    }

    return source
      .filter((s) => {
        if (typeFilter === "primary" && s.type !== "primary") return false;
        if (typeFilter === "secondary" && s.type !== "secondary") return false;
        // "hn" = primary + secondary (= nur streetRoutes, kein extra Filter nötig)
        // "alle" = alles aus source
        if (gemeindeFilter && s.gemeinde !== gemeindeFilter) return false;
        if (hideKnown && knownStreets.has(s.key)) return false;
        if (filter.trim().length > 0) {
          return s.name.toLowerCase().includes(filter.toLowerCase());
        }
        return true;
      })
      .sort((a, b) => a.name.localeCompare(b.name, "de") || (a.gemeinde ?? "").localeCompare(b.gemeinde ?? "", "de"));
  }, [filter, typeFilter, allStreets, hideKnown, knownStreets, streetRoutes, gemeindeFilter]);

  // Polylines für die Karte
  const polylines = useMemo(() => {
    if (!selected) return [];
    return selected.segments.map((seg) => ({
      positions: seg as [number, number][],
      color: selected.type === "primary" ? "#e63946" : selected.type === "secondary" ? "#f4a261" : "#8b9dc3",
      weight: 5,
      label: selected.gemeinde ? `${selected.name} (${selected.gemeinde})` : selected.name,
    }));
  }, [selected]);

  // Bounds berechnen für fitBounds
  const fitBounds = useMemo<[[number, number], [number, number]] | undefined>(() => {
    if (!selected) return undefined;
    let minLat = 90, maxLat = -90, minLng = 180, maxLng = -180;
    for (const seg of selected.segments) {
      for (const [lat, lng] of seg) {
        if (lat < minLat) minLat = lat;
        if (lat > maxLat) maxLat = lat;
        if (lng < minLng) minLng = lng;
        if (lng > maxLng) maxLng = lng;
      }
    }
    return [[minLat, minLng], [maxLat, maxLng]];
  }, [selected]);

  // Ziel für „Route in Google Maps“: gewählte Straße oder gefundene Adresse.
  // Bei Straßen ein Punkt AUF der Straße (der Punkt, der der Mitte aller Punkte am nächsten liegt) –
  // eindeutig, auch wenn es den Straßennamen in mehreren Gemeinden gibt.
  const routenZiel = useMemo<[number, number] | null>(() => {
    if (selected) {
      const pts = selected.segments.flat();
      if (pts.length === 0) return null;
      const mLat = pts.reduce((a, p) => a + p[0], 0) / pts.length;
      const mLng = pts.reduce((a, p) => a + p[1], 0) / pts.length;
      let best = pts[0];
      let bestD = Infinity;
      for (const p of pts) {
        const d = (p[0] - mLat) ** 2 + ((p[1] - mLng) * 0.68) ** 2;
        if (d < bestD) {
          bestD = d;
          best = p;
        }
      }
      return [best[0], best[1]];
    }
    if (searchMarker) return [searchMarker.lat, searchMarker.lng];
    return null;
  }, [selected, searchMarker]);
  // Handy: zugeklappte Liste zeigt bei gewählter Straße Name + „Route“
  const routeInLeiste = sheetState === "closed" && !!selected && !!routenZiel;

  // POI-Marker für Seniorenheime + Spitäler
  const poiMarkers = useMemo(() => {
    const markers: Array<{ lat: number; lng: number; name: string; details: string; color: string }> = [];

    // Popup-Texte und Farben kommen fertig aus den Gebietsdaten (für Graz: src/data/gebiete/graz.ts)
    if (showSeniorenheime) markers.push(...seniorenheime);
    if (showSpitaeler) markers.push(...spitaeler);
    if (showSchulen) markers.push(...schulen);

    return markers;
  }, [showSeniorenheime, showSpitaeler, showSchulen, seniorenheime, spitaeler, schulen]);

  // Bezirks-Polygone mit abwechselnden Farben
  const bezirksPolygons = useMemo(() => {
    if (!showBezirke) return [];
    // Palette aus 6 gut unterscheidbaren Farben, rotiert über die 17 Bezirke
    const palette = ["#7c3aed", "#0891b2", "#059669", "#d97706", "#dc2626", "#db2777"];
    return bezirke.map((b, i) => ({
      rings: b.rings,
      color: palette[i % palette.length],
      fillColor: palette[i % palette.length],
      fillOpacity: 0.18,
      weight: 2,
      label: b.label,
    }));
  }, [showBezirke, bezirke]);

  // h-full statt h-screen: 100vh ist in der iPhone-Home-Bildschirm-App höher als der sichtbare Bereich
  return (
    <div className="h-full flex flex-col">
      {/* Header – auf Mobile kompakt (Buttons horizontal scrollbar), auf Desktop volle Breite */}
      <div className="kopf-leiste bg-white border-b px-3 md:px-4 py-2 md:py-3 pt-[max(0.5rem,env(safe-area-inset-top))] md:pt-3 shrink-0 flex items-center gap-2 md:justify-between relative z-20">
        <h1 className="text-base md:text-lg font-semibold text-slate-800 shrink-0 hidden sm:block">
          🗺️ Stadtplan
        </h1>
        <span className="text-lg sm:hidden">🗺️</span>
        {/* Gebiets-Auswahl */}
        <select
          value={gebiet.id}
          onChange={(e) => setGebietId(e.target.value)}
          className="shrink-0 px-2 py-1.5 border rounded-lg text-sm font-medium text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-violet-400 md:mr-auto"
          aria-label="Gebiet wählen"
        >
          {gebiete.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
        <div className="flex gap-1.5 md:gap-2 overflow-x-auto -mx-1 px-1 scrollbar-thin">
          <button
            onClick={() => setShowBezirke(!showBezirke)}
            className={`shrink-0 px-2.5 md:px-3 py-1.5 text-xs rounded-lg transition-colors flex items-center gap-1 md:gap-1.5 ${
              showBezirke
                ? "bg-violet-600 text-white"
                : "bg-violet-50 text-violet-700 hover:bg-violet-100 border border-violet-200"
            }`}
            title={gebiet.flaechenName}
          >
            🏛 <span className="hidden md:inline">{gebiet.flaechenName} </span>({bezirke.length})
          </button>
          <button
            onClick={() => setShowSeniorenheime(!showSeniorenheime)}
            className={`shrink-0 px-2.5 md:px-3 py-1.5 text-xs rounded-lg transition-colors flex items-center gap-1 md:gap-1.5 ${
              showSeniorenheime
                ? "bg-green-600 text-white"
                : "bg-green-50 text-green-700 hover:bg-green-100 border border-green-200"
            }`}
            title="Seniorenheime"
          >
            🏠 <span className="hidden md:inline">Seniorenheime </span>({seniorenheime.length})
          </button>
          <button
            onClick={() => setShowSpitaeler(!showSpitaeler)}
            className={`shrink-0 px-2.5 md:px-3 py-1.5 text-xs rounded-lg transition-colors flex items-center gap-1 md:gap-1.5 ${
              showSpitaeler
                ? "bg-red-600 text-white"
                : "bg-red-50 text-red-700 hover:bg-red-100 border border-red-200"
            }`}
            title="Spitäler"
          >
            🏥 <span className="hidden md:inline">Spitäler </span>({spitaeler.length})
          </button>
          <button
            onClick={() => setShowSchulen(!showSchulen)}
            className={`shrink-0 px-2.5 md:px-3 py-1.5 text-xs rounded-lg transition-colors flex items-center gap-1 md:gap-1.5 ${
              showSchulen
                ? "bg-amber-600 text-white"
                : "bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200"
            }`}
            title="Schulen"
          >
            🎓 <span className="hidden md:inline">Schulen </span>({schulen.length})
          </button>
        </div>
      </div>

      {/* Hauptbereich:
          Desktop: Sidebar links + Karte rechts (flex-row)
          Mobile: Karte vollflächig + Sidebar als Bottom-Sheet (absolute) */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative min-h-0 min-w-0">
        {/* Sidebar – Desktop: links statisch / Mobile: Bottom-Sheet absolute */}
        <div
          className={`bg-white flex flex-col shrink-0 z-30 transition-[height] duration-300 ease-out
            absolute bottom-0 left-0 right-0 border-t shadow-lg rounded-t-2xl
            md:static md:bottom-auto md:left-auto md:right-auto
            md:w-72 md:border-r md:border-t-0 md:shadow-none md:rounded-none md:z-10
            ${sheetState === "closed" ? (routeInLeiste ? "h-[calc(4rem+env(safe-area-inset-bottom))]" : "h-12") : sheetState === "peek" ? "h-[260px]" : "h-[75vh]"}
            md:!h-auto`}
        >
          {/* Zugeklappte Leiste mit gewählter Straße – nur Mobile: Name (öffnet die Liste) + „Route“,
              damit man für die Route nicht erst die Liste aufklappen muss */}
          {routeInLeiste && selected && routenZiel && (
            <div className="md:hidden px-3 pt-1.5 pb-2 border-b">
              <span className="block w-10 h-1 bg-slate-300 rounded-full mx-auto mb-1.5" />
              <div className="flex items-center gap-2.5">
                <button
                  onClick={cycleSheet}
                  className="flex-1 min-w-0 text-left active:bg-slate-50 rounded"
                  aria-label="Liste öffnen"
                >
                  <span className="block truncate text-sm font-medium text-slate-800">▲ {selected.name}</span>
                  {selected.gemeinde && (
                    <span className="block truncate text-xs text-slate-500 pl-[1.1rem]">{selected.gemeinde}</span>
                  )}
                </button>
                <a
                  href={googleMapsRoute(routenZiel)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 px-3.5 py-2 rounded-lg bg-blue-600 active:bg-blue-700 text-white text-sm font-medium"
                  title="Route in Google Maps öffnen (Start: eigener Standort)"
                >
                  🧭 Route
                </a>
              </div>
            </div>
          )}
          {/* Toggle-Griff – nur Mobile */}
          <button
            onClick={cycleSheet}
            className={`md:hidden w-full py-2 flex-col items-center justify-center gap-0.5 border-b text-slate-500 active:bg-slate-50 ${routeInLeiste ? "hidden" : "flex"}`}
            aria-label="Liste umschalten"
          >
            <span className="block w-10 h-1 bg-slate-300 rounded-full" />
            <span className="text-[10px] uppercase tracking-wider">
              {sheetState === "closed" ? "▲ Liste öffnen" : sheetState === "peek" ? "▲ Mehr" : "▼ Schließen"}
            </span>
          </button>
          {/* Allgemeine Suche (Nominatim) – auf Mobile ausgeblendet */}
          <div ref={wrapperRef} className="hidden md:block p-3 border-b relative z-[1000]">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchInput(e.target.value)}
              onFocus={() => { if (searchResults.length > 0) setShowDropdown(true); }}
              placeholder="🔍 Adresse / Ort suchen…"
              className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {showDropdown && (
              <ul className="absolute left-3 right-3 mt-1 bg-white border rounded-lg shadow-lg max-h-60 overflow-y-auto">
                {searchResults.map((r) => (
                  <li
                    key={r.place_id}
                    onClick={() => handleSelectResult(r)}
                    className="px-3 py-2 text-sm text-slate-700 hover:bg-blue-50 cursor-pointer border-b last:border-b-0"
                  >
                    {r.display_name.length > 60
                      ? r.display_name.substring(0, 60) + "…"
                      : r.display_name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Liste filtern */}
          <div className="p-3 border-b space-y-2">
            <div className="flex gap-1.5">
              <input
                type="text"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder="Liste filtern…"
                className="flex-1 min-w-0 px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
              />
              {/* Gemeinde-Filter – nur bei Gebieten mit mehreren Gemeinden, in derselben Zeile (kostet keine Höhe) */}
              {gemeinden.length > 1 && (
                <select
                  value={gemeindeFilter}
                  onChange={(e) => setGemeindeFilter(e.target.value)}
                  className="shrink-0 max-w-[45%] px-2 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-violet-400"
                  aria-label="Gemeinde wählen"
                >
                  <option value="">Gemeinde</option>
                  {gemeinden.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              )}
            </div>
            {/* Typ-Filter */}
            <div className="flex gap-1">
              <button
                onClick={() => setTypeFilter("hn")}
                className={`px-1.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap ${
                  typeFilter === "hn"
                    ? "bg-slate-800 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                H+N ({hnCount})
              </button>
              <button
                onClick={() => setTypeFilter("primary")}
                className={`px-1.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap ${
                  typeFilter === "primary"
                    ? "bg-red-600 text-white"
                    : "bg-red-50 text-red-700 hover:bg-red-100"
                }`}
              >
                Haupt
              </button>
              <button
                onClick={() => setTypeFilter("secondary")}
                className={`px-1.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap ${
                  typeFilter === "secondary"
                    ? "bg-amber-600 text-white"
                    : "bg-amber-50 text-amber-700 hover:bg-amber-100"
                }`}
              >
                Neben
              </button>
              <button
                onClick={handleAlleClick}
                className={`px-1.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap ${
                  typeFilter === "alle"
                    ? "bg-violet-600 text-white"
                    : "bg-violet-50 text-violet-700 hover:bg-violet-100"
                }`}
              >
                {loadingAll ? "Lädt…" : `Alle${alleCount !== null ? ` (${alleCount})` : ""}`}
              </button>
            </div>
            {/* Filter: nur unbekannte Straßen */}
            <button
              onClick={() => setHideKnown(!hideKnown)}
              className={`w-full px-2 py-1 text-xs rounded-md transition-colors ${
                hideKnown
                  ? "bg-emerald-600 text-white"
                  : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200"
              }`}
              title="Bekannte Straßen ausblenden"
            >
              {hideKnown ? "✓ Nur unbekannte" : `Nur unbekannte (${knownCount} bekannt)`}
            </button>
          </div>

          {/* Straßenliste */}
          <div className="flex-1 overflow-y-auto">
            {filtered.map((s) => {
              const isKnown = knownStreets.has(s.key);
              const isSelected = selected?.key === s.key;
              return (
                <div
                  key={s.key}
                  className={`px-3 py-3 md:py-2 text-sm border-b transition-colors flex items-center gap-3 ${
                    isSelected
                      ? "bg-violet-50 text-violet-900 font-medium"
                      : isKnown
                      ? "text-slate-400 hover:bg-slate-50"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isKnown}
                    onChange={(e) => {
                      e.stopPropagation();
                      toggleKnown(s.key);
                    }}
                    onClick={(e) => e.stopPropagation()}
                    className="shrink-0 cursor-pointer accent-emerald-600 w-5 h-5"
                    title={isKnown ? "Als unbekannt markieren" : "Als bekannt markieren"}
                  />
                  <button
                    onClick={() => {
                      setSelected(s === selected ? null : s);
                      setSearchMarker(null);
                      setFlyTarget(undefined);
                      // Auf Mobile: Sheet einklappen
                      if (typeof window !== "undefined" && window.innerWidth < 768) {
                        setSheetState("closed");
                      }
                    }}
                    className="flex-1 text-left flex items-center gap-2 min-w-0 py-1"
                  >
                    <span
                      className={`inline-block w-2.5 h-2.5 rounded-full shrink-0 ${
                        s.type === "primary" ? "bg-red-500" : s.type === "secondary" ? "bg-amber-400" : "bg-slate-400"
                      }`}
                    />
                    <span className="truncate">{s.name}</span>
                    {/* Gemeinde dazu, solange nicht ohnehin nach einer Gemeinde gefiltert ist */}
                    {s.gemeinde && !gemeindeFilter && (
                      <span className="ml-auto shrink-0 text-xs text-slate-400 font-normal">{s.gemeinde}</span>
                    )}
                  </button>
                </div>
              );
            })}
            {filtered.length === 0 && (
              <p className="px-3 py-4 text-sm text-slate-400 text-center">
                {daten ? "Keine Straßen gefunden" : "Lädt…"}
              </p>
            )}
          </div>

          {/* Info – mit Link „Route“ zur gewählten Straße bzw. gefundenen Adresse (keine eigene Zeile) */}
          <div className="px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] border-t text-xs text-slate-600 flex items-center justify-between gap-2 min-h-[2.75rem]">
            <span className="truncate">
              {selected
                ? `${selected.name}${selected.gemeinde ? ` (${selected.gemeinde})` : ""} · ${selected.segments.length} Segmente`
                : searchMarker
                ? searchMarker.label
                : `${filtered.length} Straßen · ${knownCount} bekannt`}
            </span>
            {routenZiel && (
              <a
                href={googleMapsRoute(routenZiel)}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium"
                title="Route in Google Maps öffnen (Start: eigener Standort)"
              >
                🧭 Route
              </a>
            )}
          </div>
        </div>

        {/* Karte – isolate erzwingt eigenen Stacking Context, damit Leaflet-Panes (z-200-800) nicht Header/Sidebar überdecken.
             min-w-0 / min-h-0 verhindern, dass Leaflet-Inhalte (Marker/Popups beim Zoomen) den Flex-Container aufblasen. */}
        <div className="flex-1 isolate overflow-hidden min-w-0 min-h-0">
          <GrazMap
            clickDisabled
            polylines={polylines}
            fitBounds={fitBounds}
            flyTo={flyTarget}
            markers={
              searchMarker
                ? [{ lat: searchMarker.lat, lng: searchMarker.lng, color: "#3b82f6", label: searchMarker.label }]
                : []
            }
            poiMarkers={poiMarkers}
            polygons={bezirksPolygons}
            view={mapView}
          />
        </div>
      </div>
    </div>
  );
}
