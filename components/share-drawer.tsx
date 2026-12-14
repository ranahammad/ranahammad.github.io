"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { site } from "@/data/site";
import { trackEvent } from "@/lib/analytics";
import { LinkedInIcon, LinkIcon, MailIcon, ShareIcon, WhatsAppIcon, XIcon } from "./icons";

const noSubscribe = () => () => {};

/**
 * A "Share" tab fixed to the right edge of every page. It pulls out a drawer with
 * LinkedIn, WhatsApp, X, email, copy link and, where the browser offers it, the
 * system share sheet. Closes on Escape, outside click and navigation.
 */
export function ShareDrawer() {
  const pathname = usePathname();
  const url = `${site.url}${pathname}`;
  // The drawer belongs to the page it was opened on, so it closes when the page changes.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [copied, setCopied] = useState(false);
  const canShare = useSyncExternalStore(
    noSubscribe,
    () => typeof navigator.share === "function",
    () => false,
  );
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

  const enc = encodeURIComponent;
  // Fixed text, so the links rendered at build time match the ones rendered in the browser.
  const text = `${site.name}, ${site.role}`;
  const targets = [
    { name: "LinkedIn", icon: LinkedInIcon, href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { name: "WhatsApp", icon: WhatsAppIcon, href: `https://wa.me/?text=${enc(`${text} ${url}`)}` },
    { name: "X", icon: XIcon, href: `https://x.com/intent/post?url=${enc(url)}&text=${enc(text)}` },
    { name: "Email", icon: MailIcon, href: `mailto:?subject=${enc(text)}&body=${enc(url)}` },
  ];

  const onCopy = async () => {
    trackEvent("share-copy-link");
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: nothing to do.
    }
  };

  const onNative = async () => {
    try {
      await navigator.share({ title: document.title, url });
      trackEvent("share-native");
    } catch {
      // Cancelled by the user: nothing to do.
    }
  };

  const item =
    "flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm text-foreground transition-colors hover:bg-surface-2 focus-visible:bg-surface-2";

  return (
    <div
      ref={root}
      className={`fixed bottom-20 right-0 z-30 flex items-end transition-transform sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:items-start duration-300 ease-out motion-reduce:transition-none print:hidden ${
        open ? "translate-x-0" : "translate-x-60"
      }`}
    >
      <button
        ref={tab}
        type="button"
        aria-expanded={open}
        aria-controls="share-drawer"
        onClick={() => setOpenOn(open ? null : pathname)}
        className="flex w-9 flex-col items-center gap-2 rounded-l-xl border border-r-0 border-border bg-surface/95 py-3 text-xs font-medium text-muted shadow-lg shadow-black/40 backdrop-blur transition-colors hover:text-accent aria-expanded:text-accent"
      >
        <ShareIcon className="size-4" />
        <span className="[writing-mode:vertical-rl] rotate-180 tracking-wide">Share</span>
      </button>
      <div
        id="share-drawer"
        inert={!open}
        className="w-60 rounded-tl-xl border sm:rounded-tl-none sm:rounded-bl-xl border-r-0 border-border bg-background p-2 shadow-2xl shadow-black/50"
      >
        <p className="px-3 pb-1 pt-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">Share this page</p>
        <ul>
          {targets.map((t) => (
            <li key={t.name}>
              <a
                href={t.href}
                target={t.name === "Email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                onClick={() => {
                  trackEvent(`share-${t.name.toLowerCase()}`);
                  setOpenOn(null);
                }}
                className={item}
              >
                <t.icon className="size-4 text-muted" />
                {t.name}
                {t.name === "Email" ? null : <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
          <li>
            <button type="button" onClick={onCopy} className={item}>
              <LinkIcon className="size-4 text-muted" />
              <span aria-live="polite">{copied ? "Link copied" : "Copy link"}</span>
            </button>
          </li>
          {canShare ? (
            <li>
              <button type="button" onClick={onNative} className={item}>
                <ShareIcon className="size-4 text-muted" />
                More options…
              </button>
            </li>
          ) : null}
        </ul>
      </div>
    </div>
  );
}
