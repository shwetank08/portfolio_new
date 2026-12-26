/** How far a resting position may drift from its card (0 = hard snap, 1 = no snap). */
const LIVE_MOTION = 0.3;

/** Index of the card facing the viewer for a 0..1 pinned-scroll progress. */
export function activeIndex(progress: number, count: number): number {
  if (count <= 1) return 0;
  const p = Math.min(1, Math.max(0, progress));
  return Math.round(p * (count - 1));
}

/** Pull a continuous carousel position mostly onto the nearest card. */
export function snapPosition(raw: number): number {
  const nearest = Math.round(raw);
  return nearest + (raw - nearest) * LIVE_MOTION;
}
