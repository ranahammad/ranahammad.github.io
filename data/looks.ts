/**
 * Site designs ("looks"). The eye button in the header jumps to a random one; the arrow
 * beside it lists them all. The chosen look is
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
  { id: "shonen", label: "Shōnen", description: "Ink, speed lines and a power-up aura", swatch: ["#120b0a", "#ff3b3b", "#ffc93c"] },
  { id: "gaming", label: "Gaming", description: "Pixel HUD, CRT glow and an 8-bit player", swatch: ["#0a0a1a", "#4dd8ff", "#ffcc00"] },
  { id: "west", label: "Old West", description: "Sepia parchment and wanted posters", swatch: ["#efe2c4", "#9a3b12", "#6b4a1f"] },
  { id: "sunset", label: "Sunset", description: "Golden hour over a rolling ocean", swatch: ["#1b1030", "#ff9a4d", "#ff5e8a"] },
  { id: "space", label: "Space", description: "Starfield and a black hole on the horizon", swatch: ["#02010a", "#ffb347", "#8b7bff"] },
  { id: "comic", label: "Hero comic", description: "Bold panels, halftone and primary colours", swatch: ["#fff6df", "#e3262f", "#1e5cff"] },
  { id: "noir", label: "Noir comic", description: "Ink black, rain and a single red", swatch: ["#0b0b0b", "#e11d2e", "#f2f2f2"] },
];

export const lookIds = looks.map((l) => l.id);

export function isLook(id: string | null | undefined): id is string {
  return !!id && lookIds.includes(id);
}
