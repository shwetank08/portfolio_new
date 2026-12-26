import { profile, experience, skills } from "../data/profile";
import PageHeader from "../components/PageHeader";
import PillLink from "../components/PillLink";
import Reveal from "../components/Reveal";
import ScrubText from "../components/ScrubText";
import Seo from "../components/Seo";

export default function About() {
  return (
    <div>
      <Seo title="About" />
      <PageHeader index="03" label="About" title="About" />

      <section className="grid gap-12 px-5 pb-24 sm:px-10 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          {/* Swap for <img src="/me.jpg" …/> once you add a photo to /public */}
          <div className="grid aspect-[4/5] max-w-sm place-items-center rounded-md border hairline bg-[radial-gradient(circle_at_30%_20%,#a78bfa33,transparent_60%)] font-display text-8xl font-bold text-white/70">
            {profile.initials}
          </div>
          <p className="label mt-6">{profile.role}</p>
          <p className="mt-1 text-white">{profile.location}</p>
          <div className="mt-6">
            {profile.resumeUrl && <PillLink to={profile.resumeUrl} download solid>Download resume ↓</PillLink>}
          </div>
        </Reveal>
        <div>
          <ScrubText text={profile.about[0]} className="font-display text-3xl leading-tight font-medium text-white sm:text-4xl" />
          <div className="mt-12 grid gap-8 text-lg leading-relaxed text-zinc-400 sm:grid-cols-2">
            {profile.about.slice(1).map((para) => (
              <Reveal key={para.slice(0, 24)}><p>{para}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      {experience.length > 0 && (
      <section className="px-5 pb-24 sm:px-10">
        <p className="label mb-8">Experience</p>
        <ul className="border-t hairline">
          {experience.map((e) => (
            <Reveal key={e.role + e.company}>
              <li className="grid gap-4 border-b hairline py-10 sm:grid-cols-[1fr_1fr_2fr]">
                <p className="font-mono text-sm text-zinc-400">{e.period}</p>
                <div>
                  <h3 className="text-2xl font-bold">{e.role}</h3>
                  <p className="text-zinc-400">{e.company}</p>
                </div>
                <ul className="space-y-2 text-zinc-300">
                  {e.points.map((pt) => (
                    <li key={pt} className="before:mr-3 before:text-zinc-500 before:content-['—']">{pt}</li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>
      )}

      <section className="px-5 pb-16 sm:px-10">
        <p className="label mb-8">Toolkit</p>
        <div className="grid gap-px overflow-hidden rounded-md border hairline bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g) => (
            <div key={g.group} className="bg-ink-950 p-6">
              <h3 className="mb-5 font-mono text-xs tracking-widest text-zinc-400 uppercase">{g.group}</h3>
              <ul className="space-y-2">
                {g.items.map((s) => <li key={s} className="text-white">{s}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
