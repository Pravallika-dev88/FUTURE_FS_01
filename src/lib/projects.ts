import { FolderKanban, Calendar, Code2, type LucideIcon } from "lucide-react";

export type Project = {
  id: string;
  title: string;
  tag: string;
  desc: string;
  fullDesc: string;
  role: string;
  duration: string;
  team: string;
  features: string[];
  stack: string[];
  links: { label: string; url: string }[];
  outcomes: string[];
  icon: LucideIcon;
};

export const PROJECTS: Project[] = [
  {
    id: "task-tracker",
    title: "Task Tracker — Future Interns",
    tag: "Full Stack · MERN",
    desc: "A submission & feedback portal built during my Full Stack internship. Role-based dashboards for mentors and interns with JWT auth.",
    fullDesc:
      "A full-stack task submission and feedback portal built during my Future Interns Full Stack Web Development internship. Mentors can create tracks, assign tasks, and review submissions; interns can submit work, view feedback, and track their progress through a clean role-based dashboard.",
    role: "Full Stack Developer Intern",
    duration: "3 weeks",
    team: "Solo project",
    features: [
      "Role-based dashboards for mentors and interns",
      "JWT authentication with protected routes",
      "Task submission with status tracking",
      "Real-time feedback and grading flow",
      "Responsive UI built with React and Tailwind CSS",
    ],
    stack: ["React", "Express", "MongoDB", "JWT", "Tailwind CSS"],
    links: [
      { label: "Live demo", url: "https://example.com" },
      { label: "Source code", url: "https://github.com" },
    ],
    outcomes: [
      "Reduced feedback loop from days to hours",
      "Improved submission tracking for 30+ intern users",
      "Strengthened full-stack debugging and auth skills",
    ],
    icon: FolderKanban,
  },
  {
    id: "smart-study-planner",
    title: "Smart Study Planner",
    tag: "AI · React",
    desc: "An AI-assisted study planner that builds personalized weekly schedules from your goals using a lightweight ML scoring model.",
    fullDesc:
      "An intelligent study planner that turns a student's goals, deadlines, and available hours into a personalized weekly schedule. It uses a lightweight ML scoring model to prioritize subjects and balance workload, helping users stay consistent without burnout.",
    role: "Frontend & ML Engineer",
    duration: "2 weeks",
    team: "Solo project",
    features: [
      "Goal-based weekly schedule generation",
      "ML scoring model for subject prioritization",
      "Interactive calendar interface",
      "Progress tracking and streak visualization",
      "FastAPI backend with React frontend",
    ],
    stack: ["React", "Python", "FastAPI", "scikit-learn", "Tailwind CSS"],
    links: [
      { label: "Live demo", url: "https://example.com" },
      { label: "Source code", url: "https://github.com" },
    ],
    outcomes: [
      "Cut weekly planning time by ~60%",
      "Improved consistency scores in user testing",
      "Learned to integrate Python ML models with React",
    ],
    icon: Calendar,
  },
  {
    id: "portfolio-v1",
    title: "Portfolio v1",
    tag: "Web · TanStack",
    desc: "This very site — a fast, accessible personal portfolio built with TanStack Start, Tailwind v4 and a custom sunset design system.",
    fullDesc:
      "A fast, accessible, and SEO-friendly personal portfolio website designed and built from scratch. It showcases my projects, skills, and achievements with a custom sunset-coral design system, smooth animations, and type-safe routing.",
    role: "Designer & Developer",
    duration: "1 week",
    team: "Solo project",
    features: [
      "Custom sunset-coral design system",
      "Type-safe routing with TanStack Router",
      "SEO-optimized meta tags and JSON-LD schema",
      "Responsive layout and smooth scroll animations",
      "Contact form with direct mailto integration",
    ],
    stack: ["TanStack Start", "Tailwind CSS v4", "TypeScript", "Vite"],
    links: [
      { label: "Live site", url: "/" },
      { label: "Source code", url: "https://github.com" },
    ],
    outcomes: [
      "Achieved near-perfect Lighthouse scores",
      "Improved personal branding and recruiter visibility",
      "Deepened knowledge of modern React meta-frameworks",
    ],
    icon: Code2,
  },
];

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}
