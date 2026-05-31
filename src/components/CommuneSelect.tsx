import * as React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";
import { getCommunes } from "../lib/data";
import { DEFAULT_LANG, STRINGS, dir, localized } from "../lib/i18n";
import type { CommuneValue, Lang } from "../lib/types";

export interface CommuneSelectProps {
  /** Wilaya code whose communes to list, e.g. "16". Required (dependent field). */
  wilayaCode?: string;
  /** Controlled selected commune (matched by French name). */
  value?: string;
  defaultValue?: string;
  /** Fired with the full commune object (or null when cleared). */
  onChange?: (value: CommuneValue | null) => void;
  lang?: Lang;
  placeholder?: string;
  /** Text shown when no wilaya is selected yet. */
  disabledPlaceholder?: string;
  disabled?: boolean;
  name?: string;
  id?: string;
  className?: string;
  /** Append the postal code to each option when available. */
  showPostCode?: boolean;
}

/**
 * Trilingual commune dropdown that depends on {@link WilayaSelect}.
 * Pass the selected `wilayaCode`; the list updates and resets accordingly.
 */
export function CommuneSelect({
  wilayaCode,
  value,
  defaultValue,
  onChange,
  lang = DEFAULT_LANG,
  placeholder,
  disabledPlaceholder,
  disabled,
  name,
  id,
  className,
  showPostCode = false,
}: CommuneSelectProps) {
  const t = STRINGS[lang];
  const communes = React.useMemo(
    () => (wilayaCode ? getCommunes(wilayaCode) : []),
    [wilayaCode],
  );
  const isDisabled = disabled || !wilayaCode;

  // Reset selection when the parent wilaya changes.
  const prevWilaya = React.useRef(wilayaCode);
  React.useEffect(() => {
    if (prevWilaya.current !== wilayaCode) {
      prevWilaya.current = wilayaCode;
      onChange?.(null);
    }
  }, [wilayaCode, onChange]);

  const handleValueChange = React.useCallback(
    (frName: string) => {
      const c = communes.find((x) => x.name.fr === frName);
      onChange?.(c ? { name: c.name, postCode: c.postCode } : null);
    },
    [communes, onChange],
  );

  const effectivePlaceholder = wilayaCode
    ? (placeholder ?? t.communePlaceholder)
    : (disabledPlaceholder ?? t.communeDisabled);

  return (
    <Select
      // Re-key on wilaya change so the internal value clears with the list.
      key={wilayaCode ?? "none"}
      value={value}
      defaultValue={defaultValue}
      onValueChange={handleValueChange}
      disabled={isDisabled}
      name={name}
      dir={dir(lang)}
    >
      <SelectTrigger
        id={id}
        className={className}
        aria-label={t.communePlaceholder}
      >
        <SelectValue placeholder={effectivePlaceholder} />
      </SelectTrigger>
      <SelectContent>
        {communes.map((c, i) => (
          <SelectItem key={`${c.name.fr}-${i}`} value={c.name.fr}>
            {localized(c.name, lang)}
            {showPostCode && c.postCode ? ` (${c.postCode})` : ""}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
