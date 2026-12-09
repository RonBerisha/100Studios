import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ChromeArcs } from "@/components/visuals/ChromeArcs";

export function FinalCta({
  title = ["Have an Idea?", "Let's Build It."],
  accent = ["Let's", "Build", "It."],
  text = "Your next digital project starts with a conversation.",
  button = "Let's Talk",
  index,
}: {
  title?: string[];
  accent?: string[];
  text?: string;
  button?: string;
  index?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden border-t border-line">
      <ChromeArcs className="absolute inset-0 -z-10 size-full opacity-70" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_70%_at_30%_50%,rgba(0,0,0,0.9),transparent_75%)]" />

      <div className="shell py-32 md:py-48">
        <Reveal y={12} className="mb-8 flex items-center gap-3">
          {index && <span className="eyebrow text-paper/80">{index}</span>}
          <span className="h-px w-8 bg-paper/25" aria-hidden />
          <span className="eyebrow">Start a project</span>
        </Reveal>
        <SplitHeading id="cta-title" className="display-xl max-w-[14ch]" lines={title} accentWords={accent} />
        <Reveal delay={0.25} className="mt-10 flex flex-col gap-10 md:mt-14 md:flex-row md:items-center md:justify-between">
          <p className="lede max-w-md">{text}</p>
          <ButtonLink href="/start-project" size="lg">
            {button}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
