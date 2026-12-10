import {
  ArrowRight,
  Braces,
  Calculator,
  Clapperboard,
  ExternalLink,
  Fingerprint,
  Github,
  GraduationCap,
  LayoutTemplate,
  Lock,
  Stethoscope,
  Trophy,
  Wrench,
} from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { Tag } from "./Tag";

const projects = [
  {
    title: "On-Demand Home Services Mobile App",
    logo: Wrench,
    summary: "Backend for a mobile app that matches customers with nearby providers for home jobs and errands.",
    highlights: [
      "5 Java 21/Quarkus microservices on Cloud Run and Pub/Sub",
      "Geo-matching with PostgreSQL/PostGIS",
      "Peiix payments, encrypted provider payouts and Firebase/OIDC auth",
    ],
    tags: ["Java 21", "Quarkus", "Microservices", "GCP", "PostGIS", "Payments"],
    privateNote: "Professional work · private repository",
  },
  {
    title: "Multi-Tenant Workforce Identity Platform",
    logo: Fingerprint,
    summary: "Python/FastAPI backend for a regulated workforce identity and employment-records platform on AWS.",
    highlights: [
      "Tenant isolation and scoped RBAC enforced in PostgreSQL 16 with Row Level Security",
      "Append-only audit trails and idempotent commands",
      "OpenAPI 3.1 contracts on ECS, RDS and Cognito",
    ],
    tags: ["Python", "FastAPI", "PostgreSQL 16", "RLS", "AWS", "Multi-Tenant RBAC"],
    privateNote: "Professional work · private repository",
  },
  {
    title: "WorldCupPredicter",
    logo: Trophy,
    summary: "Match probability app for the 2026 World Cup.",
    highlights: [
      "Poisson goal models with the Dixon-Coles adjustment",
      "ELO ratings plus time and tournament weighting",
      "Win/draw odds, expected goals and scoreline heatmaps",
    ],
    tags: ["Python", "Dash", "Plotly", "pandas", "SciPy", "Vercel"],
    githubUrl: "https://github.com/DvLeu/WorldCupPredicter",
    liveUrl: "https://world-cup-predicter.vercel.app/",
  },
  {
    title: "Alvasu Cost Center",
    logo: Calculator,
    summary: "Offline-first desktop app that tracks costs for a beverage business.",
    highlights: [
      "Ingredient prices, daily production and per-flavor costs",
      "All cost logic in a single Flask API",
      "Browser and Electron builds share the same results",
    ],
    tags: ["React", "Flask", "SQLite", "Electron", "Vite"],
    githubUrl: "https://github.com/DvLeu/AlvasuReportCenter",
  },
  {
    title: "HealthMed",
    logo: Stethoscope,
    summary: "Session-based medical diagnosis REST API.",
    highlights: [
      "Adaptive yes/no questions narrow down candidates",
      "Ranks conditions by a two-way symptom similarity score",
      "Returns the three most likely conditions",
    ],
    tags: ["Python", "FastAPI", "Pydantic", "KNN", "REST API"],
    githubUrl: "https://github.com/DvLeu/HealthMed",
  },
  {
    title: "Cineteca Digital",
    logo: Clapperboard,
    summary: "Digital cinematheque for movies, users, ratings and comments.",
    highlights: [
      "Flask REST API with an Angular frontend",
      "MongoDB aggregation statistics and recommendations",
      "Dockerized Cassandra data model",
    ],
    tags: ["Python", "Flask", "MongoDB", "Angular", "Cassandra", "Docker"],
    githubUrl: "https://github.com/DvLeu/CinetecaDigital",
  },
  {
    title: "Lnap — Educational Programming Tools",
    logo: GraduationCap,
    summary: "Two teaching tools delivered under an institutional research contract.",
    highlights: [
      "Interactive programming visualization platform",
      "Pseudocode-to-Python translator",
      "Used in live lectures and validated by 80+ students",
    ],
    tags: ["Python", "Education", "Research"],
    privateNote: "Institutional research work · private repository",
  },
  {
    title: "RustParser",
    logo: Braces,
    summary: "Compiler front-end for a subset of Rust.",
    highlights: [
      "Lexer and parser defined with a JavaCC grammar",
      "Validates declarations, control flow and comments",
      "Parses arithmetic and logical expressions",
    ],
    tags: ["Java", "JavaCC", "Compiler Design", "Rust"],
    githubUrl: "https://github.com/DvLeu/RustCodeAnalyzer",
  },
  {
    title: "Web Portfolio",
    logo: LayoutTemplate,
    summary: "This site: my personal portfolio, deployed on Vercel.",
    highlights: [
      "Dark and light themes",
      "Scroll reveal animations",
      "Responsive layout",
    ],
    tags: ["React", "JavaScript", "Tailwind CSS", "Vite", "Vercel"],
    githubUrl: "https://github.com/DvLeu/Portafolio",
  },
];

export const ProjectSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <SectionHeader
          title="Featured"
          highlight="Projects"
          subtitle="Selected work, from cloud microservices and production APIs to a compiler front-end."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {projects.map((project) => (
            <article
              key={project.title}
              className="bg-card rounded-lg overflow-hidden shadow-xs card-hover flex flex-col"
            >
              <div className="h-48 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 via-primary/5 to-transparent"
                >
                  <project.logo size={56} strokeWidth={1.5} className="text-primary" />
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-foreground/90 font-medium mb-4">
                  {project.summary}
                </p>
                <ul className="space-y-2 mb-6">
                  {project.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-sm text-muted-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-4 mt-auto">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={30} />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={28} />
                    </a>
                  )}
                  {project.privateNote && (
                    <span className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground">
                      <Lock size={14} />
                      {project.privateNote}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/DvLeu"
            target="_blank"
            rel="noopener noreferrer"
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
          >
            Check My GitHub <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
