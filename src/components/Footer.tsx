import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { lenis } from "../lib/scroll";

export const socialLinks = [
  { href: profile.socials.github, label: "GitHub" },
  { href: profile.socials.linkedin, label: "LinkedIn" },
  { href: `mailto:${profile.email}`, label: "Email" },
];

function useLocalTime() {
  const fmt = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: profile.timezone, timeZoneName: "short" });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export default function Footer() {
  const time = useLocalTime();
  return (
    <footer className="relative border-t hairline px-5 py-8 sm:px-10">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 [&_.label]:whitespace-nowrap">
        <p className="label">© {new Date().getFullYear()} {profile.name}</p>
        <p className="label">Local time — {time}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {socialLinks.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="label transition-colors hover:text-white">
              {s.label}
            </a>
          ))}
        </div>
        <button onClick={() => lenis?.scrollTo(0, { duration: 1.6 })} className="label text-left transition-colors hover:text-white">
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
