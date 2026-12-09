import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/portfolio/about";
import { ScrollBackdrop, ScrollProgress, VelocityBand } from "@/components/portfolio/ambient";
import { Contact, Footer } from "@/components/portfolio/contact";
import { Cursor } from "@/components/portfolio/cursor";
import { EducationAndActivities, Experience } from "@/components/portfolio/experience";
import { Hero } from "@/components/portfolio/hero";
import { Nav } from "@/components/portfolio/nav";
import { Projects } from "@/components/portfolio/projects";
import { Skills } from "@/components/portfolio/skills";
import { SmoothScroll } from "@/components/portfolio/smooth-scroll";
import { projects, skillGroups } from "@/content/portfolio";

const title = "Anna Joy V J | Creative Designer, UI/UX Designer & Python Developer";
const description =
  "Portfolio of Anna Joy V J, a Computer Science Engineering student who designs experiences, builds digital products and experiments with AI.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// Words for the moving bands come from the content file, so they follow its edits.
const projectWords = projects.map((p) => p.title);
const skillWords = skillGroups.flatMap((g) => g.skills.slice(0, 1));

function Index() {
  return (
    <>
      {/* Intro curtain: pure CSS, so it lifts even before scripts load. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90] flex animate-curtain items-center justify-center bg-primary"
      >
        <span className="font-display text-7xl uppercase text-primary-foreground sm:text-9xl">
          AJ
        </span>
      </div>
      <SmoothScroll />
      <ScrollProgress />
      <ScrollBackdrop />
      <Cursor />
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[95] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <VelocityBand items={projectWords} />
        <Projects />
        <Skills />
        <VelocityBand items={skillWords} reverse />
        <Experience />
        <EducationAndActivities />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </>
  );
}
