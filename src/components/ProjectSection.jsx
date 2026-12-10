import { ArrowRight, Code2, ExternalLink, Github, Lock } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { Tag } from "./Tag";

const projects = [
  {
    title: "On-Demand Home Services Mobile App",
    description:
      "Built and hardened the 5-microservice Java 21/Quarkus backend of an on-demand mobile app that matches customers with nearby providers for home jobs and errands, running on Google Cloud (Cloud Run, Pub/Sub, PostgreSQL/PostGIS) with Peiix payments, provider payouts with encrypted bank data, and Firebase/OIDC auth.",
    tags: ["Java 21", "Quarkus", "Microservices", "GCP", "PostGIS", "Payments"],
    privateNote: "Professional work · private repository",
  },
  {
    title: "Multi-Tenant Workforce Identity Platform",
    description:
      "Built the Python 3.12/FastAPI backend for a regulated workforce identity and employment-records platform on AWS (ECS, RDS, Cognito), enforcing multi-tenant isolation and scoped RBAC in PostgreSQL 16 itself via Row Level Security and SECURITY DEFINER functions, with append-only audit trails, idempotent commands and OpenAPI 3.1 contracts.",
    tags: ["Python", "FastAPI", "PostgreSQL 16", "RLS", "AWS", "Multi-Tenant RBAC"],
    privateNote: "Professional work · private repository",
  },
  {
    title: "WorldCupPredicter",
    description:
      "Football match probability app focused on the 2026 World Cup. Combines Poisson goal models with the Dixon-Coles adjustment, time and tournament weighting, and ELO ratings to show win/draw odds, expected goals, and scoreline heatmaps.",
    tags: ["Python", "Dash", "Plotly", "pandas", "SciPy", "Vercel"],
    githubUrl: "https://github.com/DvLeu/WorldCupPredicter",
    liveUrl: "https://world-cup-predicter.vercel.app/",
  },
  {
    title: "Alvasu Cost Center",
    description:
      "Offline-first desktop app for a beverage business: tracks ingredient prices, daily production, and per-flavor costs. A Flask API keeps all cost logic in one place, so the browser and Electron builds share the same results.",
    tags: ["React", "Flask", "SQLite", "Electron", "Vite"],
    githubUrl: "https://github.com/DvLeu/AlvasuReportCenter",
  },
  {
    title: "HealthMed",
    description:
      "Session-based medical diagnosis REST API. Collects patient data and initial symptoms, asks adaptive yes/no questions to narrow down candidates, and returns the three most likely conditions ranked by a two-way symptom similarity score.",
    image: "/projects/HealthMed.png",
    tags: ["Python", "FastAPI", "Pydantic", "KNN", "REST API"],
    githubUrl: "https://github.com/DvLeu/HealthMed",
  },
  {
    title: "Cineteca Digital",
    description:
      "Digital cinematheque with a Flask REST API for movies, users, ratings, and comments, MongoDB aggregation-based statistics and recommendations, an Angular frontend, and a Dockerized Cassandra data model.",
    image: "/projects/Cineteca.png",
    tags: ["Python", "Flask", "MongoDB", "Angular", "Cassandra", "Docker"],
    githubUrl: "https://github.com/DvLeu/CinetecaDigital",
  },
  {
    title: "Lnap — Educational Programming Tools",
    description:
      "Two tools delivered under an institutional research contract: an interactive programming visualization platform and a pseudocode-to-Python translator, adopted in live lectures and validated by 80+ first-semester students.",
    tags: ["Python", "Education", "Research"],
    privateNote: "Institutional research work · private repository",
  },
  {
    title: "RustParser",
    description:
      "Compiler front-end for a subset of Rust. A JavaCC grammar defines the lexer and parser that validate variable and function declarations, control flow, comments, and arithmetic and logical expressions.",
    image: "/projects/RustCompiler.png",
    tags: ["Java", "JavaCC", "Compiler Design", "Rust"],
    githubUrl: "https://github.com/DvLeu/RustCodeAnalyzer",
  },
  {
    title: "Web Portfolio",
    description:
      "This site: a personal portfolio with dark/light themes, scroll reveal animations, and a responsive layout, deployed on Vercel.",
    image: "/projects/Portafolio.png",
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
              className="bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 via-primary/5 to-transparent"
                  >
                    {project.privateNote ? (
                      <Lock size={48} className="text-primary/70" />
                    ) : (
                      <Code2 size={48} className="text-primary/70" />
                    )}
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex items-center gap-4">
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
