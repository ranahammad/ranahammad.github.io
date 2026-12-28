"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { defaultLook, isLook, lookIds, looks } from "@/data/looks";
import { trackEvent } from "@/lib/analytics";
import { CheckIcon, ChevronDownIcon, EyeIcon } from "./icons";
import { useDetailsMenu } from "./use-details-menu";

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

/** Any look other than `current`, at random. */
function randomOther(current: string) {
  const others = looks.filter((l) => l.id !== current);
  return others[Math.floor(Math.random() * others.length)];
}

/**
 * Switches to a look with the reveal animation: the new design spreads out from
 * `origin` while the old one dissolves, where the browser supports view transitions
 * (and the visitor hasn't asked for reduced motion).
 */
function changeLook(id: string, origin: HTMLElement | null) {
  const root = document.documentElement;
  const apply = () => flushSync(() => setLook(id));
  const r = origin?.getBoundingClientRect();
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
}

/**
 * The style control in the header: the eye jumps to a random other look, and the
 * arrow beside it opens the full list to pick one.
 */
export function LookSwitcher() {
  const current = useLook();
  const [announce, setAnnounce] = useState<string | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useDetailsMenu(menu);
  useEffect(() => () => clearTimeout(timer.current), []);

  const show = (label: string) => {
    setAnnounce(label);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAnnounce(null), 2200);
  };

  const surprise = () => {
    const next = randomOther(current);
    changeLook(next.id, button.current);
    show(next.label);
  };

  const pick = (id: string) => {
    const el = menu.current;
    if (el) el.open = false;
    const look = looks.find((l) => l.id === id);
    if (!look) return;
    el?.querySelector("summary")?.focus();
    if (id === current) return;
    changeLook(id, el?.querySelector("summary") ?? null);
    show(look.label);
  };

  const active = looks.find((l) => l.id === current) ?? looks[0];

  return (
    <div className="relative flex items-center rounded-full border border-border bg-surface transition-colors hover:border-accent/60">
      <button
        ref={button}
        type="button"
        onClick={surprise}
        title="Surprise me with another style"
        className="group grid size-11 place-items-center rounded-full text-accent lg:size-10"
      >
        <EyeIcon className="size-5 transition-transform duration-300 group-hover:scale-110 group-active:scale-90" />
        <span className="sr-only">Change the site style at random. Current style: {active.label}</span>
      </button>
      <details ref={menu} className="group/menu">
        <summary
          title="Choose a style"
          className="-ml-1.5 grid h-11 w-7 cursor-pointer list-none place-items-center rounded-r-full pr-1 text-muted transition-colors hover:text-accent lg:h-10 [&::-webkit-details-marker]:hidden"
        >
          <ChevronDownIcon className="size-3.5 transition-transform group-open/menu:rotate-180" />
          <span className="sr-only">Choose a style</span>
        </summary>
        <ul className="absolute right-0 top-full z-50 mt-2 max-h-[calc(100dvh-6rem)] w-[min(19rem,calc(100vw-2.5rem))] overflow-y-auto rounded-xl border border-border bg-background p-1.5 shadow-2xl shadow-black/50">
          {looks.map((l) => (
            <li key={l.id}>
              <button
                type="button"
                onClick={() => pick(l.id)}
                aria-current={l.id === current ? "true" : undefined}
                className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-1.5 text-left text-sm text-foreground transition-colors hover:bg-surface-2 focus-visible:bg-surface-2"
              >
                <span className="flex shrink-0 -space-x-1" aria-hidden="true">
                  {l.swatch.map((c, i) => (
                    <span key={i} className="size-3.5 rounded-full border border-foreground/30" style={{ background: c }} />
                  ))}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{l.label}</span>
                  <span className="block truncate text-xs text-muted">{l.description}</span>
                </span>
                {l.id === current ? <CheckIcon className="size-4 shrink-0 text-accent" /> : null}
              </button>
            </li>
          ))}
        </ul>
      </details>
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
