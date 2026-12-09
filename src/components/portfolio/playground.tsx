import { motion, useMotionValue } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef, type PointerEvent, type ReactNode } from "react";

import { concepts, designPlatforms, type ConceptKind } from "@/content/portfolio";

import { PlaceholderLink } from "./placeholder-link";
import { Reveal, SectionHeading } from "./motion";

function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative aspect-[9/18.5] rounded-[2rem] border border-foreground/20 bg-background p-2 shadow-2xl ${className}`}>
      <span className="absolute left-1/2 top-3.5 z-10 h-1.5 w-12 -translate-x-1/2 rounded-full bg-foreground/20" />
      <div className="size-full overflow-hidden rounded-[1.5rem] bg-surface-2">{children}</div>
    </div>
  );
}

function Browser({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-foreground/20 bg-background shadow-2xl ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-border px-3 py-2.5">
        <span className="size-2 rounded-full bg-foreground/25" />
        <span className="size-2 rounded-full bg-foreground/25" />
        <span className="size-2 rounded-full bg-primary" />
        <span className="ml-3 h-4 flex-1 rounded-full bg-foreground/8" />
      </div>
      <div className="aspect-[16/10] bg-surface-2">{children}</div>
    </div>
  );
}

const bar = "rounded-full bg-foreground/15";

function Art({ kind }: { kind: ConceptKind }) {
  switch (kind) {
    case "mobile":
      return (
        <div className="flex items-end gap-4">
          <Phone className="w-36 translate-y-4">
            <div className="flex size-full flex-col gap-2.5 p-3 pt-8">
              <div className={`h-2 w-14 ${bar}`} />
              <div className="aspect-square rounded-2xl bg-primary" />
              <div className={`h-2 w-full ${bar}`} />
              <div className={`h-2 w-2/3 ${bar}`} />
              <div className="mt-auto h-8 rounded-full bg-foreground" />
            </div>
          </Phone>
          <Phone className="w-36 -translate-y-4">
            <div className="flex size-full flex-col gap-2 p-3 pt-8">
              <div className="h-16 rounded-2xl bg-violet" />
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-2 rounded-xl bg-foreground/8 p-2">
                  <span className="size-5 rounded-full bg-primary/80" />
                  <span className={`h-1.5 flex-1 ${bar}`} />
                </div>
              ))}
            </div>
          </Phone>
        </div>
      );
    case "dashboard":
      return (
        <Browser className="w-[min(100%,30rem)]">
          <div className="grid size-full grid-cols-[3.5rem_1fr]">
            <div className="flex flex-col items-center gap-3 border-r border-border py-4">
              <span className="size-6 rounded-lg bg-primary" />
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-6 rounded-lg bg-foreground/10" />
              ))}
            </div>
            <div className="flex flex-col gap-3 p-4">
              <div className="grid grid-cols-3 gap-3">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="rounded-lg bg-foreground/8 p-2.5">
                    <div className={`h-1.5 w-8 ${bar}`} />
                    <div className={`mt-2 h-3 w-12 rounded-full ${i === 0 ? "bg-primary" : "bg-foreground/30"}`} />
                  </div>
                ))}
              </div>
              <svg viewBox="0 0 300 90" className="w-full flex-1 rounded-lg bg-foreground/5" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 70 C 40 60, 60 20, 100 35 S 170 80, 210 40 S 270 10, 300 25" fill="none" stroke="var(--primary)" strokeWidth="2.5" />
                <path d="M0 80 C 50 75, 80 50, 120 60 S 200 85, 240 62 S 280 50, 300 55" fill="none" stroke="var(--violet)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </Browser>
      );
    case "landing":
      return (
        <Browser className="w-[min(100%,30rem)]">
          <div className="relative flex size-full flex-col justify-center overflow-hidden p-6">
            <div className="absolute -right-8 -top-8 size-40 rounded-full bg-[radial-gradient(circle,var(--violet),transparent_70%)]" />
            <p className="relative font-display text-5xl uppercase leading-[0.9]">
              Big idea
              <br />
              <span className="font-serif normal-case italic text-primary">goes here</span>
            </p>
            <div className="relative mt-5 flex gap-2">
              <span className="h-7 w-24 rounded-full bg-primary" />
              <span className="h-7 w-20 rounded-full border border-foreground/30" />
            </div>
          </div>
        </Browser>
      );
    case "experimental":
      return (
        <div className="relative flex size-64 items-center justify-center">
          {[100, 76, 52, 28].map((s, i) => (
            <span
              key={s}
              className={`absolute rounded-full border ${i % 2 ? "border-violet" : "border-primary/70"} ${i === 3 ? "bg-primary" : ""}`}
              style={{
                width: `${s}%`,
                height: `${s}%`,
                animation: `float ${5 + i}s ease-in-out ${i * -1.2}s infinite`,
                borderStyle: i === 1 ? "dashed" : "solid",
              }}
            />
          ))}
        </div>
      );
    case "type":
      return (
        <div className="w-64">
          <p className="flex items-baseline gap-3 leading-none">
            <span className="font-display text-[7rem]">Aa</span>
            <span className="font-serif text-[6rem] italic text-primary">Aa</span>
          </p>
          <div className="mt-5 flex h-12 overflow-hidden rounded-xl">
            <span className="flex-[3] bg-background" />
            <span className="flex-[2] bg-surface-2" />
            <span className="flex-[2] bg-primary" />
            <span className="flex-1 bg-violet" />
            <span className="flex-1 bg-foreground" />
          </div>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            Anton · Instrument Serif · Geist
          </p>
        </div>
      );
    case "prototype":
      return (
        <div className="relative flex items-center gap-10">
          <Phone className="w-32">
            <div className="flex size-full flex-col justify-end gap-2 p-3">
              <div className="h-20 rounded-xl bg-foreground/10" />
              <div className="relative h-7 rounded-full bg-primary">
                <span className="absolute -right-1 -top-1 size-3 animate-pulse-dot rounded-full bg-foreground" />
              </div>
            </div>
          </Phone>
          <svg viewBox="0 0 60 40" className="absolute left-1/2 top-1/2 w-16 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
            <path d="M2 30 C 20 0, 40 0, 56 18" fill="none" stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="3 4" />
            <path d="M50 10 L57 19 L46 21" fill="none" stroke="var(--primary)" strokeWidth="1.5" />
          </svg>
          <Phone className="w-32">
            <div className="flex size-full flex-col gap-2 p-3 pt-8">
              <div className="h-24 rounded-xl bg-violet" />
              <div className={`h-2 w-full ${bar}`} />
              <div className={`h-2 w-1/2 ${bar}`} />
            </div>
          </Phone>
        </div>
      );
  }
}

function Gallery() {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, left: 0 });
  const progress = useMotionValue(0);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    drag.current = { active: true, startX: e.clientX, left: e.currentTarget.scrollLeft };
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    e.currentTarget.scrollLeft = drag.current.left - (e.clientX - drag.current.startX);
  };
  const stop = () => {
    drag.current.active = false;
  };
  const step = (dir: 1 | -1) => {
    track.current?.scrollBy({ left: dir * 520, behavior: "smooth" });
  };

  return (
    <div className="mt-16 lg:mt-24">
      <div
        ref={track}
        role="region"
        aria-label="Concept design gallery, scroll or drag sideways"
        tabIndex={0}
        data-cursor="Drag"
        className="no-scrollbar flex select-none gap-5 overflow-x-auto px-5 pb-2 sm:px-8 lg:px-12"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={stop}
        onPointerLeave={stop}
        onScroll={(e) => {
          const el = e.currentTarget;
          progress.set(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
        }}
      >
        {concepts.map((c, i) => (
          <figure key={c.kind} className="w-[82vw] shrink-0 sm:w-[34rem]">
            <div className="relative flex h-[26rem] items-center justify-center overflow-hidden rounded-[1.75rem] border border-border bg-surface p-6">
              <div className="grid-lines absolute inset-0 opacity-30" />
              <div className="relative flex max-w-full items-center justify-center">
                <Art kind={c.kind} />
              </div>
              <span className="absolute right-4 top-4 rounded-full border border-dashed border-primary/60 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-primary">
                Concept placeholder
              </span>
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between gap-4">
              <span className="text-lg">
                <span className="mr-3 font-mono text-xs text-primary">0{i + 1}</span>
                {c.title}
              </span>
              <span className="text-sm text-muted-foreground">{c.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="shell mt-8 flex items-center gap-6">
        <div className="h-px flex-1 bg-border">
          <motion.div className="h-px origin-left bg-primary" style={{ scaleX: progress }} />
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous designs"
            onClick={() => step(-1)}
            className="flex size-11 items-center justify-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary"
          >
            <ArrowLeft className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Next designs"
            onClick={() => step(1)}
            className="flex size-11 items-center justify-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function Playground() {
  return (
    <section id="playground" className="relative overflow-hidden border-y border-border bg-surface/40 py-28 lg:py-44">
      <div aria-hidden="true" className="absolute left-1/2 top-0 size-[50vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/15 blur-[160px]" />
      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading className="lg:col-span-8" index="03" label="Creative playground · UI/UX" title="DESIGN IS HOW I THINK." />
          <Reveal className="lg:col-span-4">
            <p className="text-lg leading-relaxed text-muted-foreground">
              A space for mobile apps, dashboards, landing pages and experimental interfaces. The
              frames below are <span className="text-foreground">concept placeholders</span>, waiting
              for real work to move in.
            </p>
          </Reveal>
        </div>
      </div>

      <Gallery />

      <div className="shell relative mt-24 lg:mt-36">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            More design work, coming soon on
          </p>
        </Reveal>
        <ul className="mt-6 border-t border-border">
          {designPlatforms.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} y={20}>
              <li className="border-b border-border">
                <PlaceholderLink
                  url={p.url}
                  name={p.name}
                  className="group relative flex w-full items-center justify-between gap-6 overflow-hidden py-6 text-left sm:py-8"
                >
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100" />
                  <span className="relative font-display text-5xl uppercase leading-none transition-all duration-500 group-hover:translate-x-5 group-hover:text-primary-foreground sm:text-7xl lg:text-8xl">
                    {p.name}
                  </span>
                  <span className="relative flex items-center gap-4 pr-2 transition-colors duration-500 group-hover:text-primary-foreground sm:pr-5">
                    <span className="hidden text-right sm:block">
                      <span className="block text-sm">{p.note}</span>
                      <span className="block font-mono text-[10px] uppercase tracking-widest opacity-70">
                        {p.url ? "Open" : "Coming soon"}
                      </span>
                    </span>
                    <ArrowUpRight className="size-7 transition-transform duration-500 group-hover:rotate-45" />
                  </span>
                </PlaceholderLink>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
