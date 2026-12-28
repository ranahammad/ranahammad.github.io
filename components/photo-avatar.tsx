"use client";

import { useEffect, useRef } from "react";
import { site } from "@/data/site";

export type PhotoAvatarMode = "glyphs" | "pixels" | "stars";

const GLYPHS = "アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ZXﾊﾐﾋｰ";
const SIZE = 80; // drawing size in canvas pixels; shown at about 40 CSS pixels
// The face in the portrait, as a square crop (fractions of the photo).
const CROP = { x: 0.06, y: 0.05, size: 0.72 };

/** Turns a CSS colour (including var(--x)) into one the canvas understands. */
function resolve(color: string, host: HTMLElement) {
  const probe = document.createElement("span");
  probe.style.color = color;
  probe.style.display = "none";
  host.appendChild(probe);
  const value = getComputedStyle(probe).color;
  probe.remove();
  return value;
}

/**
 * Rana's face, redrawn from the portrait in the browser: as falling code glyphs
 * (Matrix), as 8-bit pixels (Gaming) or as a silhouette full of drifting stars (Space).
 */
export function PhotoAvatar({ mode, paper, className = "size-9" }: { mode: PhotoAvatarMode; paper: string; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    let raf = 0;
    let stopped = false;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const img = new Image();
    img.decoding = "async";
    img.src = site.photo;

    const clipDisc = () => {
      ctx.beginPath();
      ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2, 0, Math.PI * 2);
      ctx.clip();
    };

    /** The face crop at n×n, as RGBA. */
    const sample = (n: number) => {
      const s = document.createElement("canvas");
      s.width = n;
      s.height = n;
      const sctx = s.getContext("2d", { willReadFrequently: true });
      if (!sctx) return null;
      const side = Math.min(img.naturalWidth, img.naturalHeight);
      sctx.drawImage(img, CROP.x * side, CROP.y * side, CROP.size * side, CROP.size * side, 0, 0, n, n);
      return { canvas: s, data: sctx.getImageData(0, 0, n, n).data };
    };

    /**
     * Brightness per cell, stretched over the person; the photo's pale blue background
     * becomes 0 (skin, hair and clothes are warmer or darker than it).
     */
    const lightness = (data: Uint8ClampedArray, n: number) => {
      const light = new Float32Array(n * n);
      let min = 1;
      let max = 0;
      for (let i = 0; i < n * n; i++) {
        const [r, g, b] = [data[i * 4], data[i * 4 + 1], data[i * 4 + 2]];
        const v = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        if (v > 0.68 && b - r > 6) continue; // background
        light[i] = v;
        min = Math.min(min, v);
        max = Math.max(max, v);
      }
      for (let i = 0; i < light.length; i++) {
        if (light[i] === 0) continue;
        light[i] = 0.2 + 0.8 * ((light[i] - min) / (max - min || 1));
      }
      return light;
    };

    const loop = (draw: (t: number) => void, every: number) => {
      let last = -Infinity;
      const tick = (t: number) => {
        if (stopped) return;
        if (!still) raf = requestAnimationFrame(tick);
        if (!still && (document.hidden || t - last < every)) return;
        last = t;
        draw(t);
      };
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (stopped || !img.naturalWidth) return;
      const back = resolve(paper, el);
      ctx.save();
      clipDisc();

      if (mode === "pixels") {
        // 16×16 pixels with a reduced palette: an 8-bit player portrait.
        const n = 16;
        const s = sample(n);
        if (!s) return;
        const light = lightness(s.data, n);
        const q = (v: number) => Math.round(v / 51) * 51;
        const cell = SIZE / n;
        ctx.fillStyle = back;
        ctx.fillRect(0, 0, SIZE, SIZE);
        for (let y = 0; y < n; y++)
          for (let x = 0; x < n; x++) {
            const i = y * n + x;
            if (light[i] === 0) continue;
            const d = s.data;
            ctx.fillStyle = `rgb(${q(d[i * 4])},${q(d[i * 4 + 1])},${q(d[i * 4 + 2])})`;
            ctx.fillRect(Math.floor(x * cell), Math.floor(y * cell), Math.ceil(cell), Math.ceil(cell));
          }
        ctx.restore();
        return;
      }

      if (mode === "glyphs") {
        const n = 18;
        const s = sample(n);
        if (!s) return;
        const light = lightness(s.data, n);
        const cell = SIZE / n;
        const glyphs = Array.from({ length: n * n }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);
        let scan = 0;
        loop(() => {
          scan = (scan + 0.6) % (n + 8);
          ctx.fillStyle = "#000";
          ctx.fillRect(0, 0, SIZE, SIZE);
          ctx.font = `bold ${cell + 1}px ui-monospace, monospace`;
          ctx.textBaseline = "top";
          for (let y = 0; y < n; y++) {
            const near = Math.max(0, 1 - Math.abs(y - scan) / 3);
            for (let x = 0; x < n; x++) {
              const i = y * n + x;
              if (!still && Math.random() < 0.05) glyphs[i] = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
              const v = light[i];
              if (v === 0 && Math.random() < 0.7) continue;
              const a = v === 0 ? 0.1 : Math.min(1, v * 1.25 + near * 0.3);
              ctx.fillStyle = near > 0.6 && v > 0.4 ? `rgba(216,255,228,${a})` : `rgba(0,255,102,${a})`;
              ctx.fillText(glyphs[i], x * cell, y * cell);
            }
          }
        }, 90);
        return;
      }

      // Stars: the silhouette becomes a window onto a drifting, twinkling night sky.
      const n = 40;
      const s = sample(n);
      if (!s) return;
      const light = lightness(s.data, n);
      const mask = document.createElement("canvas");
      mask.width = n;
      mask.height = n;
      const mctx = mask.getContext("2d");
      const sky = document.createElement("canvas");
      sky.width = SIZE;
      sky.height = SIZE;
      const kctx = sky.getContext("2d");
      if (!mctx || !kctx) return;
      const m = mctx.createImageData(n, n);
      for (let i = 0; i < n * n; i++) {
        m.data[i * 4 + 3] = light[i] === 0 ? 0 : 255;
      }
      mctx.putImageData(m, 0, 0);
      // A soft violet glow around the silhouette, so its outline reads at small sizes.
      const glow = document.createElement("canvas");
      glow.width = SIZE;
      glow.height = SIZE;
      const gctx = glow.getContext("2d");
      if (!gctx) return;
      gctx.filter = "blur(3px)";
      gctx.drawImage(mask, 0, 0, SIZE, SIZE);
      gctx.filter = "none";
      gctx.globalCompositeOperation = "source-in";
      gctx.fillStyle = "rgba(196,170,255,0.95)";
      gctx.fillRect(0, 0, SIZE, SIZE);
      const stars = Array.from({ length: 70 }, () => ({
        x: Math.random() * SIZE,
        y: Math.random() * SIZE,
        r: Math.random() < 0.15 ? 1.4 : 0.4 + Math.random() * 0.7,
        p: Math.random() * Math.PI * 2,
      }));
      loop((t) => {
        const drift = t / 400;
        // Deep space with two soft nebulae.
        const g = kctx.createRadialGradient(SIZE * 0.35, SIZE * 0.4, 2, SIZE / 2, SIZE / 2, SIZE * 0.75);
        g.addColorStop(0, "#3b1d6e");
        g.addColorStop(0.5, "#141a4a");
        g.addColorStop(1, "#05060f");
        kctx.globalCompositeOperation = "source-over";
        kctx.fillStyle = g;
        kctx.fillRect(0, 0, SIZE, SIZE);
        const neb = kctx.createRadialGradient(SIZE * 0.7, SIZE * 0.7, 1, SIZE * 0.7, SIZE * 0.7, SIZE * 0.35);
        neb.addColorStop(0, "rgba(236,72,153,0.45)");
        neb.addColorStop(1, "rgba(236,72,153,0)");
        kctx.fillStyle = neb;
        kctx.fillRect(0, 0, SIZE, SIZE);
        for (const st of stars) {
          const x = (st.x + drift) % SIZE;
          const a = 0.45 + 0.55 * Math.abs(Math.sin(t / 700 + st.p));
          kctx.fillStyle = `rgba(255,255,255,${still ? 0.9 : a})`;
          kctx.beginPath();
          kctx.arc(x, st.y, st.r, 0, Math.PI * 2);
          kctx.fill();
        }
        // Keep only the silhouette.
        kctx.globalCompositeOperation = "destination-in";
        kctx.imageSmoothingEnabled = true;
        kctx.drawImage(mask, 0, 0, SIZE, SIZE);
        ctx.fillStyle = back;
        ctx.fillRect(0, 0, SIZE, SIZE);
        ctx.drawImage(glow, 0, 0);
        ctx.drawImage(sky, 0, 0);
      }, 50);
    };

    if (img.complete && img.naturalWidth) start();
    else img.addEventListener("load", start, { once: true });
    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      img.removeEventListener("load", start);
    };
  }, [mode, paper]);

  return (
    <canvas
      ref={canvas}
      width={SIZE}
      height={SIZE}
      aria-hidden="true"
      className={`shrink-0 rounded-full ${className}`}
      style={mode === "pixels" ? { imageRendering: "pixelated" } : undefined}
    />
  );
}
