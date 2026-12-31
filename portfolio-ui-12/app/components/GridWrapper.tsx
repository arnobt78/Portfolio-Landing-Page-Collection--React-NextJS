import clsx from "clsx";

/** Wrapper for page sections: full width with top/bottom border (before/after pseudo-elements). Reuse for consistent layout. */
export function GridWrapper({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      data-viewport-reveal=""
      className={clsx(
        className,
        "relative w-full py-3 md:py-4",
        "before:pointer-events-none before:absolute before:top-0 before:h-px before:bg-border-primary/30",
        "before:-left-4 before:right-[-1rem] md:before:-left-8 md:before:right-[-2rem] lg:before:inset-x-0",
        "after:-left-4 after:right-[-1rem] md:after:-left-8 md:after:right-[-2rem] lg:after:inset-x-0",
        "after:pointer-events-none after:absolute after:bottom-0 after:h-px after:bg-border-primary/30",
      )}
    >
      {children}
    </div>
  );
}
