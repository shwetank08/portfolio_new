import { Link, useParams } from "react-router";
import { projects } from "../data/profile";
import { findProject } from "../lib/projects";
import PageHeader from "../components/PageHeader";
import PillLink from "../components/PillLink";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";
import NotFound from "./NotFound";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-6 border-t hairline py-12 sm:grid-cols-[1fr_2fr]">
      <p className="label">{label}</p>
      <div>{children}</div>
    </Reveal>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const hit = findProject(projects, slug);
  if (!hit) return <NotFound />;
  const { project: p, index: idx, next } = hit;

  return (
    <article>
      <Seo title={p.title} description={p.summary} />
      <PageHeader index={String(idx + 1).padStart(2, "0")} label={`${p.category} · ${p.year}`} title={p.title} sub={p.summary} />

      <div className="flex flex-wrap gap-3 px-5 sm:px-10">
        {p.links.live && <PillLink to={p.links.live} solid>Live demo ↗</PillLink>}
        {p.links.github && <PillLink to={p.links.github}>Source code ↗</PillLink>}
        <Link to="/projects" className="label self-center px-3 hover:text-white">← All works</Link>
      </div>

      {p.image ? (
        <Reveal className="mt-16 px-5 sm:px-10">
          <img src={p.image} alt={`${p.title} screenshot`} className="w-full rounded-md border hairline" />
        </Reveal>
      ) : (
        <Reveal
          className="mx-5 mt-16 aspect-[21/9] rounded-md border hairline sm:mx-10"
          style={{ background: `radial-gradient(circle at 70% 30%, ${p.color}40, transparent 55%), repeating-linear-gradient(90deg, #ffffff08 0 1px, transparent 1px 48px), repeating-linear-gradient(0deg, #ffffff08 0 1px, transparent 1px 48px)` }}
        />
      )}

      <section className="grid gap-px px-5 py-20 sm:grid-cols-3 sm:px-10">
        {p.impact.map((m, i) => (
          <Reveal key={m} delay={i * 0.08} className="border-l-2 py-2 pl-6" style={{ borderColor: p.color }}>
            <p className="label mb-3">Impact 0{i + 1}</p>
            <p className="font-display text-2xl font-bold text-white sm:text-3xl">{m}</p>
          </Reveal>
        ))}
      </section>

      <div className="px-5 sm:px-10">
        <Row label="(a) The problem">
          <p className="text-xl leading-relaxed text-zinc-300 sm:text-2xl">{p.problem}</p>
        </Row>
        <Row label="(b) The solution">
          <p className="text-xl leading-relaxed text-zinc-300 sm:text-2xl">{p.solution}</p>
        </Row>
        <Row label="(c) How it works">
          <ol className="space-y-5">
            {p.architecture.map((a, i) => (
              <li key={a} className="grid grid-cols-[40px_1fr] text-lg text-zinc-300">
                <span className="font-mono text-sm text-zinc-500">0{i + 1}</span>
                {a}
              </li>
            ))}
          </ol>
        </Row>
        <Row label="(d) Stack">
          <div className="flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="rounded-sm border border-white/20 px-3 py-1.5 font-mono text-sm text-white">{s}</span>
            ))}
          </div>
        </Row>
      </div>

      {next && (
      <Link to={`/projects/${next.slug}`} className="group mt-20 block border-t hairline px-5 pt-16 pb-24 sm:px-10">
        <p className="label mb-6">Next project →</p>
        <p className="font-display text-[12vw] leading-[0.9] font-bold tracking-tighter text-white/30 transition-colors duration-500 group-hover:text-white sm:text-[8vw]">
          {next.title}
        </p>
      </Link>
      )}
    </article>
  );
}
