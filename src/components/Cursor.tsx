import { useEffect, useRef } from "react";

/** Blend-mode cursor that grows over interactive elements (fine pointers only). */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    document.body.classList.add("has-cursor");
    const el = dot.current!;
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const hot = (e.target as Element).closest("a, button, input, textarea, select, [data-cursor]");
      el.dataset.hot = hot ? "1" : "";
    };
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    loop();
    return () => {
      document.body.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div
      ref={dot}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[60] hidden size-3 rounded-full bg-white mix-blend-difference transition-[width,height] duration-300 data-[hot=1]:size-14 [@media(pointer:fine)]:block"
    />
  );
}
