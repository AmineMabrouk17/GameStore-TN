import { cn } from "@/lib/utils";

interface BrandProps {
  className?: string;
  markClassName?: string;
  size?: "sm" | "md" | "lg";
}

const SIZES = {
  sm: {
    word: "text-[1.15rem]",
    mark: "text-[0.8rem] px-1.5 py-0.5",
  },
  md: {
    word: "text-[1.4rem] sm:text-[1.55rem]",
    mark: "text-[0.95rem] px-1.5 py-0.5",
  },
  lg: {
    word: "text-[2rem] sm:text-[2.4rem]",
    mark: "text-[1.3rem] px-2 py-1",
  },
} as const;

/**
 * Wordmark replacement for the old neon logo: heavy display type plus the
 * cobalt "TN" block from the new design system.
 */
export default function Brand({ className, markClassName, size = "md" }: BrandProps) {
  const scale = SIZES[size];

  return (
    <span
      className={cn("inline-flex items-end gap-1.5 leading-none", className)}
      aria-label="GameStore TN"
    >
      <span
        className={cn(
          "font-display uppercase leading-none tracking-[0.02em] text-white",
          scale.word,
        )}
      >
        GameStore
      </span>
      <span
        className={cn(
          "font-display translate-y-[-0.08em] bg-primary uppercase leading-none tracking-[0.04em] text-white",
          scale.mark,
          markClassName,
        )}
      >
        TN
      </span>
    </span>
  );
}
