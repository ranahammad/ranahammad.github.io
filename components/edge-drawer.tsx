"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";

/**
 * A tab fixed to the left or right edge that pulls out a 15rem panel. Closes on
 * Escape, outside click and navigation. `children` gets a `close` function so
 * links inside can shut the drawer after use.
 */
export function EdgeDrawer({
  id,
  label,
  icon: Icon,
  side,
  className = "",
  upOnPhones = false,
  children,
}: {
  id: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  side: "left" | "right";
  /** Extra classes for the sliding row, for example visibility breakpoints. */
  className?: string;
  /** Grow the panel upwards on phones, for a tab that sits near the bottom of the screen. */
  upOnPhones?: boolean;
  children: (close: () => void) => ReactNode;
}) {
  const pathname = usePathname();
  // The drawer belongs to the page it was opened on, so it closes when the page changes.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const root = useRef<HTMLDivElement>(null);
  const tab = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        tab.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpenOn(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const left = side === "left";
  // Only the tab takes up space, so stacked tabs sit close together; the panel hangs
  // off its outer side and the whole row slides in when the drawer opens.
  const shift = left ? "translate-x-60" : "-translate-x-60";

  const tabButton = (
    <button
      ref={tab}
      type="button"
      aria-expanded={open}
      aria-controls={id}
      onClick={() => setOpenOn(open ? null : pathname)}
      className={`flex w-9 shrink-0 flex-col items-center gap-2 border border-border bg-surface/95 py-3 text-xs font-medium text-muted shadow-lg shadow-black/40 backdrop-blur transition-colors hover:text-accent aria-expanded:text-accent ${
        left ? "rounded-r-xl border-l-0" : "rounded-l-xl border-r-0"
      }`}
    >
      <Icon className="size-4" />
      <span className="rotate-180 tracking-wide [writing-mode:vertical-rl]">{label}</span>
    </button>
  );

  const panel = (
    <div
      id={id}
      inert={!open}
      className={`absolute w-60 border border-border bg-background p-2 shadow-2xl shadow-black/50 ${
        left ? "right-full top-0 rounded-br-xl border-l-0" : "left-full border-r-0"
      } ${
        left
          ? ""
          : upOnPhones
            ? "bottom-0 rounded-tl-xl sm:bottom-auto sm:top-0 sm:rounded-tl-none sm:rounded-bl-xl"
            : "top-0 rounded-bl-xl"
      }`}
    >
      {children(() => setOpenOn(null))}
    </div>
  );

  return (
    <div
      ref={root}
      className={`pointer-events-auto relative flex transition-transform duration-300 ease-out motion-reduce:transition-none ${
        open ? `z-10 ${shift}` : "translate-x-0"
      } ${className}`}
    >
      {tabButton}
      {panel}
    </div>
  );
}

/** Shared look for rows inside a drawer panel. */
export const drawerItem =
  "flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm text-foreground transition-colors hover:bg-surface-2 focus-visible:bg-surface-2";

export function DrawerHeading({ children }: { children: ReactNode }) {
  return <p className="px-3 pb-1 pt-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">{children}</p>;
}
