/**
 * dz-form-components — shadcn-style React form components for Algerian inputs.
 *
 * @packageDocumentation
 */

// Components
export { WilayaSelect } from "./components/WilayaSelect";
export type { WilayaSelectProps } from "./components/WilayaSelect";

export { CommuneSelect } from "./components/CommuneSelect";
export type { CommuneSelectProps } from "./components/CommuneSelect";

export { AlgerianPhoneInput } from "./components/AlgerianPhoneInput";
export type { AlgerianPhoneInputProps } from "./components/AlgerianPhoneInput";

export { RCInput } from "./components/RCInput";
export type { RCInputProps } from "./components/RCInput";

export { NIFInput } from "./components/NIFInput";
export type { NIFInputProps } from "./components/NIFInput";

// Primitives (shadcn-style, re-usable)
export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectItem,
} from "./components/select";
export { Input } from "./components/input";
export type { InputProps } from "./components/input";

// Data helpers
export { getWilayas, getWilaya, getCommunes, WILAYAS } from "./lib/data";

// Validators
export {
  validateRC,
  validateNIF,
  validateNIS,
  validatePhone,
  toNsn,
  formatPhoneNational,
} from "./lib/validators";
export type { FieldValidation, PhoneKind } from "./lib/validators";

// i18n helpers
export { localized, dir, STRINGS, DEFAULT_LANG } from "./lib/i18n";

// Utilities
export { cn } from "./lib/cn";

// Types
export type {
  Lang,
  LocalizedName,
  Commune,
  Wilaya,
  WilayaValue,
  CommuneValue,
} from "./lib/types";
