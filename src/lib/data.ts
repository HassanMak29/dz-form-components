import { WILAYAS } from "../data/wilayas";
import type { Commune, Wilaya } from "./types";

/** All 58 wilayas with their communes. */
export function getWilayas(): readonly Wilaya[] {
  return WILAYAS;
}

/** Find a wilaya by its two-digit code (e.g. "16"). */
export function getWilaya(code: string): Wilaya | undefined {
  const padded = code.length === 1 ? `0${code}` : code;
  return WILAYAS.find((w) => w.code === padded);
}

/** Communes for a given wilaya code, or an empty array if unknown. */
export function getCommunes(wilayaCode: string): readonly Commune[] {
  return getWilaya(wilayaCode)?.communes ?? [];
}

export { WILAYAS };
