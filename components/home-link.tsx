"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { defaultLook } from "@/data/looks";
import { setLook, useLook } from "./look";

/**
 * The logo. Takes the visitor to the top of the home page and switches the design
 * back to Original, whichever style they had picked.
 */
export function HomeLink({ className, label, children }: { className?: string; label: string; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const look = useLook();
  const toTop = useRef(false);

  // Coming from another page: land at the very top once the home page has rendered.
  useEffect(() => {
    if (pathname === "/" && toTop.current) {
      toTop.current = false;
      window.scrollTo({ top: 0 });
    }
  }, [pathname]);

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Let modified clicks (new tab, new window) behave as normal links.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (look !== defaultLook) setLook(defaultLook);
    e.preventDefault();
    if (pathname !== "/") {
      toTop.current = true;
      router.push("/", { scroll: false });
    } else {
      if (location.hash) history.replaceState(history.state, "", "/");
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <Link href="/" className={className} aria-label={label} title="Home (back to the original design)" onClick={onClick}>
      {children}
    </Link>
  );
}
