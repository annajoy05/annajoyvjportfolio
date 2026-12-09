import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { skillGroups } from "@/content/portfolio";
import { cn } from "@/lib/utils";

import { EASE, SectionHeading } from "./motion";

function Orbit({ title, skills }: { title: string; skills: string[] }) {
  const outer = skills.filter((_, i) => i % 2 === 0);
  const inner = skills.filter((_, i) => i % 2 === 1);
  const rings = [
    { items: outer, radius: 47, duration: 60, reverse: false },
    { items: inner, radius: 28, duration: 44, reverse: true },
  ];

  return (
    <div className="group relative mx-auto aspect-square w-full max-w-[38rem]">
      <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,var(--violet),transparent_70%)] opacity-25 blur-3xl" />
      {rings.map((ring, ri) => (
        <div
          key={ri}
          className="absolute rounded-full border border-dashed border-border"
          style={{ inset: `${50 - ring.radius}%` }}
        >
          <div
            className="absolute inset-0 group-hover:[animation-play-state:paused]"
            style={{
              animation: `spin ${ring.duration}s linear infinite ${ring.reverse ? "reverse" : "normal"}`,
            }}
          >
            {ring.items.map((skill, i) => {
              const angle = (i / ring.items.length) * Math.PI * 2 + ri;
              const left = (50 + Math.cos(angle) * 50).toFixed(2);
              const top = (50 + Math.sin(angle) * 50).toFixed(2);
              return (
                <div
                  key={skill}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${left}%`, top: `${top}%` }}
                >
                  <div
                    className="group-hover:[animation-play-state:paused]"
                    style={{
                      animation: `spin ${ring.duration}s linear infinite ${ring.reverse ? "normal" : "reverse"}`,
                    }}
                  >
                    <motion.span
                      className={cn(
                        "block whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-transform duration-300 hover:scale-110",
                        ri === 0 ? "bg-primary text-primary-foreground" : "glass text-foreground",
                      )}
                      initial={{ opacity: 0, scale: 0.4 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: "spring", stiffness: 220, damping: 18, delay: i * 0.07 + ri * 0.1 }}
                    >
                      {skill}
                    </motion.span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <div className="absolute left-1/2 top-1/2 flex size-[26%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary/50 bg-background text-center">
        <span className="px-2 font-display text-lg uppercase leading-tight tracking-wide text-primary xl:text-xl">
          {title}
        </span>
      </div>
    </div>
  );
}

export function Skills() {
  const [active, setActive] = useState(skillGroups[0]?.id ?? "");
  const current = skillGroups.find((g) => g.id === active) ?? skillGroups[0];

  return (
    <section id="skills" className="relative py-28 lg:py-44">
      <div className="shell">
        <SectionHeading index="03" label="Skills" title="MY CREATIVE TOOLKIT." />

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:items-center">
          <ul className="lg:col-span-6">
            {skillGroups.map((group, gi) => {
              const isActive = group.id === active;
              return (
                <li key={group.id} className="border-t border-border last:border-b">
                  <div
                    className="py-7"
                    onPointerEnter={() => setActive(group.id)}
                    onFocus={() => setActive(group.id)}
                  >
                    <button
                      type="button"
                      onClick={() => setActive(group.id)}
                      aria-pressed={isActive}
                      className="flex w-full items-baseline gap-5 text-left"
                    >
                      <span className="font-mono text-xs text-primary">0{gi + 1}</span>
                      <span
                        className={cn(
                          "font-display text-4xl uppercase leading-none transition-all duration-500 sm:text-5xl",
                          isActive ? "translate-x-2 text-foreground" : "text-foreground/35",
                        )}
                      >
                        {group.title}
                      </span>
                    </button>
                    <motion.ul
                      className="mt-5 flex flex-wrap gap-2 pl-0 sm:pl-10"
                      initial="hide"
                      whileInView="show"
                      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                      transition={{ staggerChildren: 0.05 }}
                    >
                      {group.skills.map((skill) => (
                        <motion.li
                          key={skill}
                          variants={{ hide: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                          transition={{ duration: 0.5, ease: EASE }}
                          className={cn(
                            "rounded-full border px-4 py-2 text-sm transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground",
                            isActive ? "border-foreground/40 text-foreground" : "border-border text-muted-foreground",
                          )}
                        >
                          {skill}
                        </motion.li>
                      ))}
                    </motion.ul>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:col-span-6 lg:block" aria-hidden="true">
            <AnimatePresence mode="wait">
              {current ? (
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.92, rotate: -8 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.92, rotate: 8 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <Orbit title={current.title} skills={current.skills} />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
