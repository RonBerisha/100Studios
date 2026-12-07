import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { FinalCta } from "@/components/home/FinalCta";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Live demo websites designed and built by 100studios for a detailing studio, a gym and a restaurant — open them and click around.",
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects", title: "Projects — 100studios" },
};

export default function ProjectsPage() {
  const cards = Object.fromEntries(projects.map((p, i) => [p.slug, <ProjectCard key={p.slug} project={p} priority={i < 2} />]));

  return (
    <>
      <PageHero
        label="Projects"
        title={["Work That", "Moves Forward."]}
        accentWords={["Moves", "Forward."]}
        lede="Websites designed and built by 100studios. Each one is live — open it and click around. Projects marked as demos are fully working, self-initiated sites with fictional businesses, not commissioned client work."
      />

      <section aria-label="Project list" className="py-20 md:py-28">
        <div className="shell">
          <ProjectGrid projects={projects} cards={cards} />
        </div>
      </section>

      <FinalCta
        title={["Your Project", "Could Be Next."]}
        accent={["Could", "Be", "Next."]}
        text="Tell us about your idea and we'll help you turn it into a product people want to use."
        button="Start a Project"
      />
    </>
  );
}
