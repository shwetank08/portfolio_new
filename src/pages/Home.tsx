import { useEffect, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { profile, projects, services, skills, stats } from "../data/profile";
import { pinned, registerSection } from "../lib/scroll";
import { activeIndex } from "../lib/carousel";
import ScrubText from "../components/ScrubText";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";

const ease = [0.22, 1, 0.36, 1] as const;

/** Which project the 3D carousel is facing, derived from scroll. */
function useActiveProject() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const update = () => setI(activeIndex(pinned("works"), projects.length));
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
    };
  }, []);
  return i;
}

export default function Home() {
  const active = useActiveProject();
  const p = projects[active];

  return (
    <>
      <Seo />

      {/* 00 — HERO: the 3D name + glass core render behind this */}
      <section ref={registerSection("hero")} className="relative h-svh">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 1, ease }}
          className="absolute top-1/2 left-1/2 mt-[min(16vw,13rem)] w-full max-w-md -translate-x-1/2 px-6 text-center font-mono text-xs leading-relaxed tracking-wide text-zinc-400 uppercase sm:text-sm"
        >
          {profile.role} — {profile.tagline}
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 1 }}
          className="absolute bottom-8 left-5 sm:bottom-10 sm:left-10"
        >
          <p className="label mb-3 text-white!">Status</p>
          <p className="font-mono text-xs text-zinc-400">{new Date().getFullYear()} — {profile.available ? "Open to roles & projects" : "Currently booked"}</p>
          <p className="mt-1 text-sm text-white">{profile.location}</p>
        </motion.div>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.6 }}
          className="label absolute right-5 bottom-10 [writing-mode:vertical-rl] sm:right-10"
        >
          scroll to explore →
        </motion.span>
      </section>

      {/* 01 — STATEMENT: glass core drifts right, words light up */}
      <section ref={registerSection("statement")} className="relative flex min-h-[140vh] items-center px-5 sm:px-10">
        <div className="max-w-4xl lg:max-w-[58%]">
          <p className="label mb-8">(01) — Manifesto</p>
          <ScrubText text={profile.statement} className="font-display text-3xl leading-[1.12] font-medium tracking-tight text-white sm:text-5xl lg:text-6xl" />
          <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <p className="font-display text-4xl font-bold text-white sm:text-5xl">{s.value}</p>
                <p className="label mt-2">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02 — WORKS title: giant 3D "WORKS" + glass core take the stage */}
      <section ref={registerSection("works-intro")} className="relative h-[170vh]">
        <div className="sticky top-0 flex h-svh items-end justify-between px-5 pb-10 sm:px-10">
          <p className="label">(02) — Selected works</p>
          <p className="label">{String(projects.length).padStart(2, "0")} projects</p>
        </div>
      </section>

      {/* 03 — CAROUSEL: pinned; scrolling rotates the curved 3D panels */}
      <section ref={registerSection("works")} style={{ height: `${projects.length * 75 + 100}vh` }} className="relative">
        <div className="sticky top-0 flex h-svh flex-col justify-end px-5 pb-10 sm:px-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <AnimatePresence mode="wait">
              <motion.div key={p.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease }}>
                <p className="font-mono text-sm text-white">{p.year}</p>
                <p className="mt-2 inline-block rounded-sm px-1.5 py-0.5 font-mono text-xs text-black" style={{ background: p.color }}>
                  {p.impact[0]}
                </p>
                <h3 className="mt-3 text-3xl font-bold sm:text-5xl">{p.title}</h3>
                <p className="mt-2 max-w-lg text-sm text-zinc-400">{p.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-sm border border-white/25 px-2 py-1 font-mono text-xs text-white">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="flex shrink-0 flex-col items-start gap-4 sm:items-end">
              <p className="font-mono text-sm text-zinc-400 tabular-nums">
                <span className="text-white">{String(active + 1).padStart(2, "0")}</span> / {String(projects.length).padStart(2, "0")}
              </p>
              <Link to={`/projects/${p.slug}`} className="font-mono text-lg text-white underline-offset-8 hover:underline">
                Case study ↗
              </Link>
              <Link to="/projects" className="label hover:text-white">
                All works →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — CAPABILITIES */}
      <section className="relative px-5 pt-40 sm:px-10">
        <div className="mb-14 flex items-end justify-between">
          <h2 className="text-5xl font-bold sm:text-7xl">Capabilities</h2>
          <p className="label hidden sm:block">(03) — What I bring</p>
        </div>
        <ul className="border-t hairline">
          {services.map((s, i) => (
            <Reveal key={s.title}>
              <li className="group grid gap-4 border-b hairline px-2 py-8 transition-colors duration-500 hover:bg-white sm:grid-cols-[80px_1fr_1fr] sm:items-center sm:px-4" data-cursor>
                <span className="label group-hover:text-black!">0{i + 1}</span>
                <h3 className="text-2xl font-bold transition-colors group-hover:text-black sm:text-4xl">{s.title}</h3>
                <p className="text-zinc-400 transition-colors group-hover:text-zinc-700">{s.body}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* 05 — STACK marquee */}
      <section className="relative overflow-hidden py-32" aria-label="Tech stack">
        <p className="label mb-10 px-5 sm:px-10">(04) — Toolkit</p>
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[0, 1].map((k) => (
            <div key={k} className="flex gap-12" aria-hidden={k === 1}>
              {skills.flatMap((g) => g.items).map((s, i) => (
                <span key={s} className={`font-display text-6xl font-bold sm:text-8xl ${i % 2 ? "text-outline" : "text-white"}`}>
                  {s}
                  <span className="ml-12 text-white/20">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 06 — CONTACT */}
      <section className="relative px-5 pt-16 pb-32 sm:px-10">
        <p className="label mb-10">(05) — Contact</p>
        <Reveal>
          <h2 className="text-[17vw] leading-[0.85] font-bold tracking-tighter sm:text-[13vw]">
            Let's build
            <br />
            <span className="text-outline">something real.</span>
          </h2>
        </Reveal>
        <div className="mt-16 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <a href={`mailto:${profile.email}`} className="font-display text-2xl font-medium text-white underline decoration-white/30 underline-offset-8 transition hover:decoration-white sm:text-4xl">
            {profile.email}
          </a>
          <Link to="/contact" className="group inline-flex items-center gap-4 rounded-full border border-white/30 px-8 py-4 font-mono text-sm text-white uppercase transition-colors hover:bg-white hover:text-black">
            Start a project <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
