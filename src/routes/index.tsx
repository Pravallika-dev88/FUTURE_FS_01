import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowDown,
  Download,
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
  Trophy,
  GraduationCap,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pravallika — Aspiring Full Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Pravallika — Computer Science (AI-ML) student building intelligent, full-stack web products and ML pipelines.",
      },
      { property: "og:title", content: "Pravallika — Aspiring Full Stack Developer" },
      {
        property: "og:description",
        content: "Projects, skills, achievements, and contact.",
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
          name: "Pravallika",
          jobTitle: "Aspiring Full Stack Developer",
          url: "/",
        }),
      },
    ],
  }),
  component: Portfolio,
});

const ROLES = [
  "Full Stack Developer",
  "AI / ML Enthusiast",
  "Problem Solver",
  "Open Source Contributor",
];

const SKILLS = [
  { icon: Layout, label: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "TypeScript"] },
  { icon: Cpu, label: "Backend", items: ["Node.js", "Express", "REST APIs", "JWT Auth"] },
  { icon: Database, label: "Data & ML", items: ["MongoDB", "PostgreSQL", "Python", "scikit-learn"] },
  { icon: Code2, label: "Tools", items: ["Git & GitHub", "VS Code", "Figma", "Postman"] },
];

const PROJECTS = [
  {
    title: "Task Tracker — Future Interns",
    tag: "Full Stack · MERN",
    desc: "A submission & feedback portal built during my Full Stack internship. Role-based dashboards for mentors and interns with JWT auth.",
    stack: ["React", "Express", "MongoDB", "JWT"],
  },
  {
    title: "Smart Study Planner",
    tag: "AI · React",
    desc: "An AI-assisted study planner that builds personalized weekly schedules from your goals using a lightweight ML scoring model.",
    stack: ["React", "Python", "FastAPI", "scikit-learn"],
  },
  {
    title: "Portfolio v1",
    tag: "Web · TanStack",
    desc: "This very site — a fast, accessible personal portfolio built with TanStack Start, Tailwind v4 and a custom violet design system.",
    stack: ["TanStack Start", "Tailwind", "TypeScript"],
  },
  {
    title: "Sentiment Dashboard",
    tag: "ML · Data Viz",
    desc: "Real-time sentiment analysis dashboard for product reviews using a fine-tuned NLP model and a Recharts visualization layer.",
    stack: ["Python", "Flask", "React", "Recharts"],
  },
];

const ACHIEVEMENTS = [
  { icon: Trophy, title: "Future Interns — Full Stack Track", desc: "Selected as a Full Stack Web Development intern. Building production-ready projects mentored by industry developers." },
  { icon: GraduationCap, title: "B.Tech in Computer Science (AI-ML)", desc: "Pursuing a specialization in Artificial Intelligence & Machine Learning with a consistent academic record." },
  { icon: Sparkles, title: "Hackathon Finalist", desc: "Reached the final round of an inter-college hackathon with an AI-powered accessibility tool." },
];

function Portfolio() {
  return (
    <div className="min-h-screen text-foreground">
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  const links = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#achievements", label: "Achievements" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 mt-4">
        <div className="flex items-center justify-between rounded-full border border-white/10 bg-background/50 backdrop-blur-xl pl-2 pr-2 py-2">
          <a href="#top" className="flex items-center gap-2.5 pl-1">
            <span className="grid place-items-center h-8 w-8 rounded-full bg-gradient-violet text-xs font-bold text-white">
              P
            </span>
            <span className="text-sm font-semibold hidden sm:inline">Pravallika</span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-foreground transition">
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-violet px-4 sm:px-5 py-2 text-sm font-medium text-white glow-violet hover:opacity-95 transition"
          >
            Let's talk
          </a>
        </div>
      </div>
    </header>
  );
}

function useTypewriter(words: string[], speed = 90, pause = 1400) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i % words.length];
    if (!del && text === w) {
      const t = setTimeout(() => setDel(true), pause);
      return () => clearTimeout(t);
    }
    if (del && text === "") {
      setDel(false);
      setI((v) => (v + 1) % words.length);
      return;
    }
    const t = setTimeout(() => {
      setText((prev) => (del ? prev.slice(0, -1) : w.slice(0, prev.length + 1)));
    }, del ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [text, del, i, words, speed, pause]);
  return text;
}

