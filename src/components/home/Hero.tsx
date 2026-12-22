"use client";

import { Provably, type ProvablyCredential, type ProvablyProps } from "@/components/ui/provably";
import { projects } from "@/content/projects";

/**
 * Homepage hero. The switch in the headline stands in for the "o" of "online": flipping it sends a lime wave
 * across the page and "launches" the stack of demo projects, the stats card and the seal.
 */

const ICON: Record<string, ProvablyCredential["icon"]> = {
  noctura: "ticket",
  "orlo-resort": "bed",
  halden: "car",
  solenne: "building",
  stride: "bag",
};

const ACCENTS = ["#c4ff36", "#ffffff", "#e6ffa8"];

const credentials: ProvablyCredential[] = projects.map((p, i) => ({
  title: p.title,
  recipient: p.category === "E-commerce" ? "Online store" : p.category,
  accent: ACCENTS[i % ACCENTS.length],
  icon: ICON[p.slug] ?? "building",
  skills: p.stack.slice(0, 4),
  href: `/projects/${p.slug}`,
}));

const config: ProvablyProps = {
  copy: {
    eyebrow: "Digital agency · Prishtina",
    lines: ["We put", "brands"],
    lastWord: "online.",
    subtext: "We design and build websites, web apps and online stores that help businesses move forward.",
  },
  links: {
    explore: { label: "Start a Project", href: "/start-project" },
    howItWorks: { label: "Watch our work", href: "/projects" },
  },
  toggle: { label: "Put it online", hint: { pointer: "Click to launch", touch: "Tap to launch" } },
  stats: {
    value: projects.length,
    suffix: "",
    word: "Demo sites",
    states: { off: "in build", on: "live" },
    note: "Each one opens as a live demo",
  },
  certificate: {
    kicker: "Project",
    type: "Demo project",
    sampleLabel: "Demo project",
    demoNote: "Fictional brand, built by 100studios",
    recipientLabel: "Type",
    recipientNote: "demo",
    status: { on: "Live", off: "In build" },
    statusDetail: {
      on: "Online and ready to explore.",
      off: "Flip the switch to launch it.",
    },
    hover: "View project",
    open: { idle: "View the project", locked: "Launch to open" },
    tilt: { rest: 9, verified: 4, hover: 0 },
  },
  credentials,
  statusBadge: {
    off: "READY TO LAUNCH",
    on: "LIVE ON THE WEB",
    tail: "BUILT BY 100STUDIOS",
    stampTilt: -6,
    hint: "Inspect seal",
    back: {
      title: "Built to last",
      text: "Fast, accessible sites on a modern stack.",
      action: "Back",
    },
  },
};

export function Hero() {
  return <Provably {...config} />;
}
