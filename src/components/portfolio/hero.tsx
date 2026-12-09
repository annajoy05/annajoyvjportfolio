import { ClientOnly } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { Suspense, lazy, useEffect, useRef, useState } from "react";

import { profile } from "@/content/portfolio";

import { EASE, Magnetic, Marquee } from "./motion";
import { Particles } from "./particles";

const Orb = lazy(() => import("./orb"));

// Starts after the intro curtain lifts.
const INTRO = 1.05;

function Roles() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const running = playing && !reduced;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % profile.roles.length), 2200);
    return () => window.clearInterval(id);
  }, [running]);

  return (
    <div className="flex items-center gap-4">
      <p className="flex items-center gap-3 font-mono text-sm uppercase tracking-[0.2em]">
        <span className="h-px w-8 bg-primary" />
        <span className="sr-only">{profile.roles.join(", ")}</span>
        <span aria-hidden="true" className="relative inline-flex h-6 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={index}
              className="inline-block text-primary"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              {profile.roles[index]}
            </motion.span>
          </AnimatePresence>
        </span>
      </p>
      {reduced ? null : (
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause rotating roles" : "Play rotating roles"}
          className="flex size-7 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        >
          {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
        </button>
      )}
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const orbY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const orbScale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);

  return (
    <section id="top" ref={ref} className="relative flex min-h-svh flex-col overflow-hidden">
      {/* Atmosphere */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute -left-[10%] top-[10%] size-[45vw] animate-drift rounded-full bg-violet/25 blur-[140px]" />
        <div className="absolute -right-[5%] bottom-[5%] size-[38vw] animate-drift rounded-full bg-primary/12 blur-[150px] [animation-delay:-9s]" />
        <div className="grid-lines absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_65%)]" />
        <Particles className="absolute inset-0 size-full" />
        <div className="grain absolute inset-0" />
      </div>

      {/* Orb */}
      <motion.div
        aria-hidden="true"
        className="absolute right-[-28%] top-[6%] aspect-square w-[118vw] sm:right-[-14%] sm:w-[80vw] lg:right-[-6%] lg:top-1/2 lg:w-[min(62vw,900px)] lg:-translate-y-1/2"
        style={{ y: orbY, scale: orbScale }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: INTRO - 0.2 }}
      >
        <div className="absolute inset-[22%] rounded-full bg-[radial-gradient(circle_at_35%_30%,var(--primary),var(--violet)_55%,transparent_72%)] opacity-30 blur-3xl" />
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <Orb />
          </Suspense>
        </ClientOnly>
      </motion.div>

      {/* Copy */}
      <motion.div
        className="shell relative z-10 flex flex-1 flex-col justify-end pb-10 pt-32 lg:pb-14"
        style={{ y: textY }}
      >
        <div className="flex items-end gap-[0.2em] font-display text-[clamp(2.5rem,14vw,14rem)] leading-[0.86]">
          {profile.portrait ? (
            <motion.div
              className="relative mb-[0.05em] aspect-[4/5] h-[1.2em] shrink-0 overflow-hidden rounded-[0.16em] border border-border bg-surface"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: INTRO }}
            >
              <img
                src={profile.portrait}
                alt={`Portrait of ${profile.name}`}
                width={480}
                height={600}
                fetchPriority="high"
                className="size-full origin-[50%_50%] scale-[1.9] object-cover"
              />
            </motion.div>
          ) : null}
          <h1
            aria-label={profile.heroLines.join(" ")}
            className="whitespace-nowrap uppercase tracking-tight"
          >
            {profile.heroLines.map((line, li) => (
              <span
                key={line}
                aria-hidden="true"
                className="-my-[0.06em] block overflow-hidden py-[0.06em]"
              >
                {Array.from(line).map((ch, ci) => (
                  <motion.span
                    key={`${ch}-${ci}`}
                    className={
                      li === 1 && ch === "."
                        ? "inline-block text-primary"
                        : "inline-block whitespace-pre"
                    }
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 1,
                      ease: EASE,
                      delay: INTRO + li * 0.14 + ci * 0.035,
                    }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>
        </div>

        <motion.div
          className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: INTRO + 0.6 }}
        >
          <div className="max-w-xl space-y-6">
            <p className="text-balance text-xl leading-snug text-foreground/90 sm:text-2xl">
              {profile.tagline}
            </p>
            <Roles />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href="#work"
                className="group inline-flex items-center gap-3 rounded-full bg-primary py-2 pl-7 pr-2 text-sm font-semibold uppercase tracking-wider text-primary-foreground"
              >
                Explore My Work
                <span className="flex size-10 items-center justify-center rounded-full bg-primary-foreground text-primary transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-4" />
                </span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="glass inline-flex h-14 items-center rounded-full px-7 text-sm font-semibold uppercase tracking-wider transition-colors duration-300 hover:border-primary hover:text-primary"
              >
                Let's Connect
              </a>
            </Magnetic>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <a
        href="#about"
        className="absolute right-12 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground transition-colors hover:text-primary xl:flex"
      >
        <span className="[writing-mode:vertical-rl]">Scroll down</span>
        <span className="block h-16 w-px animate-scroll-line bg-primary" />
        <ArrowDown className="size-3.5" />
      </a>

      {/* Moving type */}
      <div className="relative z-10 border-y border-border bg-background/40 py-4 backdrop-blur-sm">
        <Marquee duration={36}>
          {profile.roles.concat(profile.roles).map((role, i) => (
            <span key={`${role}-${i}`} className="flex items-center gap-8 px-4">
              <span
                className={
                  i % 2
                    ? "font-serif text-2xl italic"
                    : "font-display text-2xl uppercase tracking-wide"
                }
              >
                {role}
              </span>
              <span className="size-2 rotate-45 bg-primary" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
