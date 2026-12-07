import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Approach } from "@/components/home/Approach";
import { Process } from "@/components/home/Process";
import { FinalCta } from "@/components/home/FinalCta";
import { getSocialLinks, site } from "@/content/site";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: `${site.url}/brand/100-icon-1024.png`,
    slogan: site.tagline,
    description: site.description,
    sameAs: getSocialLinks().map((s) => s.href),
    ...(site.contact.email ? { email: site.contact.email } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Marquee />
      <ServicesOverview />
      <SelectedWork />
      <Approach />
      <Process />
      <FinalCta index="05" />
    </>
  );
}
