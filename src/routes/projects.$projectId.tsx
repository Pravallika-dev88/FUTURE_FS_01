import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getProjectById } from "../lib/projects";

export const Route = createFileRoute("/projects/$projectId")({
  head: () => ({
    meta: [
      { title: "Project — Pravallika" },
      { name: "description", content: "Project details and case study from Pravallika's portfolio." },
      { property: "og:title", content: "Project — Pravallika" },
      { property: "og:description", content: "Project details and case study from Pravallika's portfolio." },
    ],
    links: [{ rel: "canonical", href: "/projects/$projectId" }],
  }),
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const { projectId } = Route.useParams();
  const project = getProjectById(projectId);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-5 text-center">
        <h1 className="font-display text-3xl font-bold">Project not found</h1>
        <p className="mt-2 text-muted-foreground">The project you're looking for doesn't exist.</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-coral px-5 py-2.5 text-sm font-medium text-white glow-coral hover:opacity-95 transition"
        >
          <ArrowLeft className="h-4 w-4" /> Back home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-foreground">
      <header className="fixed top-0 inset-x-0 z-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 mt-4">
          <div className="flex items-center justify-between rounded-full border border-white/10 bg-background/50 backdrop-blur-xl px-4 py-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition"
            >
              <ArrowLeft className="h-4 w-4" /> Back home
            </Link>
            <span className="text-sm font-semibold">Pravallika</span>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-xs font-mono uppercase tracking-[0.3em] text-coral">{project.tag}</div>
          <h1 className="mt-4 font-display font-bold text-4xl sm:text-6xl tracking-tight">{project.title}</h1>
          <p className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl">
            {project.fullDesc}
          </p>

          <div className="mt-8 grid sm:grid-cols-3 gap-4">
            <DataCard label="Role" value={project.role} />
            <DataCard label="Duration" value={project.duration} />
            <DataCard label="Team" value={project.team} />
          </div>

          <Section title="Key features">
            <ul className="space-y-3">
              {project.features.map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted-foreground">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-coral shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Tech stack">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </Section>

          <Section title="Outcomes">
            <ul className="space-y-3">
              {project.outcomes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted-foreground">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-coral shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Section>

          <div className="mt-12 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-coral px-5 py-2.5 text-sm font-medium text-white glow-coral hover:opacity-95 transition"
              >
                {link.label} <ExternalLink className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

function DataCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-2 font-display text-lg font-semibold leading-tight">{value}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-12">
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}
