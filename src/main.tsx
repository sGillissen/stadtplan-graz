import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// iPhone: Nach dem Schließen der Tastatur bleibt die Seite manchmal nach oben verschoben
// (Kopfzeile weg). Sobald kein Eingabefeld mehr aktiv ist, an den Anfang zurückspringen.
const zurueckNachOben = () =>
  setTimeout(() => {
    const el = document.activeElement;
    const tippt = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement;
    if (!tippt) {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, 100);
document.addEventListener("focusout", zurueckNachOben);
window.visualViewport?.addEventListener("resize", zurueckNachOben);

createRoot(document.getElementById("root")!).render(<App />);
