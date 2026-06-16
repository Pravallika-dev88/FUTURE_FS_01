import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Code2,
  Database,
  Layout,
  Cpu,
  Send,
  Twitter,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alex Rivera — Full Stack Developer & Designer" },
      {
        name: "description",
        content:
          "Portfolio of Alex Rivera, a full-stack developer crafting fast, accessible web products with React, TypeScript, and Node.js.",
      },
      { property: "og:title", content: "Alex Rivera — Full Stack Developer" },
      {
        property: "og:description",
        content: "Selected work, skills, and a way to get in touch.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Alex Rivera",
          jobTitle: "Full Stack Developer",
          url: "/",
          sameAs: [
            "https://github.com/",
            "https://www.linkedin.com/",
          ],
        }),
      },
    ],
  }),
  component: Portfolio,
});

const SKILLS = [
  "TypeScript", "React", "Next.js", "Node.js", "TanStack", "PostgreSQL",
  "Tailwind CSS", "Framer Motion", "Prisma", "tRPC", "Docker", "AWS",
  "Figma", "GraphQL", "Redis", "Vitest",
];

const STACK = [
  { icon: Layout, label: "Frontend", items: ["React 19", "TanStack Start", "Tailwind v4", "Radix UI"] },
  { icon: Cpu, label: "Backend", items: ["Node.js", "tRPC", "REST APIs", "WebSockets"] },
  { icon: Database, label: "Data", items: ["PostgreSQL", "Prisma", "Redis", "Supabase"] },
  { icon: Code2, label: "Tooling", items: ["Vite", "Vitest", "Docker", "GitHub Actions"] },
];

const PROJECTS = [
  {
    n: "01",
    title: "Linkfold",
    tag: "SaaS · Full Stack",
    year: "2025",
    desc: "A link-in-bio tool with realtime analytics, custom domains, and a no-code page builder. Built for creators who want full ownership of their landing pages.",
    stack: ["Next.js", "Postgres", "Stripe", "Cloudflare"],
    href: "#",
  },
  {
    n: "02",
    title: "Northbeam Notes",
    tag: "Productivity · React",
    year: "2025",
    desc: "Markdown-first knowledge base with bi-directional linking, local-first sync, and a graph view. Earned 4k stars in its first month on GitHub.",
    stack: ["React", "TipTap", "SQLite", "Yjs"],
    href: "#",
  },
  {
    n: "03",
    title: "Halftide API",
    tag: "Open Source · Backend",
    year: "2024",
    desc: "Lightweight tide and surf forecast API used by 12 indie iOS apps. Caches NOAA data at the edge with a 99.98% uptime over 8 months.",
    stack: ["Node.js", "Hono", "Redis", "Workers"],
    href: "#",
  },
  {
    n: "04",
    title: "Future Interns — Task Tracker",
    tag: "Internship · Full Stack",
    year: "2024",
    desc: "A submission and feedback portal built during my Full Stack internship at Future Interns. Role-based dashboards for mentors and interns.",
    stack: ["React", "Express", "MongoDB", "JWT"],
    href: "#",
  },
];

