"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { goatcounterEndpoint, trackPageview } from "@/lib/analytics";

/**
 * Loads the GoatCounter script, which counts the first page view itself, and counts
 * the pages reached afterwards through client-side navigation.
 */
export function Analytics() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    trackPageview(pathname);
  }, [pathname]);

  return <script data-goatcounter={goatcounterEndpoint} async src="https://gc.zgo.at/count.js" />;
}
