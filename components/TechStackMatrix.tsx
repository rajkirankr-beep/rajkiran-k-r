"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { techStack } from "@/lib/data";

export default function TechStackMatrix() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  if (techStack.length === 0) return null;
  const active = techStack[activeIndex];

  return (
    <section className="border-b border-line px-6 py-12 md:px-12 md:py-16 lg:px-16">
      <div className="mb-6 flex items-baseline justify-between">
        <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
          [ 03 ] — Core Stack
        </h2>
        <span className="hidden font-mono text-xs text-muted sm:block">{techStack.length} modules</span>
      </div>

      {/* The stack, set as one running line of type */}
      <ul className="flex flex-wrap gap-x-6 gap-y-1 md:gap-x-8">
        {techStack.map((tool, i) => {
          const isActive = i === activeIndex;
          return (
            <li key={tool.name}>
              <button
                type="button"
                aria-pressed={isActive}
                onMouseEnter={() => setActiveIndex(i)}
                onFocus={() => setActiveIndex(i)}
                onClick={() => setActiveIndex(i)}
                className={`font-display text-3xl font-black leading-tight underline decoration-2 underline-offset-[6px] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:text-5xl ${
                  isActive
                    ? "text-ink decoration-accent"
                    : "text-muted decoration-transparent hover:text-ink"
                }`}
              >
                {tool.name}
              </button>
            </li>
          );
        })}
      </ul>

      {/* One caption line that follows the selection */}
      <div className="mt-6 min-h-[2.75rem] border-l-2 border-accent pl-4" aria-live="polite">
        <motion.div
          key={active.name}
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
        >
          <span className="font-mono text-[10px] tracking-wider text-accent-soft">{active.tag}</span>
          <p className="mt-1 max-w-[60ch] font-mono text-[11px] leading-snug text-muted">{active.note}</p>
        </motion.div>
      </div>
    </section>
  );
}
