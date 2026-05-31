import * as React from "react";
import { Input } from "./input";
import { validateNIF, type FieldValidation } from "../lib/validators";

export interface NIFInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "onChange" | "value" | "defaultValue"
> {
  value?: string;
  defaultValue?: string;
  /** Fired on edit with the raw value, normalized digits, and validation. */
  onChange?: (next: {
    value: string;
    normalized: string | null;
    validation: FieldValidation;
  }) => void;
  /** Validate only after blur. Default true. */
  validateOnBlur?: boolean;
  invalid?: boolean;
}

/**
 * Input for an Algerian **NIF** (Numéro d'Identification Fiscale, 15 digits).
 * Accepts spaces while typing; emits the compacted digit string.
 */
export const NIFInput = React.forwardRef<HTMLInputElement, NIFInputProps>(
  (
    {
      value,
      defaultValue,
      onChange,
      validateOnBlur = true,
      invalid,
      onBlur,
      ...rest
    },
    ref,
  ) => {
    const isControlled = value !== undefined;
    const [inner, setInner] = React.useState(defaultValue ?? "");
    const [touched, setTouched] = React.useState(false);
    const raw = isControlled ? (value ?? "") : inner;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      // Allow only digits and spaces, cap at 15 digits.
      const cleaned = e.target.value.replace(/[^\d\s]/g, "");
      const digits = cleaned.replace(/\s/g, "").slice(0, 15);
      const next = digits;
      if (!isControlled) setInner(next);
      const validation = validateNIF(next);
      onChange?.({
        value: next,
        normalized: validation.valid ? (validation.normalized ?? null) : null,
        validation,
      });
    };

    const validation = validateNIF(raw);
    const showInvalid =
      invalid ??
      (raw !== "" && !validation.valid && (!validateOnBlur || touched));

    return (
      <Input
        ref={ref}
        value={raw}
        inputMode="numeric"
        invalid={showInvalid}
        onChange={handleChange}
        onBlur={(e) => {
          setTouched(true);
          onBlur?.(e);
        }}
        placeholder="000000000000000"
        autoComplete="off"
        {...rest}
      />
    );
  },
);
NIFInput.displayName = "NIFInput";
