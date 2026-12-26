import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { profile } from "../data/profile";
import Menu from "./Menu";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
        <div className="flex items-center justify-between px-5 py-5 sm:px-10 sm:py-7">
          <Link to="/" className="group flex items-center gap-3 text-white" aria-label="Home">
            <svg viewBox="0 0 32 32" className="size-7 transition-transform duration-700 group-hover:rotate-180" aria-hidden>
              <polygon points="16,2 30,16 16,30 2,16" fill="none" stroke="currentColor" strokeWidth="2.5" />
              <polygon points="16,9 23,16 16,23 9,16" fill="currentColor" />
            </svg>
            <span className="font-display text-xl font-bold tracking-tight">{profile.name}</span>
          </Link>
          <div className="flex items-center gap-8">
            {profile.available && (
              <span className="label hidden items-center gap-2 text-white! md:flex">
                <span className="size-1.5 animate-pulse rounded-full bg-white" /> Available for work
              </span>
            )}
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="relative grid size-10 place-items-center text-white"
            >
              <span className={`absolute h-0.5 w-7 bg-current transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
              <span className={`absolute h-0.5 w-7 bg-current transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
            </button>
          </div>
        </div>
      </header>
      <Menu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
