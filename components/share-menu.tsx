"use client";

import { usePathname } from "next/navigation";
import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { site } from "@/data/site";
import { ChevronDownIcon, LinkedInIcon, LinkIcon, MailIcon, ShareIcon, WhatsAppIcon, XIcon } from "./icons";
import { useDetailsMenu } from "./use-details-menu";
import { trackEvent } from "@/lib/analytics";

/** The canonical address of the current page, without query string or hash. */
function usePageUrl() {
  const pathname = usePathname();
  return `${site.url}${pathname === "/" ? "/" : pathname}`;
}

function pageTitle() {
  return typeof document === "undefined" ? site.name : document.title;
}

/** True on touch devices, where the system share sheet is the natural choice. */
function preferNativeShare() {
  return (
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function" &&
    window.matchMedia("(pointer: coarse)").matches
  );
}

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/**
 * A "Share" button. On phones and tablets it opens the system share sheet; elsewhere
 * a menu with LinkedIn, WhatsApp, X, email and copy link. Built on <details>, so the
 * menu still opens without JavaScript.
 */
export function ShareMenu({
  children = "Share",
  className,
  align = "left",
  direction = "down",
  label,
}: {
  children?: ReactNode;
  /** Classes for the button itself. */
  className: string;
  align?: "left" | "right";
  direction?: "down" | "up";
  /** Accessible name when the button shows only an icon. */
  label?: string;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  const [copied, setCopied] = useState(false);
  const url = usePageUrl();
  useDetailsMenu(ref);

  const onSummaryClick = async (e: MouseEvent) => {
    if (!preferNativeShare()) return;
    e.preventDefault();
    try {
      await navigator.share({ title: pageTitle(), url });
      trackEvent("share-native");
    } catch {
      // Cancelled by the user: nothing to do.
    }
  };

  const onCopy = async () => {
    trackEvent("share-copy-link");
    if (await copy(url)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const close = () => ref.current && (ref.current.open = false);
  const enc = encodeURIComponent;
  // Fixed text, so the links rendered at build time match the ones rendered in the browser.
  const text = `${site.name}, ${site.role}`;
  const targets = [
    { name: "LinkedIn", icon: LinkedInIcon, href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { name: "WhatsApp", icon: WhatsAppIcon, href: `https://wa.me/?text=${enc(`${text} ${url}`)}` },
    { name: "X", icon: XIcon, href: `https://x.com/intent/post?url=${enc(url)}&text=${enc(text)}` },
    { name: "Email", icon: MailIcon, href: `mailto:?subject=${enc(text)}&body=${enc(url)}` },
  ];
  const item =
    "flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm text-foreground transition-colors hover:bg-surface-2 focus-visible:bg-surface-2";

  return (
    <details ref={ref} className="group relative">
      <summary
        onClick={onSummaryClick}
        aria-label={label}
        title={label}
        className={`cursor-pointer list-none [&::-webkit-details-marker]:hidden ${className}`}
      >
        <ShareIcon className="size-4" />
        {children}
        {children ? <ChevronDownIcon className="size-4 transition-transform group-open:rotate-180" /> : null}
      </summary>
      <ul
        className={`absolute z-50 min-w-52 rounded-xl border border-border bg-background p-1.5 shadow-2xl shadow-black/50 ${
          align === "right" ? "right-0" : "left-0"
        } ${direction === "up" ? "bottom-full mb-2" : "top-full mt-2"}`}
      >
        {targets.map((t) => (
          <li key={t.name}>
            <a
              href={t.href}
              target={t.name === "Email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent(`share-${t.name.toLowerCase()}`);
                close();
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
      </ul>
    </details>
  );
}

/** A plain button for lists such as the mobile menu: system share sheet, or copy the link. */
export function ShareButton({ className, children = "Share this page" }: { className: string; children?: ReactNode }) {
  const url = usePageUrl();
  const [copied, setCopied] = useState(false);
  const onClick = async () => {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: pageTitle(), url });
        trackEvent("share-native");
      } catch {
        // Cancelled: nothing to do.
      }
      return;
    }
    trackEvent("share-copy-link");
    if (await copy(url)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  return (
    <button type="button" onClick={onClick} className={className}>
      <ShareIcon className="size-5" />
      <span aria-live="polite">{copied ? "Link copied" : children}</span>
    </button>
  );
}
