import { describe, expect, it } from "vitest";
import {
  validateRC,
  validateNIF,
  validateNIS,
  validatePhone,
  toNsn,
  formatPhoneNational,
} from "../src/lib/validators";

describe("validateRC", () => {
  it("accepts separated form with legal-form letter", () => {
    const r = validateRC("16/16-0123456 B");
    expect(r.valid).toBe(true);
    expect(r.normalized).toBe("16/16-0123456 B");
  });

  it("accepts compact form", () => {
    expect(validateRC("16160123456B").valid).toBe(true);
  });

  it("treats empty input as valid (not yet filled)", () => {
    expect(validateRC("").valid).toBe(true);
  });

  it("rejects out-of-range wilaya code", () => {
    const r = validateRC("16/99-0123456");
    expect(r.valid).toBe(false);
    expect(r.message).toMatch(/01–58/);
  });

  it("rejects malformed input", () => {
    expect(validateRC("hello").valid).toBe(false);
  });
});

describe("validateNIF / validateNIS", () => {
  it("accepts exactly 15 digits", () => {
    expect(validateNIF("000016001234567").valid).toBe(true);
    expect(validateNIS("000016001234567").valid).toBe(true);
  });

  it("ignores spaces", () => {
    expect(validateNIF("0000 1600 1234 567").valid).toBe(true);
  });

  it("rejects wrong length", () => {
    const r = validateNIF("12345");
    expect(r.valid).toBe(false);
    expect(r.message).toMatch(/15 digits/);
  });

  it("rejects non-digits", () => {
    expect(validateNIF("0000160012345AB").valid).toBe(false);
  });
});

describe("phone helpers", () => {
  it("parses NSN from many formats", () => {
    expect(toNsn("+213661234567")).toBe("661234567");
    expect(toNsn("00213661234567")).toBe("661234567");
    expect(toNsn("0661234567")).toBe("661234567");
    expect(toNsn("0661 23 45 67")).toBe("661234567");
  });

  it("validates mobile numbers (5x/6x/7x)", () => {
    expect(validatePhone("0661234567").valid).toBe(true);
    expect(validatePhone("0551234567").valid).toBe(true);
    expect(validatePhone("0771234567").valid).toBe(true);
    expect(validatePhone("0661234567").normalized).toBe("+213661234567");
  });

  it("validates landline numbers (2x/3x/4x)", () => {
    expect(validatePhone("021234567").valid).toBe(true);
    expect(validatePhone("0211234567").valid).toBe(true);
  });

  it("rejects invalid leading digit", () => {
    expect(validatePhone("0991234567").valid).toBe(false);
  });

  it("formats national mobile", () => {
    expect(formatPhoneNational("+213661234567")).toBe("0661 23 45 67");
  });
});
