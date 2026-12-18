import { describe, expect, it } from "vitest";
import { asArray, formatMoney, initials, reference, slugify } from "./utils";

describe("slugify", () => {
  it("converts titles to url-safe slugs", () => {
    expect(slugify("Data Analysis: Foundations!")).toBe("data-analysis-foundations");
    expect(slugify("  Product Management  ")).toBe("product-management");
  });
});

describe("formatMoney", () => {
  it("formats GBP amounts", () => {
    expect(formatMoney(1250)).toBe("£1,250");
  });
  it("returns a pending label for zero amounts", () => {
    expect(formatMoney(0)).toBe("Fee pending confirmation");
  });
});

describe("initials", () => {
  it("returns up to two uppercase initials", () => {
    expect(initials("ada lovelace")).toBe("AL");
    expect(initials("Grace Brewster Hopper")).toBe("GB");
    expect(initials("")).toBe("");
  });
});

describe("asArray", () => {
  it("returns arrays and empty arrays otherwise", () => {
    expect(asArray(["a"])).toEqual(["a"]);
    expect(asArray("nope")).toEqual([]);
    expect(asArray(null)).toEqual([]);
  });
});

describe("reference", () => {
  it("generates prefixed unique references", () => {
    const a = reference("MP");
    const b = reference("MP");
    expect(a).toMatch(/^MP-[A-Z0-9]+-[A-Z0-9]+$/);
    expect(a).not.toBe(b);
  });
});
