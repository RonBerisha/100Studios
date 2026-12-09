import Link from "next/link";
import { ArrowLink } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ProjectPreview } from "@/components/visuals/ProjectPreview";
import { statusLabel, type Project } from "@/content/projects";

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <article className="group flex h-full flex-col" aria-labelledby={`card-${project.slug}`}>
      <Link href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden className="block isolate overflow-hidden rounded-[0.9rem]">
        <div className="transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.025]">
          <ProjectPreview project={project} priority={priority} />
        </div>
      </Link>

      <div className="mt-7 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="eyebrow text-paper/75">{project.category}</span>
          <span className="size-1 rounded-full bg-paper/30" aria-hidden />
          <span className="eyebrow">{project.year}</span>
          <span className="ml-auto inline-flex items-center gap-2 rounded-full border border-line-strong px-2.5 py-0.5 text-[0.7rem] text-paper/55">
            <span className="size-1.5 rounded-full border border-paper/60" aria-hidden />
            {statusLabel[project.status]}
          </span>
        </div>

        <h2 id={`card-${project.slug}`} className="mt-4 text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
          <Link href={`/projects/${project.slug}`} className="transition-colors hover:text-paper/80">
            {project.title}
          </Link>
        </h2>
        <p className="mt-3 max-w-lg leading-relaxed text-paper/60">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {project.stack.map((t) => (
            <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-paper/55">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-7 gap-y-3 pt-7">
          <ArrowLink href={`/projects/${project.slug}`} aria-label={`View ${project.title} case study`}>
            View Project
          </ArrowLink>
          {project.links.live && (
            <ArrowLink href={project.links.live} external aria-label={`${project.title} live demo (opens in a new tab)`}>
              Live Demo
            </ArrowLink>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-paper/70 transition-colors hover:text-paper"
              aria-label={`${project.title} source on GitHub (opens in a new tab)`}
            >
              <SocialIcon name="github" className="size-4" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
