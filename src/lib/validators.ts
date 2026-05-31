// Lightweight, self-contained validators for Algerian identifiers, mirroring
// the rules in `dz-id-validator`. Kept inline so this package has no runtime
// dependency on an external validator.

const DIAL_CODE = "213";
const MIN_WILAYA = 1;
const MAX_WILAYA = 58;

export interface FieldValidation {
  valid: boolean;
  /** Human message when invalid (empty string when valid or empty input). */
  message: string;
  /** Canonical/normalized representation when valid. */
  normalized?: string;
}

const okV = (normalized?: string): FieldValidation => ({
  valid: true,
  message: "",
  ...(normalized !== undefined ? { normalized } : {}),
});
const failV = (message: string): FieldValidation => ({ valid: false, message });

function isValidWilayaCode(code: string): boolean {
  const n = Number(code);
  return Number.isInteger(n) && n >= MIN_WILAYA && n <= MAX_WILAYA;
}

/** Strip spaces, dots, dashes and parentheses. */
function compact(input: string): string {
  return input.replace(/[\s.\-()]/g, "");
}

const RC_SEPARATED = /^(\d{2})\s*\/\s*(\d{2})\s*-\s*(\d{6,8})(?:\s*([A-Z]))?$/;
const RC_COMPACT = /^(\d{2})(\d{2})(\d{6,8})([A-Z])?$/;

/**
 * Validates an Algerian Registre du Commerce number `YY/WW-SSSSSSS[ L]`.
 * Both separated (`16/16-0123456 B`) and compact (`16160123456B`) accepted.
 */
export function validateRC(input: string): FieldValidation {
  const raw = input.trim().toUpperCase();
  if (raw === "") return okV();

  let m = RC_SEPARATED.exec(raw);
  if (!m) m = RC_COMPACT.exec(raw.replace(/[\s/\-]/g, ""));
  if (!m) {
    return failV(
      "Expected an RC like 'YY/WW-SSSSSSS' (optional trailing letter).",
    );
  }

  const [, year, wilaya, sequence, legalForm] = m;
  if (!isValidWilayaCode(wilaya)) {
    return failV(`Embedded wilaya code '${wilaya}' is out of range 01–58.`);
  }
  return okV(
    `${year}/${wilaya}-${sequence}${legalForm ? ` ${legalForm}` : ""}`,
  );
}

/** Validates an Algerian NIF (15-digit fiscal ID). */
export function validateNIF(input: string): FieldValidation {
  const v = compact(input);
  if (v === "") return okV();
  if (!/^\d+$/.test(v)) return failV("NIF must contain digits only.");
  if (v.length !== 15) {
    return failV(`NIF must be exactly 15 digits, got ${v.length}.`);
  }
  return okV(v);
}

/** Validates an Algerian NIS (15-digit statistical ID). */
export function validateNIS(input: string): FieldValidation {
  const v = compact(input);
  if (v === "") return okV();
  if (!/^\d+$/.test(v)) return failV("NIS must contain digits only.");
  if (v.length !== 15) {
    return failV(`NIS must be exactly 15 digits, got ${v.length}.`);
  }
  return okV(v);
}

/**
 * Reduces any accepted phone representation to its national significant number
 * (no country code, no trunk 0). Returns `null` if unparseable.
 */
export function toNsn(input: string): string | null {
  let s = input.replace(/[\s.\-()]/g, "");
  if (s.startsWith("+")) s = s.slice(1);
  if (s.startsWith("00")) s = s.slice(2);
  if (s.startsWith(DIAL_CODE)) {
    s = s.slice(DIAL_CODE.length);
    if (s.startsWith("0")) s = s.slice(1);
  } else if (s.startsWith("0")) {
    s = s.slice(1);
  }
  return /^[0-9]+$/.test(s) ? s : null;
}

export type PhoneKind = "mobile" | "landline";

/** Validates an Algerian phone number (mobile 5x/6x/7x or landline 2x/3x/4x). */
export function validatePhone(input: string): FieldValidation {
  if (compact(input) === "") return okV();
  const nsn = toNsn(input);
  if (nsn === null) return failV("Not a parseable phone number.");
  if (/^[567]\d{8}$/.test(nsn) || /^[234]\d{7,8}$/.test(nsn)) {
    return okV(`+${DIAL_CODE}${nsn}`);
  }
  return failV(
    "Not a valid Algerian number (mobile 5x/6x/7x or landline 2x/3x/4x).",
  );
}

/** Pretty national format, e.g. `0661 23 45 67`. Returns input if unparseable. */
export function formatPhoneNational(input: string): string {
  const nsn = toNsn(input);
  if (nsn === null) return input;
  if (/^[567]/.test(nsn) && nsn.length === 9) {
    return `0${nsn.slice(0, 3)} ${nsn.slice(3, 5)} ${nsn.slice(5, 7)} ${nsn.slice(7)}`;
  }
  return `0${nsn.slice(0, 2)} ${nsn.slice(2).replace(/(\d{2})(?=\d)/g, "$1 ")}`.trim();
}
