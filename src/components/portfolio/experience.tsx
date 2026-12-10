import { motion, useScroll, useSpring } from "framer-motion";
import { Cloud, Code2, Database, Lightbulb, Trophy, type LucideIcon } from "lucide-react";
import { useRef } from "react";

import { achievements, education, experience } from "@/content/portfolio";

import { EASE, Reveal, SectionHeading } from "./motion";

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="relative py-16 lg:py-24">
      <div className="shell">
        <SectionHeading index="04" label="Experience & leadership" title="WHERE I'VE BEEN." />

        <ol ref={ref} className="relative mt-10 lg:mt-14 lg:ml-[16.666%]">
          <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-0 w-px bg-border" />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-primary"
            style={{ scaleY: line }}
          />
          {experience.map((item, i) => (
            <motion.li
              key={item.title}
              className="group relative pb-10 pl-10 last:pb-0 sm:pl-16"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -18% 0px" }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <span className="absolute left-0 top-2 flex size-[15px] items-center justify-center rounded-full border border-primary bg-background">
                <span className="size-[5px] rounded-full bg-primary transition-transform duration-300 group-hover:scale-[2]" />
              </span>
              <div className="grid gap-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)] lg:gap-12">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                    <span className="text-primary">0{i + 1}</span>
                    {item.org ? <> · {item.org}</> : null}
                  </p>
                  <h3 className="mt-3 text-3xl font-medium leading-tight tracking-tight transition-colors duration-300 group-hover:text-primary sm:text-4xl">
                    {item.title}
                  </h3>
                </div>
                <div className="lg:pt-7">
                  <p className="text-lg leading-relaxed text-muted-foreground">{item.description}</p>
                  {item.tags ? (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((t) => (
                        <li key={t} className="rounded-full border border-border px-3.5 py-1.5 text-sm">
                          {t}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const icons: LucideIcon[] = [Trophy, Lightbulb, Database, Cloud, Code2];

export function EducationAndActivities() {
  return (
    <section id="more" className="relative border-t border-border py-16 lg:py-24">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold uppercase leading-tight tracking-tight sm:text-4xl">Education</h2>
          </Reveal>
          <ul className="mt-10">
            {education.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.08} y={20}>
                <li className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-6 border-t border-border py-6">
                  <div className="min-w-0">
                    <h3 className={i === 0 ? "text-2xl font-medium tracking-tight" : "text-xl"}>{e.title}</h3>
                    <p className="mt-1.5 text-muted-foreground">{e.place}</p>
                  </div>
                  <p className={`shrink-0 font-mono text-sm ${i === 0 ? "text-primary" : "text-muted-foreground"}`}>
                    {e.when}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold uppercase leading-tight tracking-tight sm:text-4xl">
              Achievements <span className="font-serif normal-case italic text-primary">&</span> activities
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {achievements.map((a, i) => {
              const Icon = icons[i % icons.length] ?? Trophy;
              return (
                <Reveal key={a} delay={i * 0.07} y={20} className={i === 0 ? "sm:col-span-2" : ""}>
                  <li className="group flex h-full items-center gap-4 rounded-2xl border border-border p-5 transition-colors duration-300 hover:border-primary/60 hover:bg-surface">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface-2 text-primary transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
                      <Icon className="size-5" />
                    </span>
                    <span className="leading-snug">{a}</span>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
