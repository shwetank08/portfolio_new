import { describe, expect, test } from "vitest";
import { enterProgress, leaveProgress, pinnedProgress } from "./progress";

describe("enterProgress (section top travelling up the viewport)", () => {
  test.each([
    { top: 800, vh: 800, want: 0, why: "top at viewport bottom" },
    { top: 400, vh: 800, want: 0.5, why: "top half-way up" },
    { top: 0, vh: 800, want: 1, why: "top at viewport top" },
    { top: 2000, vh: 800, want: 0, why: "still below the fold: clamped" },
    { top: -500, vh: 800, want: 1, why: "already scrolled past: clamped" },
  ])("$why → $want", ({ top, vh, want }) => {
    expect(enterProgress(top, vh)).toBe(want);
  });
});

describe("leaveProgress (section bottom travelling up the viewport)", () => {
  test.each([
    { bottom: 800, vh: 800, want: 0, why: "bottom at viewport bottom" },
    { bottom: 200, vh: 800, want: 0.75, why: "bottom three-quarters up" },
    { bottom: 0, vh: 800, want: 1, why: "bottom at viewport top" },
    { bottom: 3000, vh: 800, want: 0, why: "bottom far below: clamped" },
    { bottom: -100, vh: 800, want: 1, why: "fully gone: clamped" },
  ])("$why → $want", ({ bottom, vh, want }) => {
    expect(leaveProgress(bottom, vh)).toBe(want);
  });
});

describe("pinnedProgress (sticky section: 0 at pin start → 1 at pin end)", () => {
  test.each([
    { top: 300, height: 3000, vh: 1000, want: 0, why: "not pinned yet" },
    { top: 0, height: 3000, vh: 1000, want: 0, why: "pin starts" },
    { top: -1000, height: 3000, vh: 1000, want: 0.5, why: "half-way through the 2000px pin" },
    { top: -2000, height: 3000, vh: 1000, want: 1, why: "pin ends" },
    { top: -5000, height: 3000, vh: 1000, want: 1, why: "past the pin: clamped" },
  ])("$why → $want", ({ top, height, vh, want }) => {
    expect(pinnedProgress(top, height, vh)).toBe(want);
  });

  test("section no taller than the viewport never divides by zero", () => {
    expect(pinnedProgress(10, 1000, 1000)).toBe(0);
    expect(pinnedProgress(-10, 1000, 1000)).toBe(1);
  });
});
