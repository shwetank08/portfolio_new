/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit this file to make the portfolio yours: no component
 *  changes needed. Replace every "Your Name"/placeholder value.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: "Shwetank Singh",
  initials: "SS",
  role: "Software & AI Engineer",
  location: "India · Open to remote",
  timezone: "Asia/Kolkata",
  statement:
    "I design AI systems that read, reason and act, then engineer them until they are fast, reliable and worth paying for.",
  email: "shwetanksingh.in@gmail.com",
  resumeUrl: "", // add your PDF as /public/resume.pdf, then set this to "/resume.pdf" (empty hides the button)
  // Contact form key from https://web3forms.com, read from .env (VITE_WEB3FORMS_KEY). Never commit .env.
  formAccessKey: import.meta.env.VITE_WEB3FORMS_KEY ?? "",
  available: true,
  tagline: "I build AI products that turn messy problems into measurable business value.",
  intro:
    "Full-stack engineer specialising in LLM applications: retrieval systems, agents, and the production plumbing that makes them reliable, fast and affordable.",
  socials: {
    github: "https://github.com/shwetank08",
    linkedin: "https://www.linkedin.com/in/shwetanksingh-/",
  },
  about: [
    "I'm a software engineer who builds AI that does real work: agents that take actions, voice bots that talk to customers, and the checks that keep them safe and measurable.",
    "Most recently I was tech lead for PolicyNest, a four-person team building a voice agent for insurance support that callers can speak to in English, Hindi or Hinglish. I owned the contract between the agent and the web app, wrote most of the code, and took it to a hosted deployment on Vercel, LiveKit Cloud and PostgreSQL.",
    "I prefer rules in code to rules in prompts. In my outbound sales agent, the model only pulls out facts with exact quotes; code checks every quote and decides the score, and a person approves every email before it is sent. Tests and eval sets tell me when a change makes things worse.",
    "I also build the product around the model: React and TypeScript front-ends, Node.js and Python back-ends, and databases from MongoDB to PostgreSQL.",
  ],
};

/** Headline numbers shown in the hero. Keep them honest and specific. */
export const stats = [
  { value: "3", label: "products built end to end" },
  { value: "300+", label: "automated tests written" },
  { value: "21/21", label: "agent eval cases passing" },
  { value: "4", label: "engineers led as tech lead" },
];

/** "What I can do for you": framed as outcomes, not buzzwords. */
export const services = [
  {
    icon: "Bot",
    title: "AI Agents & Automation",
    body: "Tool-using agents that handle real workflows (support triage, research, ops), with evals, guardrails and human-in-the-loop where it matters.",
  },
  {
    icon: "Database",
    title: "RAG & Knowledge Systems",
    body: "Search and Q&A over your documents, with hybrid retrieval, re-ranking and citations, tuned for accuracy and cost.",
  },
  {
    icon: "Layers",
    title: "Full-Stack AI Products",
    body: "From idea to deployed product: React front-ends, typed APIs, streaming UIs, auth and analytics. Not just a notebook.",
  },
  {
    icon: "LineChart",
    title: "LLMOps & Evaluation",
    body: "Observability, prompt and version management, automated eval suites and cost dashboards so AI keeps working after launch.",
  },
];

export type Project = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  category: "AI" | "Full-Stack" | "Data";
  featured?: boolean;
  impact: string[]; // measurable outcomes: the most important part!
  problem: string;
  solution: string;
  architecture: string[];
  stack: string[];
  links: { live?: string; github?: string };
  year: string;
  color: string; // accent colour of the 3D card
  image?: string; // optional screenshot, e.g. "/projects/policynest.jpg" in /public
};