function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 mt-4">
        <div className="flex items-center justify-between rounded-full border border-white/10 bg-background/60 backdrop-blur-xl pl-5 pr-2 py-2">
          <a href="#top" className="flex items-center gap-2 text-sm font-medium">
            <span className="h-2 w-2 rounded-full bg-lime shadow-[0_0_12px_var(--lime)]" />
            <span>Alex Rivera</span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            <a href="#work" className="hover:text-foreground transition">Work</a>
            <a href="#about" className="hover:text-foreground transition">About</a>
            <a href="#stack" className="hover:text-foreground transition">Stack</a>
            <a href="#contact" className="hover:text-foreground transition">Contact</a>
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-lime px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition"
          >
            Let's talk <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative pt-40 pb-28 sm:pt-48 sm:pb-36 overflow-hidden grain">
      {/* orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/3 -left-32 h-[420px] w-[420px] rounded-full bg-lime/20 blur-[120px] animate-orb" />
        <div className="absolute bottom-0 right-0 h-[380px] w-[380px] rounded-full bg-lime/10 blur-[120px] animate-orb [animation-delay:-7s]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground mb-8">
          <span className="h-px w-8 bg-muted-foreground/60" />
          <MapPin className="h-3.5 w-3.5" />
          <span>Remote · Available Q3 2026</span>
        </div>

        <h1 className="font-display text-[clamp(2.75rem,9vw,7.5rem)] leading-[0.95] tracking-tight">
          Building <em className="text-lime not-italic">thoughtful</em>
          <br />
          web products with
          <br />
          <em className="italic text-muted-foreground">code &amp; care.</em>
        </h1>

        <div className="mt-12 grid md:grid-cols-[1fr_auto] gap-8 items-end">
          <p className="max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            I'm Alex — a full-stack developer who treats the browser like a craft.
            For the past four years I've shipped SaaS, internal tools, and open
            source for startups across three continents.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition"
            >
              See my work <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
            </a>
            <a
              href="/resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium hover:bg-white/5 transition"
            >
              Résumé
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const row = [...SKILLS, ...SKILLS];
  return (
    <section aria-label="Skills" className="border-y border-white/10 py-6 bg-surface/40 overflow-hidden">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {row.map((s, i) => (
          <span key={i} className="flex items-center gap-12 text-2xl sm:text-3xl font-display text-muted-foreground">
            {s}
            <Sparkles className="h-4 w-4 text-lime" />
          </span>
        ))}
      </div>
    </section>
  );
}

function SectionLabel({ n, title }: { n: string; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-12 text-xs font-mono uppercase tracking-[0.25em] text-muted-foreground">
      <span className="text-lime">{n}</span>
      <span className="h-px flex-1 bg-white/10" />
      <span>{title}</span>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionLabel n="/01" title="About" />
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-7">
            <h2 className="font-display text-4xl sm:text-6xl leading-[1.05] tracking-tight">
              I care about the small details most people never notice —
              <em className="text-lime"> the ones that make software feel alive.</em>
            </h2>
          </div>
          <div className="md:col-span-5 space-y-5 text-muted-foreground leading-relaxed">
            <p>
              I started coding at fifteen by reverse-engineering a Tumblr theme.
              Today I work across the stack — designing schemas, shipping APIs,
              and obsessing over how a button feels when you press it.
            </p>
            <p>
              Outside the editor I'm usually surfing, brewing pour-over, or
              tinkering with mechanical keyboards. I believe great products
              come from teams that care as much about people as pixels.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4">
              <Stat n="40+" l="Projects shipped" />
              <Stat n="4 yrs" l="Building for the web" />
              <Stat n="12" l="Open source repos" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <div className="font-display text-3xl text-foreground">{n}</div>
      <div className="mt-1 text-xs text-muted-foreground">{l}</div>
    </div>
  );
}

function Projects() {
  return (
    <section id="work" className="py-28 sm:py-36 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionLabel n="/02" title="Selected Work" />
        <div className="grid gap-4">
          {PROJECTS.map((p) => (
            <a
              key={p.n}
              href={p.href}
              className="group relative grid grid-cols-[auto_1fr_auto] sm:grid-cols-[auto_2fr_3fr_auto] items-start gap-4 sm:gap-8 rounded-2xl border border-white/10 bg-surface/40 p-6 sm:p-8 hover:bg-surface/80 hover:border-lime/40 transition-all duration-300"
            >
              <span className="font-mono text-xs text-muted-foreground pt-2">{p.n}</span>
              <div className="min-w-0">
                <h3 className="font-display text-2xl sm:text-4xl leading-tight">{p.title}</h3>
                <div className="mt-2 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  {p.tag} · {p.year}
                </div>
              </div>
              <div className="col-span-3 sm:col-span-1 min-w-0">
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted-foreground">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <ArrowUpRight className="h-6 w-6 shrink-0 text-muted-foreground group-hover:text-lime group-hover:rotate-12 transition-all" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section id="stack" className="py-28 sm:py-36 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionLabel n="/03" title="Tech Stack" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STACK.map(({ icon: Icon, label, items }) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-surface/40 p-6">
              <Icon className="h-5 w-5 text-lime" />
              <div className="mt-6 text-xs font-mono uppercase tracking-wider text-muted-foreground">{label}</div>
              <ul className="mt-3 space-y-1.5">
                {items.map((i) => (
                  <li key={i} className="font-display text-xl">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [state, setState] = useState<{ name: string; email: string; message: string }>({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${state.name}`);
    const body = encodeURIComponent(`${state.message}\n\n— ${state.name}\n${state.email}`);
    window.location.href = `mailto:hello@alexrivera.dev?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="py-28 sm:py-36 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid md:grid-cols-2 gap-12">
        <div>
          <SectionLabel n="/04" title="Contact" />
          <h2 className="font-display text-5xl sm:text-7xl leading-[0.95] tracking-tight">
            Let's build
            <br />
            <em className="text-lime">something good.</em>
          </h2>
          <p className="mt-6 max-w-md text-muted-foreground">
            Have a project in mind, a role to fill, or just want to swap notes on
            React internals? My inbox is open.
          </p>
          <div className="mt-8 space-y-3 text-sm">
            <a href="mailto:hello@alexrivera.dev" className="flex items-center gap-3 hover:text-lime transition">
              <Mail className="h-4 w-4" /> hello@alexrivera.dev
            </a>
            <a href="https://github.com" className="flex items-center gap-3 hover:text-lime transition">
              <Github className="h-4 w-4" /> github.com/alexrivera
            </a>
            <a href="https://linkedin.com" className="flex items-center gap-3 hover:text-lime transition">
              <Linkedin className="h-4 w-4" /> linkedin.com/in/alexrivera
            </a>
            <a href="https://twitter.com" className="flex items-center gap-3 hover:text-lime transition">
              <Twitter className="h-4 w-4" /> @alexrivera
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-surface/40 p-6 sm:p-8 space-y-4">
          <Field label="Name">
            <input
              required
              maxLength={80}
              value={state.name}
              onChange={(e) => setState({ ...state, name: e.target.value })}
              className="w-full bg-transparent border-b border-white/15 py-2 text-base outline-none focus:border-lime transition"
              placeholder="Jane Cooper"
            />
          </Field>
          <Field label="Email">
            <input
              required
              type="email"
              maxLength={120}
              value={state.email}
              onChange={(e) => setState({ ...state, email: e.target.value })}
              className="w-full bg-transparent border-b border-white/15 py-2 text-base outline-none focus:border-lime transition"
              placeholder="jane@company.com"
            />
          </Field>
          <Field label="Message">
            <textarea
              required
              maxLength={1000}
              rows={5}
              value={state.message}
              onChange={(e) => setState({ ...state, message: e.target.value })}
              className="w-full bg-transparent border-b border-white/15 py-2 text-base outline-none focus:border-lime transition resize-none"
              placeholder="Tell me a little about what you're working on…"
            />
          </Field>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-lime px-6 py-3.5 text-sm font-medium text-primary-foreground hover:opacity-90 transition"
          >
            {sent ? "Opening your mail app…" : "Send message"}
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-mono">
        <span>© 2026 Alex Rivera. Crafted in TanStack Start.</span>
        <span>v1.0 — Last updated June 2026</span>
      </div>
    </footer>
  );
}
