import { describe, expect, test } from "vitest";
import { activeIndex, snapPosition } from "./carousel";

describe("activeIndex: which card faces the viewer for a pinned-scroll progress", () => {
  test.each([
    { p: 0, count: 5, want: 0, why: "start shows the first card" },
    { p: 1, count: 5, want: 4, why: "end shows the last card" },
    { p: 0.5, count: 5, want: 2, why: "middle shows the middle card" },
    { p: 0.6, count: 5, want: 2, why: "2.4 rounds down to card 2" },
    { p: 0.65, count: 5, want: 3, why: "2.6 rounds up to card 3" },
    { p: 1.3, count: 5, want: 4, why: "overshoot is clamped to the last card" },
    { p: -0.2, count: 5, want: 0, why: "undershoot is clamped to the first card" },
    { p: 0.7, count: 1, want: 0, why: "a single project is always active" },
    { p: 0.7, count: 0, want: 0, why: "no projects still yields a safe index" },
  ])("$why", ({ p, count, want }) => {
    expect(activeIndex(p, count)).toBe(want);
  });
});

describe("snapPosition: carousel rests on cards but keeps a little live motion", () => {
  test("a whole-card position is left exactly where it is", () => {
    expect(snapPosition(0)).toBe(0);
    expect(snapPosition(3)).toBe(3);
  });

  test.each([1.2, 1.4, 1.6, 1.8, 3.1, 3.45])("%s is pulled toward its nearest card", (raw) => {
    const nearest = Math.round(raw);
    expect(Math.abs(snapPosition(raw) - nearest)).toBeLessThan(Math.abs(raw - nearest));
  });

  test("still moves a little between cards (not a hard snap)", () => {
    expect(snapPosition(1.2)).not.toBe(1);
    expect(snapPosition(1.2)).toBeGreaterThan(1);
  });

  test("never runs backwards while scrolling forwards", () => {
    let prev = -Infinity;
    for (let raw = 0; raw <= 4; raw += 0.01) {
      const s = snapPosition(raw);
      expect(s).toBeGreaterThanOrEqual(prev);
      prev = s;
    }
  });
});
