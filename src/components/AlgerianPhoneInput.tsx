import * as React from "react";
import { cn } from "../lib/cn";
import { validatePhone, toNsn, type FieldValidation } from "../lib/validators";
import { DEFAULT_LANG, dir } from "../lib/i18n";
import type { Lang } from "../lib/types";

export interface AlgerianPhoneInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "onChange" | "value" | "defaultValue" | "type"
> {
  /** Controlled national significant number (digits only, no +213). */
  value?: string;
  defaultValue?: string;
  /**
   * Fired on every edit with the raw NSN, the E.164 form (when valid),
   * and the validation result.
   */
  onChange?: (next: {
    nsn: string;
    e164: string | null;
    validation: FieldValidation;
  }) => void;
  lang?: Lang;
  /** When true, validates only after the field loses focus. Default true. */
  validateOnBlur?: boolean;
  invalid?: boolean;
}

const DIAL = "+213";

/**
 * Phone field with a fixed `+213` prefix that accepts and emits the national
 * significant number, validating Algerian mobile and landline formats.
 */
export const AlgerianPhoneInput = React.forwardRef<
  HTMLInputElement,
  AlgerianPhoneInputProps
>(
  (
    {
      value,
      defaultValue,
      onChange,
      lang = DEFAULT_LANG,
      validateOnBlur = true,
      invalid,
      className,
      disabled,
      onBlur,
      ...rest
    },
    ref,
  ) => {
    const isControlled = value !== undefined;
    const [inner, setInner] = React.useState(defaultValue ?? "");
    const [touched, setTouched] = React.useState(false);
    const raw = isControlled ? (value ?? "") : inner;

    const emit = (digits: string) => {
      const validation = validatePhone(digits);
      const nsn =
        toNsn(digits.startsWith("0") ? digits : `0${digits}`) ?? digits;
      onChange?.({
        nsn: digits,
        e164: validation.valid ? (validation.normalized ?? null) : null,
        validation,
      });
      void nsn;
    };

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
      // Keep digits only; strip an accidental leading trunk 0.
      let digits = e.target.value.replace(/\D/g, "");
      if (digits.startsWith("0")) digits = digits.slice(1);
      if (!isControlled) setInner(digits);
      emit(digits);
    };

    const validation = validatePhone(raw);
    const showInvalid =
      invalid ??
      (raw !== "" && !validation.valid && (!validateOnBlur || touched));

    return (
      <div
        dir={dir(lang)}
        className={cn(
          "flex h-10 w-full items-stretch overflow-hidden rounded-md border border-[var(--input)] bg-[var(--background)] focus-within:ring-2 focus-within:ring-[var(--ring)] focus-within:ring-offset-2 focus-within:ring-offset-[var(--background)]",
          showInvalid &&
            "border-[var(--destructive)] focus-within:ring-[var(--destructive)]",
          disabled && "opacity-50",
          className,
        )}
      >
        <span
          dir="ltr"
          className="flex select-none items-center border-e border-[var(--input)] bg-[var(--muted)] px-3 text-sm text-[var(--muted-foreground)]"
        >
          {DIAL}
        </span>
        <input
          ref={ref}
          type="tel"
          inputMode="numeric"
          dir="ltr"
          autoComplete="tel-national"
          value={raw}
          disabled={disabled}
          aria-invalid={showInvalid || undefined}
          onChange={handleInput}
          onBlur={(e) => {
            setTouched(true);
            onBlur?.(e);
          }}
          className="w-full bg-transparent px-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none disabled:cursor-not-allowed"
          placeholder="661 23 45 67"
          {...rest}
        />
      </div>
    );
  },
);
AlgerianPhoneInput.displayName = "AlgerianPhoneInput";
