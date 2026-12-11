"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { downloads } from "@/data/site";
import { DownloadMenu } from "./download-menu";
import { ShareButton, ShareMenu } from "./share-menu";
import { downloadEvent, trackEvent } from "@/lib/analytics";
import { CloseIcon, DownloadIcon, MenuIcon } from "./icons";

export type NavItem = { href: string; label: string };

function isActive(pathname: string, href: string) {
  return !href.includes("#") && pathname.startsWith(href.replace(/\/$/, ""));
}

/** Inline links on large screens, a disclosure menu below that. */
export function NavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close the menu after navigating.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const link = (item: NavItem, mobile: boolean) => {
    const active = isActive(pathname, item.href);
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          aria-current={active ? "page" : undefined}
          onClick={() => setOpen(false)}
          className={
            mobile
              ? `flex min-h-12 items-center rounded-lg px-3 text-base transition-colors hover:bg-surface-2 hover:text-foreground ${active ? "text-foreground" : ""}`
              : `whitespace-nowrap rounded-md px-2.5 py-2 transition-colors hover:text-foreground ${active ? "text-foreground" : ""}`
          }
        >
          {item.label}
        </Link>
      </li>
    );
  };

  return (
    <>
      <ul className="hidden items-center gap-1 text-sm text-muted lg:flex">
        {items.map((item) => link(item, false))}
        <li className="ml-2">
          <DownloadMenu
            align="right"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-foreground transition-colors hover:border-accent/60"
          >
            CV
          </DownloadMenu>
        </li>
        <li>
          <ShareMenu
            align="right"
            label="Share this page"
            className="inline-flex min-h-9 items-center rounded-lg border border-border bg-surface px-2.5 text-foreground transition-colors hover:border-accent/60"
          >
            {null}
          </ShareMenu>
        </li>
      </ul>

      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-sm font-medium lg:hidden"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
        Menu
      </button>
      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-background shadow-2xl shadow-black/50 lg:hidden"
      >
        <ul className="mx-auto max-w-5xl px-2 py-3 text-muted sm:px-5">
          {items.map((item) => link(item, true))}
        </ul>
        <p className="mx-auto max-w-5xl border-t border-border px-5 pt-3 font-mono text-xs uppercase tracking-[0.2em] text-muted sm:px-8">
          Download
        </p>
        <ul className="mx-auto max-w-5xl px-2 pb-3 pt-1 sm:px-5">
          {downloads.map((d) => (
            <li key={d.href}>
              <a
                href={d.href}
                download
                onClick={() => trackEvent(downloadEvent(d))}
                className="flex min-h-12 items-center gap-2 rounded-lg px-3 text-base text-accent hover:bg-surface-2"
              >
                <DownloadIcon />
                {d.label}
                <span className="font-mono text-xs uppercase tracking-wider text-muted">{d.format}</span>
              </a>
            </li>
          ))}
          <li>
            <ShareButton className="flex min-h-12 w-full items-center gap-2 rounded-lg px-3 text-left text-base text-accent hover:bg-surface-2" />
          </li>
        </ul>
      </div>
    </>
  );
}
