/**
 * Site designs ("looks") offered by the switcher in the header. The chosen look is
 * stored in the browser and set as <html data-look="…"> before first paint.
 * Links shared from the Share drawer carry it as ?look=<id>.
 *
 * To add a look: add an entry here, then a `html[data-look="<id>"]` block in
 * app/globals.css (colours, fonts, photo mask). An optional animated background goes
 * in components/look-effects.tsx.
 */

export type Look = {
  id: string;
  label: string;
  description: string;
  /** Background, accent and second accent, for the preview swatch in the switcher. */
  swatch: [string, string, string];
};

export const defaultLook = "original";

export const looks: Look[] = [
  { id: "original", label: "Original", description: "The everyday dark studio", swatch: ["#07090d", "#5eead4", "#a78bfa"] },
  { id: "futuristic", label: "Futuristic", description: "Holographic glass and a horizon grid", swatch: ["#040914", "#3ee6ff", "#9fb4ff"] },
  { id: "matrix", label: "Matrix", description: "Green code rain on black", swatch: ["#000000", "#00ff66", "#7dffb0"] },
  { id: "anime", label: "Anime", description: "Neon night, sakura and halftone", swatch: ["#170d22", "#ff6fb5", "#6fd3ff"] },
  { id: "cyberfunk", label: "Cyberfunk", description: "Acid yellow, hot magenta, glitch", swatch: ["#0b0614", "#fcee0a", "#ff2bd6"] },
  { id: "west", label: "Old West", description: "Sepia parchment and wanted posters", swatch: ["#efe2c4", "#9a3b12", "#6b4a1f"] },
  { id: "space", label: "Space", description: "Starfield and a black hole on the horizon", swatch: ["#02010a", "#ffb347", "#8b7bff"] },
  { id: "comic", label: "Hero comic", description: "Bold panels, halftone and primary colours", swatch: ["#fff6df", "#e3262f", "#1e5cff"] },
  { id: "noir", label: "Noir comic", description: "Ink black, rain and a single red", swatch: ["#0b0b0b", "#e11d2e", "#f2f2f2"] },
];

export const lookIds = looks.map((l) => l.id);

export function isLook(id: string | null | undefined): id is string {
  return !!id && lookIds.includes(id);
}
