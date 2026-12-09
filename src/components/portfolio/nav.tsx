import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { profile } from "@/content/portfolio";
import { cn } from "@/lib/utils";

import { EASE } from "./motion";

const links = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

// Sections without their own nav entry light up the nearest one.
const sectionToLink: Record<string, string> = { playground: "work", more: "experience" };

export function Nav() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          setActive(sectionToLink[id] ?? (id === "top" ? "" : id));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="shell flex items-center justify-between py-4">
        <a
          href="#top"
          aria-label={`${profile.shortName}, back to top`}
          className="flex items-center gap-2.5"
        >
          <span className="flex size-9 items-center justify-center rounded-full bg-primary font-display text-base text-primary-foreground">
            AJ
          </span>
          <span className="hidden font-mono text-xs uppercase tracking-[0.25em] sm:block">
            {profile.shortName}
          </span>
        </a>

        <nav aria-label="Main" className="glass hidden rounded-full p-1.5 md:block">
          <ul className="flex items-center">
            {links.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative block rounded-full px-4 py-2 text-sm transition-colors duration-300",
                      isActive
                        ? "text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-0 rounded-full bg-primary"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                    <span className="relative">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <p className="glass hidden items-center gap-2.5 rounded-full px-4 py-2.5 font-mono text-[11px] uppercase tracking-widest lg:flex">
            <span className="size-2 animate-pulse-dot rounded-full bg-primary" />
            {profile.status}
          </p>
          <button
            type="button"
            className="glass flex size-11 items-center justify-center rounded-full md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            aria-label="Mobile"
            className="fixed inset-0 -z-10 flex flex-col justify-end bg-background px-5 pb-12 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <ul className="space-y-1">
              {links.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: EASE }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 font-display text-6xl uppercase leading-none"
                  >
                    <span className="font-mono text-xs text-primary">0{i + 1}</span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <p className="mt-10 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              <span className="size-2 rounded-full bg-primary" />
              {profile.status}
            </p>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
