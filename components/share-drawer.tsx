"use client";

import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { site } from "@/data/site";
import { trackEvent } from "@/lib/analytics";
import { DrawerHeading, EdgeDrawer, drawerItem as item } from "./edge-drawer";
import { LinkedInIcon, LinkIcon, MailIcon, ShareIcon, WhatsAppIcon, XIcon } from "./icons";

const noSubscribe = () => () => {};

/**
 * The "Share" tab on the right edge: LinkedIn, WhatsApp, X, email, copy link and,
 * where the browser offers it, the system share sheet.
 */
export function ShareDrawer() {
  const pathname = usePathname();
  const url = `${site.url}${pathname}`;
  const [copied, setCopied] = useState(false);
  const canShare = useSyncExternalStore(
    noSubscribe,
    () => typeof navigator.share === "function",
    () => false,
  );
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

  return (
    <EdgeDrawer id="share-drawer" label="Share" icon={ShareIcon} side="right" upOnPhones>
      {(close) => (
        <>
          <DrawerHeading>Share this page</DrawerHeading>
          <ul>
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
            {canShare ? (
              <li>
                <button type="button" onClick={onNative} className={item}>
                  <ShareIcon className="size-4 text-muted" />
                  More options…
                </button>
              </li>
            ) : null}
          </ul>
        </>
      )}
    </EdgeDrawer>
  );
}
