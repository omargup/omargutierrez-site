import { projects, type Project } from "@/data/projects";
import FadeUp from "@/components/FadeUp";

export default function Projects() {
  const research = projects.filter((p) => p.category === "research");
  const creative = projects.filter((p) => p.category === "creative");

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-6">
        <FadeUp>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Projects
          </h2>
        </FadeUp>

        {/* Research */}
        <div className="mt-12">
          <FadeUp delay={100}>
            <h3 className="text-lg font-bold text-foreground">Research</h3>
          </FadeUp>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {research.map((project, i) => (
              <FadeUp key={project.title} delay={200 + i * 100}>
                <ProjectCard project={project} />
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Creative & AI */}
        <div className="mt-16">
          <FadeUp delay={100}>
            <h3 className="text-lg font-bold text-foreground">Creative & AI</h3>
          </FadeUp>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {creative.map((project, i) => (
              <FadeUp key={project.title} delay={200 + i * 100}>
                <ProjectCard project={project} />
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const cardClassName =
  "block h-full rounded-lg border border-border bg-surface p-6 transition hover:border-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400";

function CardContent({ project }: { project: Project }) {
  return (
    <>
      <h4 className="font-bold text-foreground">{project.title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
        {project.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-white px-3 py-1 text-xs text-text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </>
  );
}

function ProjectCard({ project }: { project: Project }) {
  if (project.link) {
    return (
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClassName}
      >
        <CardContent project={project} />
      </a>
    );
  }

  return (
    <div className={cardClassName}>
      <CardContent project={project} />
    </div>
  );
}
