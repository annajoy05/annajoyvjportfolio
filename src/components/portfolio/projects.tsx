import { ArrowUpRight } from "lucide-react";

import { projects, type Project, type ProjectPreview } from "@/content/portfolio";
import { cn } from "@/lib/utils";

import { PlaceholderLink } from "./placeholder-link";
import { Reveal, SectionHeading, Tilt } from "./motion";

/* Illustrative interface sketches drawn in code: no screenshots of real products. */

function TravelPreview() {
  return (
    <div className="relative size-full overflow-hidden bg-surface">
      <div className="grid-lines absolute inset-0 opacity-60 transition-transform duration-[1200ms] ease-out group-hover:scale-110 group-focus-within:scale-110" />
      <div className="absolute left-[12%] top-[18%] size-40 rounded-full bg-violet/30 blur-3xl" />
      <div className="absolute bottom-[10%] right-[30%] size-48 rounded-full bg-primary/15 blur-3xl" />
      <svg viewBox="0 0 600 400" className="absolute inset-0 size-full" aria-hidden="true">
        <path
          d="M70 310 C 140 220, 180 330, 250 240 S 340 90, 410 150 S 500 250, 540 90"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          className="[stroke-dashoffset:0.62] transition-[stroke-dashoffset] duration-[1600ms] ease-out group-hover:[stroke-dashoffset:0] group-focus-within:[stroke-dashoffset:0]"
        />
        <path
          d="M70 310 C 140 220, 180 330, 250 240 S 340 90, 410 150 S 500 250, 540 90"
          fill="none"
          stroke="var(--foreground)"
          strokeOpacity="0.18"
          strokeWidth="2"
          strokeDasharray="2 10"
          strokeLinecap="round"
        />
        {[
          [70, 310],
          [250, 240],
          [410, 150],
          [540, 90],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="14" fill="var(--primary)" fillOpacity="0.18" />
            <circle cx={cx} cy={cy} r="6" fill={i === 3 ? "var(--violet)" : "var(--primary)"} />
          </g>
        ))}
      </svg>
      <div className="glass absolute bottom-5 left-5 w-44 rounded-2xl p-4 transition-transform duration-700 ease-out group-hover:-translate-y-2">
        <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">Itinerary</p>
        {["Day 1", "Day 2", "Day 3"].map((d, i) => (
          <div key={d} className="mt-3 flex items-center gap-2.5">
            <span className={cn("size-2 rounded-full", i === 0 ? "bg-primary" : "bg-foreground/25")} />
            <span className="text-xs">{d}</span>
            <span className="ml-auto h-1.5 w-12 rounded-full bg-foreground/15" />
          </div>
        ))}
      </div>
      <div className="glass absolute right-5 top-5 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-widest text-primary">
        Route optimized
      </div>
    </div>
  );
}

