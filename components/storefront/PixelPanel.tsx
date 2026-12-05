import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface PixelPanelProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}

/**
 * Blue stepped panel used by ThirdLeague for the FAQ heading and CTA banner.
 * The small offset squares are the pixel motif; the main block is clipped.
 */
export default function PixelPanel({
  children,
  className,
  innerClassName,
}: PixelPanelProps) {
  return (
    <div className={cn("relative mx-auto w-fit max-w-full", className)}>
      <span
        aria-hidden
        className="absolute -start-5 top-[18%] hidden size-7 bg-primary sm:block"
      />
      <span
        aria-hidden
        className="absolute -end-7 top-[12%] hidden h-10 w-8 bg-primary sm:block"
      />
      <span
        aria-hidden
        className="absolute -end-3 bottom-[14%] hidden size-9 bg-primary sm:block"
      />
      <span
        aria-hidden
        className="absolute -start-2 -bottom-3 hidden size-6 bg-primary sm:block"
      />
      <div
        className={cn(
          "relative bg-primary px-8 py-7 text-center sm:px-14 sm:py-9",
          innerClassName,
        )}
        style={{
          clipPath:
            "polygon(0 14%, 4% 14%, 4% 0, 96% 0, 96% 10%, 100% 10%, 100% 72%, 94% 72%, 94% 100%, 12% 100%, 12% 92%, 0 92%)",
        }}
      >
        {children}
      </div>
    </div>
  );
}
