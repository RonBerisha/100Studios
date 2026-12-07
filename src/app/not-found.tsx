import { ButtonLink } from "@/components/ui/Button";
import { ChromeArcs } from "@/components/visuals/ChromeArcs";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[90svh] items-center overflow-hidden">
      <ChromeArcs className="absolute inset-0 -z-10 size-full opacity-50" />
      <div className="shell pt-[var(--header-h)]">
        <p className="eyebrow">Error 404</p>
        <h1 className="display-xl mt-6 max-w-[12ch]">
          This page <span className="text-chrome">doesn&apos;t exist.</span>
        </h1>
        <p className="lede mt-8 max-w-md">The link may be broken, or the page may have moved.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" size="lg">
            Back to home
          </ButtonLink>
          <ButtonLink href="/projects" size="lg" variant="ghost">
            View projects
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
