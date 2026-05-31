import type { Lang, LocalizedName } from "./types";

export const DEFAULT_LANG: Lang = "fr";

/** Text direction for a language. */
export function dir(lang: Lang): "rtl" | "ltr" {
  return lang === "ar" ? "rtl" : "ltr";
}

/** Pick the localized string for a language, falling back fr → en → ar. */
export function localized(name: LocalizedName, lang: Lang): string {
  return name[lang] || name.fr || name.en || name.ar;
}

type StringBundle = {
  wilayaPlaceholder: string;
  communePlaceholder: string;
  communeDisabled: string;
  searchPlaceholder: string;
  noResults: string;
};

/** Built-in UI strings per language. Override via component props if needed. */
export const STRINGS: Record<Lang, StringBundle> = {
  ar: {
    wilayaPlaceholder: "اختر الولاية",
    communePlaceholder: "اختر البلدية",
    communeDisabled: "اختر الولاية أولاً",
    searchPlaceholder: "بحث…",
    noResults: "لا توجد نتائج",
  },
  fr: {
    wilayaPlaceholder: "Choisir la wilaya",
    communePlaceholder: "Choisir la commune",
    communeDisabled: "Choisissez d'abord la wilaya",
    searchPlaceholder: "Rechercher…",
    noResults: "Aucun résultat",
  },
  en: {
    wilayaPlaceholder: "Select wilaya",
    communePlaceholder: "Select commune",
    communeDisabled: "Select a wilaya first",
    searchPlaceholder: "Search…",
    noResults: "No results",
  },
};
