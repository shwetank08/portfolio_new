import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "../data/profile";

/** Short intro: counts to 100 while fonts + WebGL warm up, then wipes away. */
export default function Loader() {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1400);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else document.fonts.ready.then(() => setTimeout(() => setDone(true), 200));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[70] flex flex-col justify-between bg-ink-950 p-5 sm:p-10"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <span className="label">{profile.role}</span>
          <div className="flex items-end justify-between">
            <span className="font-display text-2xl font-bold text-white sm:text-4xl">{profile.name}</span>
            <span className="font-display text-7xl font-bold text-white tabular-nums sm:text-[10rem] sm:leading-none">{n}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
