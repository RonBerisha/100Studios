import { ProjectFeature } from "@/components/projects/ProjectFeature";
import { Reveal } from "@/components/motion/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { ButtonLink } from "@/components/ui/Button";
import { featuredProjectSlugs, projects } from "@/content/projects";

export function SelectedWork() {
  const featured = featuredProjectSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p));

  return (
    <section aria-labelledby="work-title" className="relative overflow-hidden border-t border-line py-28 md:py-40">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(180deg,black,transparent_30%)]" />
      <div className="shell relative">
        <SectionIntro
          id="work-title"
          index="02"
          label="Portfolio"
          title={["Selected Work."]}
          accentWords={["Work."]}
          lede={
            <>
              Live demo websites designed and built in-house to show how we approach brand, interface and engineering. Open any of
              them and click around. <span className="text-paper/55">Client case studies will be added as they are published.</span>
            </>
          }
        />

        <div className="mt-20 space-y-28 md:mt-28 md:space-y-40">
          {featured.map((project, i) => (
            <ProjectFeature key={project.slug} project={project} index={i} total={featured.length} />
          ))}
        </div>

        <Reveal className="mt-24 flex justify-center md:mt-32">
          <ButtonLink href="/projects" size="lg" variant="ghost">
            View all projects
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
