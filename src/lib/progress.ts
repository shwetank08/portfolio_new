/** Pure scroll-progress maths. Every result is clamped to 0..1. */
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** 0 when the section's top is at the viewport bottom → 1 when it reaches the top. */
export function enterProgress(top: number, vh: number): number {
  return clamp01((vh - top) / vh);
}

/** 0 when the section's bottom is at the viewport bottom → 1 when it leaves the top. */
export function leaveProgress(bottom: number, vh: number): number {
  return clamp01((vh - bottom) / vh);
}

/** Progress through a sticky section: 0 at pin start → 1 at pin end. */
export function pinnedProgress(top: number, height: number, vh: number): number {
  return clamp01(-top / Math.max(1, height - vh));
}