export const projects: Project[] = [
  {
    slug: "policynest",
    title: "PolicyNest: AI Voice Agent",
    summary:
      "A browser-based voice agent for insurance support. Customers talk to it in English, Hindi or Hinglish, and it answers from their own verified policy record.",
    tags: ["Voice AI", "Agents", "RAG", "Tech Lead"],
    category: "AI",
    featured: true,
    impact: [
      "Led a team of 4 as tech lead",
      "Policy data unlocked only after 2-step verification",
      "74 automated tests + LiveKit simulation scenarios",
    ],
    problem:
      "Insurance support calls are repetitive (premiums, renewal dates, policy copies), but the answers are personal, so a bot must never guess or leak another customer's data. Many callers also mix Hindi and English in one sentence.",
    solution:
      "A real-time voice pipeline: the customer signs in, joins a LiveKit room from the browser and speaks with a Python agent. The agent verifies the caller, retrieves answers only from that caller's own policy record, and hands off to a human with a redacted summary when asked or when the caller is upset.",
    architecture: [
      "React + Vite call UI; Express API issues short-lived LiveKit room tokens from a signed session cookie",
      "Python LiveKit agent with swappable speech-to-text, LLM and text-to-speech providers (LiveKit Inference or Sarvam for Hindi/Hinglish)",
      "Policy tools are added to the agent only after the policy number is confirmed, so the model cannot reach policy data before verification, whatever the prompt says",
      "Small RAG over the verified caller's record only, with masked phone, email and address fields",
      "Typed event contract between agent and browser drives live transcript, call status and handoff panel",
      "Deployed with the web app and API on Vercel, the agent on LiveKit Cloud and accounts in hosted PostgreSQL",
    ],
    stack: ["Python", "LiveKit Agents", "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Vercel"],
    links: { github: "https://github.com/shwetank08/policynest-ai-voice-agent" },
    year: "2026",
    color: "#38bdf8",
  },
  {
    slug: "outbound-agent",
    title: "Outbound Sales Agent",
    summary:
      "An AI system for a B2B growth team: it researches and scores prospects, drafts outreach for human approval, then handles replies and books the meeting.",
    tags: ["Agents", "LangGraph", "Evals", "Human-in-the-loop"],
    category: "AI",
    featured: true,
    impact: [
      "21/21 eval cases passing, incl. all critical ones",
      "Every score point traced to a quoted source",
      "235 automated tests",
    ],
    problem:
      "A growth lead at a compliance-automation SaaS spent hours each week researching which funded B2B companies might need SOC 2, then writing cold emails and chasing replies to book calls. A case-study project modelled on Sprinto's outbound motion.",
    solution:
      "A pipeline that reads each company's public pages and funding news, scores it on six fit signals, finds the right contact and drafts an email for a human to approve. After approval, a LangGraph reply agent reads the response, offers free times, books the call and keeps the CRM current.",
    architecture: [
      "\"The model reads, the rules decide\": Gemini extracts facts with word-for-word quotes, code checks each quote and a fixed table turns facts into points",
      "Own polite scraper: obeys robots.txt, reads only public addresses, caches pages for 7 days",
      "Review queue with keyboard shortcuts; every human edit is stored as a correction pair that improves later drafts",
      "LangGraph reply agent with tools (check_calendar, propose_time, book_meeting, update_crm), a retry table and hand-off to a person after 3 rounds",
      "Safety rules in code: no email sent twice, only offered and still-free times booked, all demo mail to one fixed inbox",
      "Gmail/Calendar, Zoho and HubSpot integrations; SQLite locally, Supabase Postgres on Vercel",
    ],
    stack: ["Python", "Gemini", "LangGraph", "React", "TypeScript", "Tailwind", "SQLite / Postgres", "HubSpot API"],
    links: { github: "https://github.com/shwetank08/SprintoAgent" },
    year: "2026",
    color: "#a78bfa",
  },
  {
    slug: "habit-tracker",
    title: "Habit Tracker",
    summary:
      "A full-stack habit app: create habits, tick them off daily, and watch streaks and monthly analytics update automatically.",
    tags: ["Full-Stack", "MERN", "Analytics"],
    category: "Full-Stack",
    featured: true,
    impact: [
      "Secure auth with JWT in httpOnly cookies",
      "Streaks computed from date-normalised logs",
      "Monthly stats via MongoDB aggregation pipelines",
    ],
    problem:
      "Most habit apps either track too little to be motivating or bury you in features. I wanted a simple tracker with accurate streaks and a clear monthly view.",
    solution:
      "A React front-end on a REST API with MVC structure. Each completion is stored as a dated log, so streaks and monthly charts are calculated on the server instead of trusted from the browser.",
    architecture: [
      "React (Vite) + Tailwind front-end with Recharts dashboards",
      "Node.js + Express REST API in MVC layout (routes, controllers, models, middleware)",
      "MongoDB schema: User → Habit → HabitLog, with dates normalised to the day",
      "Consecutive-day streak logic and aggregation-based statistics endpoints",
      "Passwords hashed with bcrypt; JWT sessions in httpOnly cookies",
    ],
    stack: ["React", "Vite", "Tailwind", "Recharts", "Node.js", "Express", "MongoDB", "JWT"],
    links: { github: "https://github.com/shwetank08/HabitApp" },
    year: "2026",
    color: "#34d399",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "AI / ML", items: ["LLM APIs", "Agents & Tool Use", "LangGraph", "RAG", "Voice AI (STT · LLM · TTS)", "Structured Output", "Evals", "Prompt Engineering"] },
  { group: "Frontend", items: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Router", "Recharts"] },
  { group: "Backend", items: ["Python", "Node.js", "Express", "PostgreSQL", "MongoDB", "SQLite", "REST APIs", "JWT Auth"] },
  { group: "Infra & Tools", items: ["Vercel", "LiveKit Cloud", "Supabase", "Docker", "Git & GitHub", "HubSpot & Google APIs"] },
];

export type Experience = { role: string; company: string; period: string; points: string[] };

/**
 * Your work and education history, newest first. The About page hides this
 * section while the list is empty. Example entry:
 * { role: "AI Engineer", company: "Acme", period: "2025 — Present", points: ["What you did and its result"] }
 */
export const experience: Experience[] = [];
