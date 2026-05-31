export type Lang = "ar" | "fr" | "en";

export interface LocalizedName {
  ar: string;
  fr: string;
  en: string;
}

export interface Commune {
  name: LocalizedName;
  postCode: string | null;
}

export interface Wilaya {
  /** Two-digit official code, "01"–"58". */
  code: string;
  name: LocalizedName;
  communes: readonly Commune[];
}

/** Selected wilaya value emitted by {@link WilayaSelect}. */
export interface WilayaValue {
  code: string;
  name: LocalizedName;
}

/** Selected commune value emitted by {@link CommuneSelect}. */
export interface CommuneValue {
  name: LocalizedName;
  postCode: string | null;
}
