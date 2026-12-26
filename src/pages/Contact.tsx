import { useState, type FormEvent } from "react";
import { profile } from "../data/profile";
import { sendContact, type SendResult } from "../lib/contact";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";

type Status = "idle" | "sending" | SendResult;
const field =
  "w-full border-0 border-b border-white/20 bg-transparent py-4 font-display text-2xl text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-white sm:text-3xl";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "");
    setStatus("sending");
    setStatus(await sendContact(profile.formAccessKey, { name: get("name"), email: get("email"), topic: get("topic"), message: get("message") }));
  }

  return (
    <div>
      <Seo title="Contact" description={`Get in touch with ${profile.name}.`} />
      <PageHeader index="04" label="Contact" title="Let's talk" sub="Hiring for an AI or full-stack role, or have a problem worth solving? Tell me about it. I usually reply within 24 hours." />

      <div className="px-5 pb-24 sm:px-10">
        <Reveal className="mx-auto max-w-3xl">
          {status === "sent" ? (
            <div className="py-20" role="status">
              <p className="font-display text-5xl font-bold text-white">Message sent.</p>
              <p className="mt-4 text-zinc-400">Thanks for reaching out. I'll get back to you soon.</p>
              <button onClick={() => setStatus("idle")} className="label mt-10 underline underline-offset-8 hover:text-white">
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-10">
              <div className="grid gap-10 sm:grid-cols-2">
                <label className="block">
                  <span className="label">01 — Your name</span>
                  <input name="name" required autoComplete="name" className={field} placeholder="Jane Doe" />
                </label>
                <label className="block">
                  <span className="label">02 — Your email</span>
                  <input name="email" type="email" required autoComplete="email" className={field} placeholder="jane@company.com" />
                </label>
              </div>
              <label className="block">
                <span className="label">03 — Reaching out about</span>
                <select name="topic" className={`${field} [&>option]:bg-ink-900`} defaultValue="A full-time role">
                  <option>A full-time role</option>
                  <option>A freelance / contract project</option>
                  <option>A collaboration</option>
                  <option>Just saying hi</option>
                </select>
              </label>
              <label className="block">
                <span className="label">04 — Message</span>
                <textarea name="message" required rows={4} className={`${field} resize-none`} placeholder="What problem are you trying to solve?" />
              </label>
              {status === "error" && (
                <p role="alert" className="text-sm text-rose-400">Your message couldn't be sent. Please try again in a moment.</p>
              )}
              {status === "not-configured" && (
                <p role="alert" className="text-sm text-amber-400">The contact form isn't connected yet. Set VITE_WEB3FORMS_KEY in .env.</p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="group inline-flex items-center gap-4 rounded-full bg-white px-10 py-5 font-mono text-sm tracking-widest text-black uppercase transition hover:bg-zinc-300 disabled:opacity-50"
              >
                {status === "sending" ? "Sending…" : "Send message"} <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </div>
  );
}
