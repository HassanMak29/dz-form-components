import * as React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";
import { getWilayas } from "../lib/data";
import { DEFAULT_LANG, STRINGS, dir, localized } from "../lib/i18n";
import type { Lang, WilayaValue } from "../lib/types";

export interface WilayaSelectProps {
  /** Controlled selected wilaya code, e.g. "16". */
  value?: string;
  /** Uncontrolled initial wilaya code. */
  defaultValue?: string;
  /** Fired with the full wilaya object (or null when cleared). */
  onChange?: (value: WilayaValue | null) => void;
  /** Label language and option language. Default "fr". */
  lang?: Lang;
  /** Placeholder text; defaults to a localized string. */
  placeholder?: string;
  disabled?: boolean;
  name?: string;
  id?: string;
  className?: string;
  /** Show the wilaya code prefix in each option (e.g. "16 — Alger"). */
  showCode?: boolean;
}

/** Trilingual dropdown of Algeria's 58 wilayas. */
export function WilayaSelect({
  value,
  defaultValue,
  onChange,
  lang = DEFAULT_LANG,
  placeholder,
  disabled,
  name,
  id,
  className,
  showCode = true,
}: WilayaSelectProps) {
  const wilayas = getWilayas();
  const t = STRINGS[lang];

  const handleValueChange = React.useCallback(
    (code: string) => {
      const w = wilayas.find((x) => x.code === code);
      onChange?.(w ? { code: w.code, name: w.name } : null);
    },
    [onChange, wilayas],
  );

  return (
    <Select
      value={value}
      defaultValue={defaultValue}
      onValueChange={handleValueChange}
      disabled={disabled}
      name={name}
      dir={dir(lang)}
    >
      <SelectTrigger
        id={id}
        className={className}
        aria-label={t.wilayaPlaceholder}
      >
        <SelectValue placeholder={placeholder ?? t.wilayaPlaceholder} />
      </SelectTrigger>
      <SelectContent>
        {wilayas.map((w) => (
          <SelectItem key={w.code} value={w.code}>
            {showCode
              ? `${w.code} — ${localized(w.name, lang)}`
              : localized(w.name, lang)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
