"use client";

import { useEffect, useRef } from "react";
import { useLook } from "./look";

/**
 * Extra layers over the portrait for some looks: in Matrix the photo is redrawn as an
 * animated face of code glyphs (built from the real portrait, in the browser); in Old
 * West a hat sits on the frame and a sheriff's star is pinned to its corner.
 */
export function PortraitOverlay() {
  const look = useLook();
  if (look === "matrix") return <GlyphFace />;
  if (look === "west") return <WestFrame />;
  return null;
}

const GLYPHS = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789Z:.=*+-<>";

function GlyphFace() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const frame = el?.parentElement;
    const img = frame
      ? Array.from(frame.querySelectorAll<HTMLImageElement>("img.portrait")).find((i) => i.offsetParent !== null)
      : undefined;
    const ctx = el?.getContext("2d");
    if (!el || !img || !ctx) return;

    let raf = 0;
    let stopped = false;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const start = () => {
      if (stopped) return;
      const w = img.clientWidth;
      const h = img.clientHeight;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      el.width = w * dpr;
      el.height = h * dpr;
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Sample the photo's brightness on a coarse grid, one glyph per cell.
      const cell = w >= 200 ? 5 : 4;
      const cols = Math.floor(w / cell);
      const rows = Math.floor(h / cell);
      const sample = document.createElement("canvas");
      sample.width = cols;
      sample.height = rows;
      const sctx = sample.getContext("2d", { willReadFrequently: true });
      if (!sctx) return;
      sctx.drawImage(img, 0, 0, cols, rows);
      const data = sctx.getImageData(0, 0, cols, rows).data;
      const light = new Float32Array(cols * rows);
      let min = 1;
      let max = 0;
      for (let i = 0; i < cols * rows; i++) {
        const v = (0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]) / 255;
        light[i] = v;
        min = Math.min(min, v);
        max = Math.max(max, v);
      }
      // Stretch contrast and keep the photo's own light and shade, so the face is lit and
      // eyes, brows and beard read as darker glyphs. The pale photo background drops out.
      for (let i = 0; i < light.length; i++) {
        const v = (light[i] - min) / (max - min || 1);
        light[i] = v > 0.88 ? 0 : 0.18 + 0.82 * Math.pow(v / 0.88, 1.3);
      }
      const glyphs = Array.from({ length: cols * rows }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);

      let last = 0;
      let scan = 0;
      const draw = (t: number) => {
        if (!still) raf = requestAnimationFrame(draw);
        if (!still && (document.hidden || t - last < 70)) return;
        last = t;
        scan = (scan + 1.2) % (rows + 12);
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, w, h);
        ctx.font = `bold ${cell + 1}px ui-monospace, monospace`;
        ctx.textBaseline = "top";
        for (let y = 0; y < rows; y++) {
          const near = Math.max(0, 1 - Math.abs(y - scan) / 6);
          for (let x = 0; x < cols; x++) {
            const i = y * cols + x;
            if (!still && Math.random() < 0.03) glyphs[i] = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            const v = light[i];
            if (v === 0) continue;
            const a = Math.min(1, v * 1.15 + near * 0.35);
            ctx.fillStyle = near > 0.6 && v > 0.4 ? `rgba(216,255,228,${a})` : `rgba(0,255,102,${a})`;
            ctx.fillText(glyphs[i], x * cell, y * cell);
          }
        }
      };
      raf = requestAnimationFrame(draw);
    };

    if (img.complete && img.naturalWidth) start();
    else img.addEventListener("load", start, { once: true });
    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      img.removeEventListener("load", start);
    };
  }, []);

  return <canvas ref={canvas} aria-hidden="true" className="portrait-glyphs" />;
}

/** An original cowboy hat and sheriff's star, drawn over the Old West poster frame. */
function WestFrame() {
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 200 90" className="portrait-hat">
        <ellipse cx="100" cy="72" rx="96" ry="14" fill="#4a2f17" />
        <path d="M44 72c0-34 14-58 30-58 9 0 15 8 26 8s17-8 26-8c16 0 30 24 30 58z" fill="#6b4423" />
        <path d="M54 58h92v10H54z" fill="#2b1d10" />
        <path d="M100 22c-6 10-6 26 0 36" stroke="#4a2f17" strokeWidth="4" fill="none" strokeLinecap="round" />
        <ellipse cx="100" cy="72" rx="96" ry="14" fill="none" stroke="#2b1d10" strokeWidth="2" />
      </svg>
      <svg aria-hidden="true" viewBox="-50 -50 100 100" className="portrait-star">
        <g fill="#d4a017" stroke="#7a5a0a" strokeWidth="2">
          <polygon points="0,-40 9,-15 35,-20 17,0 35,20 9,15 0,40 -9,15 -35,20 -17,0 -35,-20 -9,-15" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <circle key={a} r="5" cx={Math.round(Math.sin((a * Math.PI) / 180) * 40 * 100) / 100} cy={Math.round(-Math.cos((a * Math.PI) / 180) * 40 * 100) / 100} />
          ))}
          <circle r="15" fill="#e8bf3a" />
        </g>
        <text y="4" textAnchor="middle" fontSize="7" fontWeight="700" fill="#5a3f05" fontFamily="var(--font-special-elite), monospace">
          SHERIFF
        </text>
      </svg>
    </>
  );
}