function FinancePreview() {
  const bars = [38, 62, 45, 80, 55, 92, 68];
  return (
    <div className="relative flex size-full flex-col justify-between overflow-hidden bg-surface p-6 sm:p-8">
      <div className="absolute -right-10 -top-10 size-56 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">This month</p>
          <p className="mt-2 font-display text-5xl tracking-tight sm:text-6xl">₹ 12,480</p>
        </div>
        <span className="rounded-full bg-primary px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-widest text-primary-foreground">
          Sample data
        </span>
      </div>
      <div className="relative flex h-[42%] items-end gap-2.5 sm:gap-4">
        {bars.map((h, i) => (
          <div key={i} className="flex h-full flex-1 items-end">
            <div
              className={cn(
                "w-full origin-bottom scale-y-[0.45] rounded-t-md transition-transform duration-700 ease-out group-hover:scale-y-100 group-focus-within:scale-y-100",
                i === 5 ? "bg-primary" : "bg-foreground/15",
              )}
              style={{ height: `${h}%`, transitionDelay: `${i * 50}ms` }}
            />
          </div>
        ))}
      </div>
      <div className="relative grid grid-cols-3 gap-3 border-t border-border pt-4">
        {["Food", "Travel", "Bills"].map((c, i) => (
          <div key={c}>
            <p className="text-xs text-muted-foreground">{c}</p>
            <div className="mt-2 h-1 rounded-full bg-foreground/10">
              <div
                className={cn("h-full rounded-full", i === 1 ? "bg-violet" : "bg-primary")}
                style={{ width: `${[70, 45, 58][i] ?? 50}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CommunityPreview() {
  const rows = [
    { item: "Water bottle", place: "Library", status: "Found" },
    { item: "ID card", place: "Canteen", status: "Lost" },
    { item: "Calculator", place: "Lab block", status: "Returned" },
    { item: "Umbrella", place: "Main gate", status: "Found" },
  ];
  return (
    <div className="relative size-full overflow-hidden bg-surface p-6 sm:p-8">
      <div className="absolute -bottom-16 -left-10 size-60 rounded-full bg-violet/25 blur-3xl" />
      <div className="relative flex items-center gap-2">
        {["All", "Lost", "Found"].map((t, i) => (
          <span
            key={t}
            className={cn(
              "rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-widest",
              i === 0 ? "bg-foreground text-background" : "border border-border text-muted-foreground",
            )}
          >
            {t}
          </span>
        ))}
        <span className="ml-auto rounded-full bg-primary px-4 py-1.5 font-mono text-[10px] font-medium uppercase tracking-widest text-primary-foreground">
          + Report
        </span>
      </div>
      <div className="relative mt-6 space-y-2.5">
        {rows.map((r, i) => (
          <div
            key={r.item}
            className="glass flex items-center gap-4 rounded-2xl px-4 py-3 transition-transform duration-700 ease-out group-hover:translate-x-2 group-focus-within:translate-x-2"
            style={{ transitionDelay: `${i * 70}ms` }}
          >
            <span className="size-9 shrink-0 rounded-xl bg-foreground/10" />
            <div className="min-w-0">
              <p className="truncate text-sm">{r.item}</p>
              <p className="text-xs text-muted-foreground">{r.place}</p>
            </div>
            <span
              className={cn(
                "ml-auto shrink-0 font-mono text-[10px] uppercase tracking-widest",
                r.status === "Lost" ? "text-violet" : "text-primary",
              )}
            >
              {r.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const previews: Record<ProjectPreview, () => React.JSX.Element> = {
  travel: TravelPreview,
  finance: FinancePreview,
  community: CommunityPreview,
};

function ProjectRow({ project, flip }: { project: Project; flip: boolean }) {
  const Preview = previews[project.preview];
  return (
    <Reveal>
      <article className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className={cn("lg:col-span-7", flip && "lg:order-2")}>
          <Tilt max={5}>
            <div
              className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-border sm:aspect-[16/10]"
              data-cursor="View"
            >
              <div className="size-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]">
                <Preview />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-full flex-wrap gap-2 bg-linear-to-t from-background via-background/85 to-transparent p-5 pt-16 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 max-lg:hidden">
                {project.highlights.map((h) => (
                  <span key={h} className="rounded-full bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground">
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </Tilt>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Illustrative interface sketch
          </p>
        </div>

        <div className={cn("lg:col-span-5", flip && "lg:order-1")}>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Project {project.id}</p>
          <h3 className="mt-4 font-display text-5xl uppercase leading-[0.95] sm:text-6xl xl:text-7xl">
            {project.title}
          </h3>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">{project.description}</p>
          <ul className="mt-5 space-y-1.5 text-sm text-foreground/85 lg:hidden">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2.5">
                <span className="size-1 rounded-full bg-primary" />
                {h}
              </li>
            ))}
          </ul>
          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-full border border-border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest transition-colors duration-300 hover:border-primary hover:text-primary"
              >
                {t}
              </li>
            ))}
          </ul>
          <PlaceholderLink
            url={project.url}
            name={project.title}
            className="group/btn mt-9 inline-flex items-center gap-3 border-b border-foreground/40 pb-2 text-sm font-semibold uppercase tracking-widest transition-colors duration-300 hover:border-primary hover:text-primary"
          >
            View Project
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            {project.url ? null : (
              <span className="font-mono text-[10px] font-normal tracking-widest text-muted-foreground">
                (link soon)
              </span>
            )}
          </PlaceholderLink>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="work" className="relative py-28 lg:py-44">
      <div className="shell">
        <SectionHeading index="02" label="Selected projects" title="THINGS I'VE BUILT." />
        <div className="mt-20 space-y-24 lg:mt-28 lg:space-y-40">
          {projects.map((p, i) => (
            <ProjectRow key={p.id} project={p} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