function Hero() {
  const role = useTypewriter(ROLES);
  return (
    <section id="top" className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      {/* orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-[10%] h-[420px] w-[420px] rounded-full bg-violet/30 blur-[140px] animate-orb" />
        <div className="absolute bottom-0 right-[5%] h-[360px] w-[360px] rounded-full bg-indigo/30 blur-[140px] animate-orb [animation-delay:-7s]" />
      </div>

      <div className="mx-auto max-w-5xl px-5 sm:px-8 w-full text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur px-4 py-1.5 text-xs sm:text-sm text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-violet" />
          <span>Available for internships</span>
          <span className="opacity-50">·</span>
          <MapPin className="h-3.5 w-3.5" />
          <span>Visakhapatnam, IN</span>
        </div>

        <h1 className="mt-8 font-display font-extrabold text-[clamp(3rem,12vw,7.5rem)] leading-[0.95] tracking-tight text-gradient-violet">
          Pravallika
        </h1>

        <div className="mt-5 h-8 sm:h-10 text-lg sm:text-2xl font-medium text-violet">
          Aspiring {role}
          <span className="inline-block w-[2px] h-[1em] align-middle bg-violet ml-1 animate-caret" />
        </div>

        <p className="mt-6 mx-auto max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed">
          Computer Science (AI-ML) student passionate about building intelligent and impactful
          digital solutions — from full-stack web apps to ML pipelines that solve real-world problems.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-violet px-6 py-3 text-sm font-medium text-white glow-violet hover:opacity-95 transition"
          >
            View Projects <ArrowDown className="h-4 w-4" />
          </a>
          <a
            href="/resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium hover:bg-white/10 transition"
          >
            <Download className="h-4 w-4" /> Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium hover:bg-white/10 transition"
          >
            <Mail className="h-4 w-4" /> Contact
          </a>
        </div>

        <div className="mt-10 flex items-center justify-center gap-5 text-muted-foreground">
          <a href="https://github.com" aria-label="GitHub" className="grid place-items-center h-10 w-10 rounded-full border border-white/10 bg-white/5 hover:text-foreground hover:border-violet/50 transition">
            <Github className="h-4 w-4" />
          </a>
          <a href="https://linkedin.com" aria-label="LinkedIn" className="grid place-items-center h-10 w-10 rounded-full border border-white/10 bg-white/5 hover:text-foreground hover:border-violet/50 transition">
            <Linkedin className="h-4 w-4" />
          </a>
          <a href="mailto:pravallika@example.com" className="text-sm hover:text-foreground transition">
            pravallika@example.com
          </a>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="text-center mb-14">
      <div className="text-xs font-mono uppercase tracking-[0.3em] text-violet">{kicker}</div>
      <h2 className="mt-3 font-display font-bold text-3xl sm:text-5xl tracking-tight">{title}</h2>
      <div className="mt-4 mx-auto h-[3px] w-16 rounded-full bg-gradient-violet" />
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading kicker="About" title="A little about me" />
        <div className="grid md:grid-cols-5 gap-8 items-start">
          <div className="md:col-span-2 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <div className="grid place-items-center h-24 w-24 rounded-2xl bg-gradient-violet text-3xl font-bold text-white glow-violet">
              P
            </div>
            <div className="mt-6 font-display text-xl font-semibold">Pravallika</div>
            <div className="text-sm text-muted-foreground">CS (AI-ML) · Visakhapatnam, IN</div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              <Stat n="10+" l="Projects" />
              <Stat n="4+" l="Tech stacks" />
              <Stat n="∞" l="Curiosity" />
            </div>
          </div>
          <div className="md:col-span-3 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Hi, I'm Pravallika — a Computer Science student specializing in Artificial
              Intelligence and Machine Learning. I love building things that live on the web
              and learn from data.
            </p>
            <p>
              My focus is on writing clean, accessible interfaces and pairing them with
              thoughtful backend and ML logic. I'm currently interning as a Full Stack Web
              Developer at <span className="text-foreground">Future Interns</span>, where I
              ship real projects every week.
            </p>
            <p>
              When I'm not coding, you'll find me reading about new AI research, sketching
              UI ideas, or exploring open source.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div className="rounded-xl bg-white/5 border border-white/10 py-3">
      <div className="font-display text-xl font-bold text-foreground">{n}</div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">{l}</div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading kicker="Skills" title="Tools I build with" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SKILLS.map(({ icon: Icon, label, items }) => (
            <div
              key={label}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-violet/40 hover:bg-white/[0.07] transition"
            >
              <div className="grid place-items-center h-11 w-11 rounded-xl bg-gradient-violet text-white">
                <Icon className="h-5 w-5" />
              </div>
              <div className="mt-5 text-xs font-mono uppercase tracking-wider text-muted-foreground">{label}</div>
              <ul className="mt-2 space-y-1.5">
                {items.map((i) => (
                  <li key={i} className="text-base font-medium">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading kicker="Projects" title="Selected work" />
        <div className="grid md:grid-cols-2 gap-5">
          {PROJECTS.map((p) => (
            <article
              key={p.title}
              className="group relative rounded-2xl border border-white/10 bg-white/5 p-7 hover:border-violet/50 hover:bg-white/[0.07] transition overflow-hidden"
            >
              <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-violet/20 blur-3xl opacity-0 group-hover:opacity-100 transition" />
              <div className="text-xs font-mono uppercase tracking-wider text-violet">{p.tag}</div>
              <h3 className="mt-2 font-display text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span key={s} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground">
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-violet">
                View project <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" className="py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading kicker="Achievements" title="Milestones so far" />
        <div className="grid sm:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="grid place-items-center h-11 w-11 rounded-xl bg-gradient-violet text-white">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold leading-tight">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [state, setState] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${state.name}`);
    const body = encodeURIComponent(`${state.message}\n\n— ${state.name}\n${state.email}`);
    window.location.href = `mailto:pravallika@example.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading kicker="Contact" title="Let's build something good" />
        <p className="text-center text-muted-foreground -mt-8 mb-10 max-w-xl mx-auto">
          Have an internship opening, a freelance project, or just want to say hi?
          Drop a message — I reply within a day.
        </p>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 space-y-4 backdrop-blur">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Name">
              <input
                required
                maxLength={80}
                value={state.name}
                onChange={(e) => setState({ ...state, name: e.target.value })}
                className="w-full rounded-xl bg-background/40 border border-white/10 px-4 py-3 text-sm outline-none focus:border-violet transition"
                placeholder="Your name"
              />
            </Field>
            <Field label="Email">
              <input
                required
                type="email"
                maxLength={120}
                value={state.email}
                onChange={(e) => setState({ ...state, email: e.target.value })}
                className="w-full rounded-xl bg-background/40 border border-white/10 px-4 py-3 text-sm outline-none focus:border-violet transition"
                placeholder="you@example.com"
              />
            </Field>
          </div>
          <Field label="Message">
            <textarea
              required
              maxLength={1000}
              rows={5}
              value={state.message}
              onChange={(e) => setState({ ...state, message: e.target.value })}
              className="w-full rounded-xl bg-background/40 border border-white/10 px-4 py-3 text-sm outline-none focus:border-violet transition resize-none"
              placeholder="Tell me a little about what you're working on…"
            />
          </Field>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-violet px-6 py-3.5 text-sm font-medium text-white glow-violet hover:opacity-95 transition"
          >
            {sent ? "Opening your mail app…" : "Send message"}
            <Send className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-8 flex items-center justify-center gap-5 text-muted-foreground text-sm">
          <a href="mailto:pravallika@example.com" className="inline-flex items-center gap-2 hover:text-foreground transition">
            <Mail className="h-4 w-4" /> pravallika@example.com
          </a>
          <a href="https://github.com" className="inline-flex items-center gap-2 hover:text-foreground transition">
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a href="https://linkedin.com" className="inline-flex items-center gap-2 hover:text-foreground transition">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
        <span>© 2026 Pravallika. Built with TanStack Start & Tailwind.</span>
        <span className="font-mono">Designed & coded with ♥</span>
      </div>
    </footer>
  );
}
