import { describe, expect, test } from "vitest";
import { wrapText } from "./wrapText";

// Fixed-width stand-in for canvas measureText: every character is 10px wide.
const mono = (s: string) => s.length * 10;

describe("wrapText: break a card title into lines that fit a width", () => {
  test("short title stays on one line", () => {
    expect(wrapText("Hi there", 100, mono)).toEqual(["Hi there"]);
  });

  test("breaks at the last word boundary that fits", () => {
    expect(wrapText("Support Copilot Pro", 160, mono)).toEqual(["Support Copilot", "Pro"]);
  });

  test("a line exactly at the width still fits", () => {
    expect(wrapText("abcd efgh", 90, mono)).toEqual(["abcd efgh"]);
  });

  test("an over-long word gets its own line with no blank line before it", () => {
    expect(wrapText("Supercalifragilistic is long", 50, mono)).toEqual(["Supercalifragilistic", "is", "long"]);
  });

  test("stray spaces in a title never produce blank or padded lines", () => {
    expect(wrapText("  Doc   Mind  ", 1000, mono)).toEqual(["Doc Mind"]);
  });

  test("an empty title draws no lines", () => {
    expect(wrapText("", 100, mono)).toEqual([]);
  });
});
