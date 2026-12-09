import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Rise } from "@/components/motion/Rise";
import { ButtonLink } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ProjectPreview } from "@/components/visuals/ProjectPreview";
import { FinalCta } from "@/components/home/FinalCta";
import { getAdjacentProject, getProject, projects, statusLabel } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.title} — ${project.category}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { url: `/projects/${project.slug}`, title: `${title} — 100studios`, description: project.summary },
  };
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  // URL data is read inside <Suspense> so the shared App Shell stays URL-independent.
  return (
    <Suspense fallback={<div className="min-h-[100svh]" aria-busy="true" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getAdjacentProject(project.slug);
  const isConcept = project.status === "concept";

  const meta = [
    { k: "Category", v: project.category },
    { k: "Year", v: project.year },
    { k: "Role", v: project.role.join(", ") },
    { k: "Status", v: statusLabel[project.status] },
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(ellipse_60%_70%_at_20%_30%,black,transparent)]" />
        <div className="shell pt-[calc(var(--header-h)+3.5rem)] md:pt-[calc(var(--header-h)+5rem)]">
          <Rise y={8}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm text-paper/55 transition-colors hover:text-paper"
            >
              <ArrowLeft aria-hidden strokeWidth={1.5} className="size-4 transition-transform duration-500 group-hover:-translate-x-1" />
              All projects
            </Link>
          </Rise>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Rise delay={0.05} y={10} className="mb-6 flex flex-wrap items-center gap-3">
                <span className="eyebrow text-paper/80">{project.category}</span>
                <span className="h-px w-8 bg-paper/25" aria-hidden />
                <span className="eyebrow">{statusLabel[project.status]}</span>
              </Rise>
              <SplitHeading as="h1" animateOnMount delay={0.1} className="display-xl" lines={[project.title]} />
            </div>
            <Rise delay={0.35} className="lg:col-span-4 lg:pb-4">
              <p className="lede">{project.summary}</p>
            </Rise>
          </div>

          <Rise delay={0.45}>
            <dl className="mt-14 grid grid-cols-2 border-t border-line md:mt-20 md:grid-cols-4">
              {meta.map((m) => (
                <div key={m.k} className="border-b border-line py-5 pr-4 md:border-b-0">
                  <dt className="eyebrow">{m.k}</dt>
                  <dd className="mt-2 text-sm text-paper/80">{m.v}</dd>
                </div>
              ))}
            </dl>
          </Rise>
        </div>
      </section>

      <section aria-label="Preview" className="pb-20 pt-6 md:pb-28">
        <div className="shell">
          <Rise delay={0.55} y={40}>
            <ProjectPreview project={project} priority />
          </Rise>
          {(project.links.live || project.links.github) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.live && (
                <ButtonLink href={project.links.live} external>
                  Live Demo
                </ButtonLink>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm text-paper/80 transition-colors hover:border-paper/60 hover:text-paper"
                >
                  <SocialIcon name="github" className="size-4" /> View on GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="overview-title" className="border-t border-line py-20 md:py-28">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <h2 id="overview-title" className="eyebrow">
                Overview
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <p className="text-2xl leading-[1.45] tracking-[-0.02em] text-paper/85 md:text-[2rem]">{project.overview}</p>
            </Reveal>
            <div className="mt-14">
              <h3 className="eyebrow mb-6">Goals</h3>
              <RevealGroup className="border-t border-line">
                {project.goals.map((g, i) => (
                  <RevealItem key={g} y={12} className="flex gap-6 border-b border-line py-5">
                    <span className="font-mono text-xs text-paper/55">0{i + 1}</span>
                    <span className="text-paper/80">{g}</span>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          </div>
        </div>
      </section>

      {project.gallery && project.gallery.length > 0 ? (
        <section aria-label="Inside the site" className="pb-20 md:pb-28">
          <div className="shell grid grid-cols-1 gap-6 md:grid-cols-2">
            {project.gallery.map((shot, i) => (
              <Reveal key={shot.src} delay={i * 0.12}>
                <figure>
                  <div className="overflow-hidden rounded-[0.9rem] border border-white/12 bg-graphite">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={1440}
                      height={900}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                  <figcaption className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-paper/55">{shot.alt}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      ) : (
        !project.cover && (
        <section aria-label="Interface details" className="pb-20 md:pb-28">
          <div className="shell grid grid-cols-1 gap-6 md:grid-cols-2">
            <Reveal>
              <ProjectPreview project={project} chrome={false} zoom={{ scale: 1.9, origin: "0% 0%" }} />
              <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-paper/55">Detail — navigation &amp; hierarchy</p>
            </Reveal>
            <Reveal delay={0.12}>
              <ProjectPreview project={project} chrome={false} zoom={{ scale: 1.9, origin: "100% 100%" }} />
              <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-paper/55">Detail — components &amp; content</p>
            </Reveal>
          </div>
        </section>
      )
      )}

      <section aria-labelledby="features-title" className="border-t border-line py-20 md:py-28">
        <div className="shell">
          <Reveal className="flex items-end justify-between gap-6">
            <h2 id="features-title" className="display-md">
              Key features
            </h2>
          </Reveal>
          <RevealGroup className="mt-12 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {project.features.map((f, i) => (
              <RevealItem key={f.title} className="border-b border-r border-line p-7 md:p-8">
                <span className="font-mono text-xs text-paper/55">0{i + 1}</span>
                <h3 className="mt-10 text-xl font-semibold tracking-[-0.02em]">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/55">{f.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <Reveal>
              <h3 className="eyebrow mb-5">Technologies</h3>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <li key={t} className="rounded-full border border-line-strong px-4 py-1.5 font-mono text-xs uppercase tracking-[0.12em] text-paper/70">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            {isConcept && (
              <Reveal delay={0.1}>
                <div className="flex gap-4 border-l border-line-strong pl-6">
                  <Info aria-hidden strokeWidth={1.5} className="mt-0.5 size-5 shrink-0 text-paper/50" />
                  <p className="text-sm leading-relaxed text-paper/55">
                    <span className="text-paper/80">About this project.</span> {project.title} is a demonstration website designed
                    and built by 100studios to show our approach. It&apos;s fully working, but it isn&apos;t a commissioned client
                    project: the business, people and content shown are fictional.
                  </p>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      <section aria-label="Next project" className="border-t border-line">
        <Link href={`/projects/${next.slug}`} className="group block">
          <div className="shell flex flex-col gap-6 py-20 md:flex-row md:items-end md:justify-between md:py-28">
            <div>
              <span className="eyebrow">Next project</span>
              <p className="display-lg mt-5 transition-colors duration-500 group-hover:text-chrome">{next.title}</p>
              <p className="mt-4 text-paper/50">{next.summary}</p>
            </div>
            <span className="grid size-20 shrink-0 place-items-center rounded-full border border-line-strong transition-all duration-700 ease-out-expo group-hover:scale-110 group-hover:border-paper group-hover:bg-paper group-hover:text-ink md:size-28">
              <ArrowUpRight aria-hidden strokeWidth={1.25} className="size-7 md:size-9" />
            </span>
          </div>
        </Link>
      </section>

      <FinalCta
        title={["Like What", "You See?"]}
        accent={["You", "See?"]}
        text="Let's talk about what we could build for your business."
        button="Start a Project"
      />
    </>
  );
}
