import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

import { about, profile } from "@/content/portfolio";

import { Reveal, SectionHeading } from "./motion";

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
              ? "text-2xl leading-[1.3] sm:text-4xl lg:text-5xl"
              : "text-lg leading-relaxed sm:text-xl"
          }
        >
          {p.split(" ").map((word, wi) => {
            const start = seen / total;
            seen += 1;
            return (
              <Word
                key={wi}
                progress={scrollYProgress}
                range={[start, Math.min(1, start + 4 / total)]}
              >
                {word}
              </Word>
            );
          })}
        </p>
      ))}
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="relative py-16 lg:py-24">
      <div className="shell">
        <SectionHeading index="01" label="About" title={about.heading} />

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          <ul
            aria-label="In a few words"
            className="flex flex-wrap content-start gap-x-4 gap-y-6 lg:col-span-4 lg:flex-col lg:items-start"
          >
            {about.labels.map((label, i) => (
              <motion.li
                key={label}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, damping: 16, delay: 0.2 + i * 0.12 }}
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

          <div className="lg:col-span-8">
            <ScrollText paragraphs={about.paragraphs} />
            <Reveal className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-border pt-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                  Based in
                </p>
                <p className="mt-2 text-lg">{profile.location}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                  Studying
                </p>
                <p className="mt-2 text-lg">Computer Science Engineering</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
