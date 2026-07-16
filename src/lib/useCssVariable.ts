import { useState } from "react";

/**
 * Liest eine CSS-Custom-Property aus :root aus. Three.js-Materialien
 * verstehen keine CSS-Variablen direkt, deshalb lösen wir sie hier einmalig
 * auf – tokens.css bleibt die einzige Quelle für Farbwerte.
 */
export function useCssVariable(name: string): string {
  const [value] = useState(() =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim(),
  );
  return value;
}
