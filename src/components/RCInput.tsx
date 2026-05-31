import * as React from "react";
import { Input } from "./input";
import { validateRC, type FieldValidation } from "../lib/validators";

export interface RCInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "onChange" | "value" | "defaultValue"
> {
  value?: string;
  defaultValue?: string;
  /** Fired on edit with the raw value, normalized form, and validation. */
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
 * Input for an Algerian **Registre du Commerce** number (`YY/WW-SSSSSSS[ L]`),
 * with structural validation (wilaya code range-checked).
 */
export const RCInput = React.forwardRef<HTMLInputElement, RCInputProps>(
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
      const next = e.target.value;
      if (!isControlled) setInner(next);
      const validation = validateRC(next);
      onChange?.({
        value: next,
        normalized: validation.valid ? (validation.normalized ?? null) : null,
        validation,
      });
    };

    const validation = validateRC(raw);
    const showInvalid =
      invalid ??
      (raw !== "" && !validation.valid && (!validateOnBlur || touched));

    return (
      <Input
        ref={ref}
        value={raw}
        invalid={showInvalid}
        onChange={handleChange}
        onBlur={(e) => {
          setTouched(true);
          onBlur?.(e);
        }}
        placeholder="16/16-0123456 B"
        autoComplete="off"
        {...rest}
      />
    );
  },
);
RCInput.displayName = "RCInput";
