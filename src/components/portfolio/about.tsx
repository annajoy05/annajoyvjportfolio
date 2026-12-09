import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

import { about, profile } from "@/content/portfolio";

import { Reveal, SectionHeading, Tilt } from "./motion";

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

function ScrollText({ paragraphs }: { paragraphs: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const total = paragraphs.reduce((n, p) => n + p.split(" ").length, 0);
  let seen = 0;

  return (
    <div ref={ref} className="space-y-7">
      {paragraphs.map((p, pi) => (
        <p
          key={pi}
          className={
            pi === 0
              ? "text-2xl leading-[1.35] sm:text-3xl lg:text-[2.1rem]"
              : "text-lg leading-relaxed sm:text-xl"
          }
        >
          {p.split(" ").map((word, wi) => {
            const start = seen / total;
            seen += 1;
            return (
              <Word key={wi} progress={scrollYProgress} range={[start, Math.min(1, start + 4 / total)]}>
                {word}
              </Word>
            );
          })}
        </p>
      ))}
    </div>
  );
}

const labelSpots = [
  "left-[-3%] top-[8%] lg:left-[-6%]",
  "right-[-3%] top-[26%] lg:right-[-8%]",
  "left-[-3%] bottom-[24%] lg:left-[-10%]",
  "right-[-3%] bottom-[7%] lg:right-[-4%]",
];

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const frameY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="about" ref={ref} className="relative py-28 lg:py-44">
      <div className="shell">
        <SectionHeading index="01" label="About" title={about.heading} />

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          <motion.div className="relative mx-auto w-full max-w-sm self-start lg:col-span-5 lg:mx-0 lg:max-w-md" style={{ y: frameY }}>
            <Tilt className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-surface">
                {profile.portrait ? (
                  <img
                    src={profile.portrait}
                    alt={`Portrait of ${profile.name}`}
                    loading="lazy"
                    width={800}
                    height={1000}
                    className="size-full object-cover"
                  />
                ) : (
                  <div className="relative flex size-full flex-col items-center justify-center">
                    <div className="grid-lines absolute inset-0 opacity-50" />
                    <div className="absolute -bottom-1/4 left-1/2 size-[90%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--violet),transparent_65%)] opacity-40 blur-2xl" />
                    <span className="text-outline relative font-display text-[11rem] leading-none">AJ</span>
                    <span className="relative mt-4 rounded-full border border-dashed border-border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                      Portrait placeholder
                    </span>
                  </div>
                )}
                <span className="absolute left-4 top-4 size-4 border-l border-t border-primary" />
                <span className="absolute right-4 top-4 size-4 border-r border-t border-primary" />
                <span className="absolute bottom-4 left-4 size-4 border-b border-l border-primary" />
                <span className="absolute bottom-4 right-4 size-4 border-b border-r border-primary" />
              </div>
            </Tilt>

            <ul aria-label="In a few words">
              {about.labels.map((label, i) => (
                <motion.li
                  key={label}
                  className={`absolute ${labelSpots[i % labelSpots.length] ?? ""}`}
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, damping: 16, delay: 0.3 + i * 0.12 }}
                >
                  <span
                    className={`glass block animate-float rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-widest ${
                      i % 2 ? "text-foreground" : "text-primary"
                    }`}
                    style={{ animationDelay: `${i * -1.7}s` }}
                  >
                    {label}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
            <ScrollText paragraphs={about.paragraphs} />
            <Reveal className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-border pt-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">Based in</p>
                <p className="mt-2 text-lg">{profile.location}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">Studying</p>
                <p className="mt-2 text-lg">Computer Science Engineering</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
