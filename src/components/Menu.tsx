import { useEffect } from "react";
import { NavLink } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { lenis } from "../lib/scroll";
import { socialLinks } from "./Footer";

const items = [
  { to: "/", label: "Index" },
  { to: "/projects", label: "Works" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { delay: 0.2 } }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-40 flex flex-col justify-between bg-black/60 px-5 pt-32 pb-8 backdrop-blur-2xl sm:px-10"
        >
          <nav aria-label="Main">
            <ul className="space-y-2">
              {items.map((it, i) => (
                <motion.li
                  key={it.to}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1], duration: 0.7 } }}
                  exit={{ opacity: 0, x: -20, transition: { delay: (items.length - i) * 0.03 } }}
                >
                  <NavLink to={it.to} end={it.to === "/"} className="group flex items-center gap-5 py-1">
                    {({ isActive }) => (
                      <>
                        <span className={`h-px bg-white transition-all duration-500 ${isActive ? "w-16" : "w-4 group-hover:w-16"}`} />
                        <span className="label w-8">0{i + 1}</span>
                        <span className={`font-display text-5xl font-bold tracking-tight transition-colors sm:text-7xl ${isActive ? "text-white" : "text-white/40 group-hover:text-white"}`}>
                          {it.label}
                        </span>
                      </>
                    )}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </nav>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.45 } }}
            exit={{ opacity: 0 }}
            className="flex flex-wrap justify-between gap-4 border-t hairline pt-6"
          >
            {socialLinks.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="label transition-colors hover:text-white">
                {s.label} ↗
              </a>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
