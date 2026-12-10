import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Particles } from "./particles";

/** Thin line along the top edge that fills as the page is scrolled. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[85] h-[3px] origin-left bg-primary"
      style={{ scaleX }}
    />
  );
}

function Drifter({
  progress,
  y,
  x = ["0vw", "0vw"],
  turns = 0,
  className,
  children,
}: {
  progress: MotionValue<number>;
  y: [string, string];
  x?: [string, string];
  turns?: number;
  className?: string;
  children?: ReactNode;
}) {
  const ty = useTransform(progress, [0, 1], y);
  const tx = useTransform(progress, [0, 1], x);
  const rotate = useTransform(progress, [0, 1], [0, turns * 360]);
  return (
    <motion.div className={cn("absolute", className)} style={{ x: tx, y: ty, rotate }}>
      {children}
    </motion.div>
  );
}

/**
 * Fixed layer behind every section below the top of the page: glows, outlined shapes and dots
 * that travel and turn as the page scrolls. Stays hidden over the hero so its orb is untouched.
 */
export function ScrollBackdrop() {
  const reduced = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 55, damping: 20, restDelta: 0.0005 });
  const opacity = useTransform(scrollY, (v) => {
    if (typeof window === "undefined") return 0;
    const h = window.innerHeight;
    return Math.min(1, Math.max(0, (v - h * 0.45) / (h * 0.45)));
  });

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ opacity }}
    >
      <Drifter
        progress={progress}
        y={["10vh", "-45vh"]}
        x={["0vw", "22vw"]}
        className="-left-[12%] top-[35%] size-[42vw] rounded-full bg-violet/15 blur-[150px]"
      />
      <Drifter
        progress={progress}
        y={["-20vh", "40vh"]}
        x={["0vw", "-26vw"]}
        className="-right-[10%] top-[20%] size-[36vw] rounded-full bg-primary/10 blur-[160px]"
      />
      <Particles className="absolute inset-0 size-full opacity-60" />

      <Drifter
        progress={progress}
        y={["70vh", "-30vh"]}
        turns={1.5}
        className="left-[3%] top-0 size-36 rounded-full border border-dashed border-violet/40 lg:size-56"
      />
      <Drifter
        progress={progress}
        y={["35vh", "-20vh"]}
        turns={3}
        className="right-[12%] top-[40%] size-8 border border-primary/50"
      />
      <Drifter
        progress={progress}
        y={["95vh", "5vh"]}
        turns={-2}
        className="left-[14%] top-0 hidden size-10 md:block"
      >
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-foreground/40" />
        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-foreground/40" />
      </Drifter>
      <Drifter
        progress={progress}
        y={["15vh", "70vh"]}
        x={["0vw", "6vw"]}
        className="left-[42%] top-0 hidden size-28 bg-[radial-gradient(circle,var(--foreground)_1px,transparent_1.5px)] bg-[size:14px_14px] opacity-25 lg:block"
      />
      <Drifter
        progress={progress}
        y={["110vh", "20vh"]}
        turns={2}
        className="right-[30%] top-0 hidden size-3 rotate-45 bg-violet/70 md:block"
      />
    </motion.div>
  );
}
