"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FaqItem {
  question: string;
  answer: string;
}

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reducedMotion = useReducedMotion();

  return (
    <div className="mx-auto flex max-w-[1240px] flex-col gap-3">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div
            key={item.question}
            className={cn(
              "overflow-hidden rounded-[26px] bg-card transition-colors duration-300",
              open && "bg-[#1f1f1f]",
            )}
          >
            <button
              type="button"
              className="flex w-full items-center justify-between gap-6 px-6 py-6 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/60 sm:px-8"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? null : index)}
            >
              <span
                className={cn(
                  "font-display text-[clamp(1.15rem,2vw,1.65rem)] uppercase leading-tight transition-colors",
                  open ? "text-white" : "text-white/55",
                )}
              >
                {item.question}
              </span>
              <span
                className={cn(
                  "grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300",
                  open
                    ? "rotate-45 border-primary bg-primary text-white"
                    : "border-white/15 text-white/55",
                )}
                aria-hidden
              >
                <Plus className="size-4" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reducedMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="max-w-[900px] px-6 pb-7 text-sm leading-relaxed text-white/65 sm:px-8 sm:text-[15px]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
