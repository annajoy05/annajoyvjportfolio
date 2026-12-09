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

      <div className="shell relative z-10 grid flex-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        {/* Cut-out photo, left */}
        <div className="relative min-h-[46svh] pt-20 lg:min-h-0">
          <motion.div
            aria-hidden="true"
            className="absolute left-1/2 top-[52%] aspect-square w-[min(120%,640px)] -translate-x-1/2 -translate-y-1/2"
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

          {profile.cutout ? (
            <motion.img
              src={profile.cutout}
              alt={`Portrait of ${profile.name}`}
              width={535}
              height={817}
              fetchPriority="high"
              draggable={false}
              className="absolute bottom-0 left-1/2 h-[88%] w-auto max-w-none -translate-x-1/2 select-none grayscale contrast-110 drop-shadow-[0_0_60px_color-mix(in_oklab,var(--violet)_45%,transparent)] lg:h-[84%]"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: EASE, delay: INTRO + 0.35 }}
            />
          ) : null}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-background to-transparent lg:hidden" />
        </div>

        {/* Name and description, right */}
        <motion.div
          className="@container flex flex-col justify-center pb-10 pt-4 lg:pb-14 lg:pt-28"
          style={{ y: textY }}
        >
          <h1
            aria-label={profile.heroLines.join(" ")}
            className="whitespace-nowrap font-display text-[20.4cqw] uppercase leading-[0.86] tracking-tight"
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
                    className="inline-block whitespace-pre"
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

          <motion.div
            className="mt-7 space-y-6 lg:mt-9"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: INTRO + 0.6 }}
          >
            <div className="max-w-xl space-y-4">
              <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                {profile.intro}
              </p>
              <p className="text-balance font-serif text-xl italic leading-snug text-foreground/90 sm:text-2xl">
                {profile.tagline}
              </p>
            </div>
            <Roles />

            <div className="flex flex-wrap items-center gap-4 pt-2">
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
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        className="absolute right-3 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground transition-colors hover:text-primary xl:flex"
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
