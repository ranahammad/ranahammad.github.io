"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { downloads } from "@/data/site";
import { ChevronDownIcon, DownloadIcon } from "./icons";

/**
 * A "Download" button that opens the list of downloadable files (CV as PDF and
 * Markdown, profile as Markdown). Built on <details>, so it works without
 * JavaScript; the script adds closing on Escape, outside click and focus loss.
 */
export function DownloadMenu({
  children = "Download",
  className,
  align = "left",
  direction = "down",
}: {
  children?: ReactNode;
  /** Classes for the button itself. */
  className: string;
  align?: "left" | "right";
  direction?: "down" | "up";
}) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const close = (focus: boolean) => {
      if (!el.open) return;
      el.open = false;
      if (focus) el.querySelector("summary")?.focus();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close(true);
    const onPointer = (e: PointerEvent) => !el.contains(e.target as Node) && close(false);
    // Keep the list on screen: open towards the other side if it would overflow.
    const onToggle = () => {
      const list = el.querySelector("ul");
      if (!el.open || !list) return;
      list.style.left = list.style.right = "";
      const box = list.getBoundingClientRect();
      if (box.right > window.innerWidth - 8) Object.assign(list.style, { left: "auto", right: "0" });
      else if (box.left < 8) Object.assign(list.style, { left: "0", right: "auto" });
    };
    el.addEventListener("toggle", onToggle);
    const onFocusOut = (e: FocusEvent) => {
      if (e.relatedTarget && !el.contains(e.relatedTarget as Node)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    el.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      el.removeEventListener("focusout", onFocusOut);
      el.removeEventListener("toggle", onToggle);
    };
  }, []);

  return (
    <details ref={ref} className="group relative">
      <summary className={`cursor-pointer list-none [&::-webkit-details-marker]:hidden ${className}`}>
        <DownloadIcon className="size-4" />
        {children}
        <ChevronDownIcon className="size-4 transition-transform group-open:rotate-180" />
      </summary>
      <ul
        className={`absolute z-50 min-w-56 rounded-xl border border-border bg-background p-1.5 shadow-2xl shadow-black/50 ${
          align === "right" ? "right-0" : "left-0"
        } ${direction === "up" ? "bottom-full mb-2" : "top-full mt-2"}`}
      >
        {downloads.map((d) => (
          <li key={d.href}>
            <a
              href={d.href}
              download
              onClick={() => ref.current && (ref.current.open = false)}
              className="flex min-h-11 items-center justify-between gap-4 rounded-lg px-3 text-sm text-foreground transition-colors hover:bg-surface-2 focus-visible:bg-surface-2"
            >
              <span>{d.label}</span>
              <span className="font-mono text-xs uppercase tracking-wider text-muted">{d.format}</span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
