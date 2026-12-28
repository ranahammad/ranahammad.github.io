"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { defaultLook, isLook, lookIds, looks } from "@/data/looks";
import { trackEvent } from "@/lib/analytics";
import { ChevronDownIcon, PaletteIcon } from "./icons";

const STORAGE_KEY = "look";
const EVENT = "lookchange";

/**
 * Inlined in <head>: applies ?look=<id> from a shared link (and remembers it), or else
 * the visitor's saved look, before first paint so the page never flashes the default.
 */
export const lookScript = `try{var L=${JSON.stringify(lookIds)},d=document.documentElement,q=new URLSearchParams(location.search).get("look"),v;if(q&&L.indexOf(q)>-1){v=q;localStorage.setItem("${STORAGE_KEY}",q)}else{v=localStorage.getItem("${STORAGE_KEY}")}if(v&&v!=="${defaultLook}"&&L.indexOf(v)>-1)d.setAttribute("data-look",v)}catch(e){}`;

function readLook() {
  const v = document.documentElement.getAttribute("data-look");
  return isLook(v) ? v : defaultLook;
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

/** The current look. Renders as the default at build time, then follows the browser. */
export function useLook() {
  return useSyncExternalStore(subscribe, readLook, () => defaultLook);
}

export function setLook(id: string) {
  if (!isLook(id)) return;
  const root = document.documentElement;
  if (id === defaultLook) root.removeAttribute("data-look");
  else root.setAttribute("data-look", id);
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {
    // Storage blocked: the look still applies to this page.
  }
  // A shared link's ?look= would otherwise contradict the choice just made.
  const url = new URL(location.href);
  if (url.searchParams.has("look")) {
    url.searchParams.delete("look");
    history.replaceState(history.state, "", url);
  }
  window.dispatchEvent(new Event(EVENT));
  trackEvent(`look-${id}`);
}

/** The "Style" button in the header and its list of looks. */
export function LookSwitcher() {
  const current = useLook();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const active = looks.find((l) => l.id === current) ?? looks[0];

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="look-menu"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-sm font-medium transition-colors hover:border-accent/60 lg:min-h-9"
      >
        <PaletteIcon className="size-4 text-accent" />
        <span className="sr-only sm:not-sr-only">Style</span>
        <span className="sr-only">: {active.label}</span>
        <ChevronDownIcon className="hidden size-4 sm:block" />
      </button>
      <div
        id="look-menu"
        hidden={!open}
        className="absolute right-0 top-full z-50 mt-2 max-h-[calc(100dvh-5rem)] w-72 overflow-y-auto rounded-xl border border-border bg-background p-1.5 shadow-2xl shadow-black/50"
      >
        <p className="px-3 pb-1 pt-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">Choose a style</p>
        <ul>
          {looks.map((l) => {
            const selected = l.id === current;
            return (
              <li key={l.id}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setLook(l.id);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-surface-2 focus-visible:bg-surface-2 ${
                    selected ? "bg-surface-2" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-lg border border-border"
                    style={{ background: l.swatch[0] }}
                  >
                    <span
                      className="size-4 rounded-full"
                      style={{ background: `linear-gradient(135deg, ${l.swatch[1]}, ${l.swatch[2]})` }}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block text-sm ${selected ? "text-accent" : "text-foreground"}`}>{l.label}</span>
                    <span className="block text-xs text-muted">{l.description}</span>
                  </span>
                  {selected ? <span className="font-mono text-[0.65rem] uppercase tracking-wider text-accent">On</span> : null}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="border-t border-border px-3 pb-1.5 pt-2.5 text-xs text-muted">Links you share keep the style you picked.</p>
      </div>
    </div>
  );
}
