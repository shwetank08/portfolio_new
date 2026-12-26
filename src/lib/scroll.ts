import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { enterProgress, leaveProgress, pinnedProgress } from "./progress";

gsap.registerPlugin(ScrollTrigger);

/** Single smooth-scroll instance shared by DOM (GSAP) and WebGL (R3F). */
export let lenis: Lenis | null = null;

export function startLenis() {
  if (lenis) return lenis;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  lenis = new Lenis({ lerp: reduced ? 1 : 0.09, smoothWheel: !reduced });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

/* ── Section registry: the 3D scene reads scroll progress of named DOM sections ── */
const sections = new Map<string, HTMLElement>();
export const registerSection = (id: string) => (el: HTMLElement | null) => {
  if (el) sections.set(id, el);
  else sections.delete(id);
};

const rect = (id: string) => sections.get(id)?.getBoundingClientRect();

/* DOM adapters over the pure maths in ./progress (unregistered section → 0) */
export function enter(id: string) {
  const r = rect(id);
  return r ? enterProgress(r.top, innerHeight) : 0;
}
export function leave(id: string) {
  const r = rect(id);
  return r ? leaveProgress(r.bottom, innerHeight) : 0;
}
export function pinned(id: string) {
  const r = rect(id);
  return r ? pinnedProgress(r.top, r.height, innerHeight) : 0;
}

/** Pointer in normalised device coords, for parallax. */
export const pointer = { x: 0, y: 0 };
if (typeof window !== "undefined") {
  window.addEventListener("pointermove", (e) => {
    pointer.x = (e.clientX / innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / innerHeight) * 2 + 1;
  });
}
