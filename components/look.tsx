"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { defaultLook, isLook, lookIds, looks } from "@/data/looks";
import { trackEvent } from "@/lib/analytics";
import { EyeIcon } from "./icons";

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

/**
 * The eye button in the header. Each tap jumps to a random other look; the new design
 * spreads out from the button while the old one dissolves, where the browser supports
 * view transitions (and the visitor hasn't asked for reduced motion).
 */
export function LookSwitcher() {
  const current = useLook();
  const [announce, setAnnounce] = useState<string | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onClick = () => {
    const others = looks.filter((l) => l.id !== current);
    const next = others[Math.floor(Math.random() * others.length)];
    const root = document.documentElement;
    const apply = () => flushSync(() => setLook(next.id));

    const r = button.current?.getBoundingClientRect();
    if (r) {
      root.style.setProperty("--look-x", `${r.left + r.width / 2}px`);
      root.style.setProperty("--look-y", `${r.top + r.height / 2}px`);
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof document.startViewTransition !== "function") {
      apply();
    } else {
      root.classList.add("look-changing");
      const t = document.startViewTransition(apply);
      t.finished.finally(() => root.classList.remove("look-changing"));
    }

    setAnnounce(next.label);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAnnounce(null), 2200);
  };

  const active = looks.find((l) => l.id === current) ?? looks[0];

  return (
    <div className="relative">
      <button
        ref={button}
        type="button"
        onClick={onClick}
        title="Surprise me with another style"
        className="group grid size-11 place-items-center rounded-full border border-border bg-surface text-accent transition-colors hover:border-accent/60 lg:size-10"
      >
        <EyeIcon className="size-5 transition-transform duration-300 group-hover:scale-110 group-active:scale-90" />
        <span className="sr-only">Change the site style at random. Current style: {active.label}</span>
      </button>
      <p
        aria-live="polite"
        className={`pointer-events-none absolute right-0 top-full mt-2 whitespace-nowrap rounded-full border border-border bg-background px-3 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-accent shadow-lg shadow-black/40 transition-opacity duration-300 ${
          announce ? "opacity-100" : "opacity-0"
        }`}
      >
        {announce ? `Style: ${announce}` : ""}
      </p>
    </div>
  );
}
