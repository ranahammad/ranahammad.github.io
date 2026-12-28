import { site } from "@/data/site";
import { PortraitOverlay } from "./portrait-overlay";

/**
 * Shows one portrait per browser session. `portraitScript` (inlined in <head>) picks an index
 * once per session and sets <html data-portrait>, before first paint, so there is no flicker.
 * The generated CSS below shows the matching image; without JavaScript the first one is shown.
 * Hidden images use display:none + lazy loading, so browsers don't download them.
 */
export function Portrait({ className = "" }: { className?: string }) {
  return (
    <div className="portrait-frame relative w-fit">
      <style>{portraitCss}</style>
      {site.portraits.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element -- static export serves images as-is
        <img
          key={src}
          src={src}
          data-index={i}
          alt={`Portrait of ${site.name}`}
          width={720}
          height={720}
          loading="lazy"
          decoding="async"
          className={`portrait ${className}`}
        />
      ))}
      <PortraitOverlay />
    </div>
  );
}

export const portraitScript = `try{var k="portrait",n=${site.portraits.length},v=sessionStorage.getItem(k);if(v===null||!(+v<n)){v=String(Math.floor(Math.random()*n));sessionStorage.setItem(k,v)}document.documentElement.setAttribute("data-portrait",v)}catch(e){}`;

/** Show only the chosen portrait; works for any number of entries in `site.portraits`. */
const portraitCss = [
  ".portrait{display:none}",
  '.portrait[data-index="0"]{display:block}',
  'html[data-portrait] .portrait[data-index="0"]{display:none}',
  site.portraits.map((_, i) => `html[data-portrait="${i}"] .portrait[data-index="${i}"]`).join(",") + "{display:block}",
].join("");
