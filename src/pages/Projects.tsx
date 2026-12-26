import { useRef, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { projects } from "../data/profile";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";

const filters = ["All", ...new Set(projects.map((p) => p.category))] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [hover, setHover] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const list = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const hovered = hover !== null ? list[hover] : null;

  return (
    <div onPointerMove={(e) => preview.current && (preview.current.style.transform = `translate3d(${e.clientX + 24}px, ${e.clientY - 90}px, 0)`)}>
      <Seo title="Works" description="Case studies of AI and full-stack products, with the problems they solved and the results." />
      <PageHeader index="02" label="Works" title="Works" sub="Every project starts with a real problem and ends with a measurable result. Pick one for the full case study." />

      <div className="flex flex-wrap gap-2 px-5 pb-10 sm:px-10" role="tablist" aria-label="Filter works">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-1.5 font-mono text-xs tracking-widest uppercase transition-colors ${
              filter === f ? "border-white bg-white text-black" : "border-white/20 text-zinc-400 hover:text-white"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="border-t hairline" onPointerLeave={() => setHover(null)}>
        {list.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.04}>
            <li onPointerEnter={() => setHover(i)}>
              <Link
                to={`/projects/${p.slug}`}
                className={`group grid items-baseline gap-3 border-b hairline px-5 py-8 transition-opacity duration-300 sm:grid-cols-[80px_1fr_auto_auto] sm:gap-10 sm:px-10 ${
                  hover !== null && hover !== i ? "opacity-30" : ""
                }`}
              >
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-4xl font-bold tracking-tight text-white transition-transform duration-500 group-hover:translate-x-4 sm:text-6xl">
                  {p.title}
                </span>
                <span className="label">{p.tags.slice(0, 2).join(" / ")}</span>
                <span className="font-mono text-sm text-zinc-400">{p.year}</span>
              </Link>
            </li>
          </Reveal>
        ))}
      </ul>

      {/* cursor-following preview (desktop) */}
      <div ref={preview} className="pointer-events-none fixed top-0 left-0 z-30 hidden lg:block">
        <AnimatePresence>
          {hovered && (
            <motion.div
              key={hovered.slug}
              initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="w-80 overflow-hidden rounded-md border border-white/15 bg-ink-900 p-5"
              style={{ backgroundImage: `radial-gradient(circle at 80% 20%, ${hovered.color}55, transparent 60%)` }}
            >
              {hovered.image && <img src={hovered.image} alt="" className="mb-4 aspect-video w-full rounded object-cover" />}
              <p className="label" style={{ color: hovered.color }}>{hovered.impact[0]}</p>
              <p className="mt-3 text-sm text-zinc-300">{hovered.summary}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
