import { describe, it, expect } from "vitest";
import { isValidBand, overallBand, rawScoreToBand } from "./bands";

describe("isValidBand", () => {
  it.each([0, 4.5, 7, 9])("accepts %s", (b) => expect(isValidBand(b)).toBe(true));
  it.each([-0.5, 9.5, 6.3, Number.NaN])("rejects %s", (b) => expect(isValidBand(b)).toBe(false));
});

describe("overallBand", () => {
  it("averages exact values", () => {
    expect(overallBand({ listening: 7, reading: 7, writing: 7, speaking: 7 })).toBe(7);
  });

  it("the founder's 8.0 target: 8.5 + 8.5 + 7.0 + 7.5 = 7.875 → 8.0", () => {
    expect(overallBand({ listening: 8.5, reading: 8.5, writing: 7, speaking: 7.5 })).toBe(8);
  });

  it("rounds .25 UP to .5", () => {
    // 6.5 + 6.5 + 5.0 + 7.0 = 25 / 4 = 6.25
    expect(overallBand({ listening: 6.5, reading: 6.5, writing: 5, speaking: 7 })).toBe(6.5);
  });

  it("rounds .75 UP to the next whole band", () => {
    // 4.0 + 3.5 + 4.0 + 3.5 = 15 / 4 = 3.75
    expect(overallBand({ listening: 4, reading: 3.5, writing: 4, speaking: 3.5 })).toBe(4);
  });

  it("rounds .125 DOWN", () => {
    // 6.5 + 6 + 6 + 6 = 24.5 / 4 = 6.125
    expect(overallBand({ listening: 6.5, reading: 6, writing: 6, speaking: 6 })).toBe(6);
  });

  it("throws on an invalid band", () => {
    expect(() => overallBand({ listening: 10, reading: 6, writing: 6, speaking: 6 })).toThrow(RangeError);
  });

  // 🧑‍💻 TODO (you): add tests for .375 and .625 averages. Work out the expected answer by hand first!
});

describe("rawScoreToBand", () => {
  // Anchor points from commonly published conversion tables. They are approximate,
  // because the exact table varies slightly from test to test. Check ielts.org guidance.
  it.each([
    [40, 9],
    [35, 8],
    [30, 7],
    [23, 6],
  ])("listening: %i correct → band %s", (raw, band) => {
    expect(rawScoreToBand(raw, "listening")).toBe(band);
  });

  it.each([
    [39, 9],
    [35, 8],
    [30, 7],
    [23, 6],
  ])("academic reading: %i correct → band %s", (raw, band) => {
    expect(rawScoreToBand(raw, "reading_academic")).toBe(band);
  });

  it.each([-1, 41, 12.5])("throws on invalid raw score %s", (raw) => {
    expect(() => rawScoreToBand(raw, "listening")).toThrow(RangeError);
  });

  // 🧑‍💻 TODO (you): research the General Training Reading table and add tests for it.
  // Notice it's harder than Academic: you need MORE correct answers for the same band. Why?
});
