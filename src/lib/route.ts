/** Link „Route in Google Maps“: Start ist der eigene Standort (setzt Google selbst), Ziel ein Punkt oder eine Adresse */
export function googleMapsRoute(ziel: string | [number, number]): string {
  const z = typeof ziel === "string" ? ziel : `${ziel[0]},${ziel[1]}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(z)}`;
}
