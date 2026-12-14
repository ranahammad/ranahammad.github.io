"use client";

import { useEffect } from "react";

/** Opens a collapsed section when a link points into it (#contact and the like). */
export function OpenOnHash() {
  useEffect(() => {
    const openFor = (hash: string) => {
      const el = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      const details = el?.closest("details") ?? el?.querySelector("details");
      if (details && !details.open) details.open = true;
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href*='#']");
      if (!(a instanceof HTMLAnchorElement) || a.pathname !== location.pathname) return;
      openFor(a.hash);
    };
    const onHash = () => openFor(location.hash);
    onHash();
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return null;
}
