"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { contact, downloads } from "@/data/site";
import { exploreLabel, exploreNav } from "@/data/navigation";
import { downloadEvent, trackEvent } from "@/lib/analytics";
import { DrawerHeading, EdgeDrawer, drawerItem } from "./edge-drawer";
import { ArrowRightIcon, CompassIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { ShareDrawer } from "./share-drawer";

/**
 * The pull-out tabs on the page edges. Right: Contact, Share and CV. Left: Explore
 * (AI Engineering, Certifications, Journal). Below the `lg` breakpoint the header
 * menu holds Contact, CV and Explore, so only Share stays on the edge.
 */
export function SideRails() {
  return (
    <>
      <div className="pointer-events-none fixed bottom-20 right-0 z-30 flex flex-col items-end gap-2 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 print:hidden">
        <ContactDrawer />
        <ShareDrawer />
        <CvDrawer />
      </div>
      <div className="pointer-events-none fixed left-0 top-1/2 z-30 hidden -translate-y-1/2 lg:block print:hidden">
        <ExploreDrawer />
      </div>
    </>
  );
}

function ContactDrawer() {
  const links = [
    { name: "Email", icon: MailIcon, href: `mailto:${contact.email}`, external: false },
    { name: "LinkedIn", icon: LinkedInIcon, href: contact.linkedin, external: true },
    { name: "GitHub", icon: GitHubIcon, href: contact.github, external: true },
  ];
  return (
    <EdgeDrawer id="contact-drawer" label="Contact" icon={MailIcon} side="right" className="hidden lg:flex">
      {(close) => (
        <>
          <DrawerHeading>Get in touch</DrawerHeading>
          <ul>
            {links.map((l) => (
              <li key={l.name}>
                <a
                  href={l.href}
                  target={l.external ? "_blank" : undefined}
                  rel={l.external ? "noopener noreferrer" : undefined}
                  onClick={close}
                  className={drawerItem}
                >
                  <l.icon className="size-4 text-muted" />
                  {l.name}
                  {l.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                </a>
              </li>
            ))}
            <li className="mt-1 border-t border-border pt-1">
              <Link href="/#contact" onClick={close} className={`${drawerItem} text-accent`}>
                Contact section
                <ArrowRightIcon className="ml-auto size-4" />
              </Link>
            </li>
          </ul>
        </>
      )}
    </EdgeDrawer>
  );
}

function CvDrawer() {
  return (
    <EdgeDrawer id="cv-drawer" label="CV" icon={DownloadIcon} side="right" className="hidden lg:flex">
      {(close) => (
        <>
          <DrawerHeading>Download</DrawerHeading>
          <ul>
            {downloads.map((d) => (
              <li key={d.href}>
                <a
                  href={d.href}
                  download
                  onClick={() => {
                    trackEvent(downloadEvent(d));
                    close();
                  }}
                  className={`${drawerItem} justify-between`}
                >
                  <span>{d.label}</span>
                  <span className="font-mono text-xs uppercase tracking-wider text-muted">{d.format}</span>
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </EdgeDrawer>
  );
}

function ExploreDrawer() {
  const pathname = usePathname();
  return (
    <EdgeDrawer id="explore-drawer" label={exploreLabel} icon={CompassIcon} side="left">
      {(close) => (
        <>
          <DrawerHeading>{exploreLabel}</DrawerHeading>
          <ul>
            {exploreNav.map((n) => {
              const active = pathname.startsWith(n.href.replace(/\/$/, ""));
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={active ? "page" : undefined}
                    onClick={close}
                    className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-surface-2 focus-visible:bg-surface-2"
                  >
                    <span className={`block text-sm ${active ? "text-accent" : "text-foreground"}`}>{n.label}</span>
                    {n.description ? <span className="mt-0.5 block text-xs text-muted">{n.description}</span> : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </EdgeDrawer>
  );
}
