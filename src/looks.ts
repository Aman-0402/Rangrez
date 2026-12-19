// What each piece looks like, without Three.js so the plain pages stay light.
import { PLACE } from "./site";
import { photo } from "./fx";

export type Item = (typeof PLACE.items)[number];
export type Pattern = "blockprint" | "chikan" | "stripe" | "buti" | "festive" | "floral" | "dots" | "bandhani";

/** House dye colours a customer can ask for. "" means the colour the piece comes in. */
export const DYES = [
  ["Indigo", "#1f4e79"],
  ["Rani pink", "#b0245f"],
  ["Marigold", "#d98a0b"],
  ["Emerald", "#1f6b4a"],
  ["Maroon", "#8a2c3b"],
  ["Jamun", "#4b2a6b"],
] as const;

const PATTERNS: Record<string, Pattern> = { k1: "blockprint", k2: "chikan", s1: "stripe", s2: "buti", l1: "festive", l2: "floral", d1: "dots", d2: "bandhani" };
export const patternOf = (item: Item): Pattern => PATTERNS[item.id] ?? "blockprint";

/** The two shades for a piece, dyed or as it comes. */
export function shades(item: Item, dye: string): [string, string] {
  const chosen = DYES.find(([name]) => name === dye);
  if (!chosen) return [item.colors[0], item.colors[1]];
  // Pale threads and prints stay pale, so they still show on the new colour.
  return [chosen[1], item.colors[1]];
}

/** Picture of the piece, made from the same 3D model. New items without one use the hero photo. */
export const lookPhoto = (item: Item) => photo(PATTERNS[item.id] ? `look-${item.id}` : "hero");
