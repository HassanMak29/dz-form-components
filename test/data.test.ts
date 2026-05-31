import { describe, expect, it } from "vitest";
import { getWilayas, getWilaya, getCommunes } from "../src/lib/data";

describe("wilaya data", () => {
  const wilayas = getWilayas();

  it("has exactly 58 wilayas", () => {
    expect(wilayas).toHaveLength(58);
  });

  it("has 1541 communes in total", () => {
    const total = wilayas.reduce((n, w) => n + w.communes.length, 0);
    expect(total).toBe(1541);
  });

  it("codes are zero-padded 01..58 and unique", () => {
    const codes = wilayas.map((w) => w.code);
    expect(codes[0]).toBe("01");
    expect(codes.at(-1)).toBe("58");
    expect(new Set(codes).size).toBe(58);
    for (const c of codes) expect(c).toMatch(/^\d{2}$/);
  });

  it("every wilaya has trilingual names", () => {
    for (const w of wilayas) {
      expect(w.name.ar).toBeTruthy();
      expect(w.name.fr).toBeTruthy();
      expect(w.name.en).toBeTruthy();
    }
  });

  it("looks up a wilaya by padded or unpadded code", () => {
    expect(getWilaya("16")?.name.fr).toBe("Alger");
    expect(getWilaya("1")?.name.fr).toBe("Adrar");
  });

  it("Alger has 57 communes", () => {
    expect(getCommunes("16")).toHaveLength(57);
  });

  it("returns empty array for unknown wilaya", () => {
    expect(getCommunes("99")).toEqual([]);
  });
});
