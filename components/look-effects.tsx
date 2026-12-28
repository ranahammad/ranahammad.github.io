"use client";

import { useEffect, useRef } from "react";
import { useLook } from "./look";

/**
 * Optional animated backgrounds per look, drawn behind the content. They stay off for
 * visitors who prefer reduced motion and pause while the tab is hidden.
 */
export function LookEffects() {
  const look = useLook();
  if (look === "matrix") return <CodeRain />;
  if (look === "shonen") return <div aria-hidden="true" className="look-effect look-speedlines" />;
  if (look === "sunset") return <Sunset />;
  if (look === "space") return <BlackHole />;
  if (look === "noir") return <div aria-hidden="true" className="look-effect look-noir-rain" />;
  return null;
}

const GLYPHS = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789";

function CodeRain() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const size = 16;
    let drops: number[] = [];
    const resize = () => {
      el.width = innerWidth;
      el.height = innerHeight;
      drops = Array.from({ length: Math.ceil(el.width / size) }, () => Math.floor((Math.random() * el.height) / size));
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, el.width, el.height);
    };
    resize();
    addEventListener("resize", resize);

    let last = 0;
    let frame = 0;
    const draw = (t: number) => {
      frame = requestAnimationFrame(draw);
      if (document.hidden || t - last < 55) return;
      last = t;
      ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
      ctx.fillRect(0, 0, el.width, el.height);
      ctx.font = `${size}px ui-monospace, monospace`;
      for (let i = 0; i < drops.length; i++) {
        const y = drops[i] * size;
        ctx.fillStyle = Math.random() > 0.96 ? "#d8ffe4" : "#00ff66";
        ctx.fillText(GLYPHS[Math.floor(Math.random() * GLYPHS.length)], i * size, y);
        drops[i] = y > el.height && Math.random() > 0.975 ? 0 : drops[i] + 1;
      }
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvas} aria-hidden="true" className="look-effect look-rain" />;
}

/** The sun setting into a rolling sea, with its glint on the water. */
function Sunset() {
  const wave = (
    <svg viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M0 20 Q 75 6 150 20 T 300 20 T 450 20 T 600 20 T 750 20 T 900 20 T 1050 20 T 1200 20 V40 H0Z"
        fill="rgb(255 170 110 / 0.18)"
      />
    </svg>
  );
  return (
    <div aria-hidden="true" className="look-effect look-sunset">
      <div className="look-sun" />
      <div className="look-sea">
        <div className="look-glint" />
        {wave}
        {wave}
        {wave}
      </div>
    </div>
  );
}

/** A starfield with a black hole and its glowing accretion disc on the horizon. */
function BlackHole() {
  return (
    <div aria-hidden="true" className="look-effect look-space">
      <div className="look-stars" />
      <div className="look-blackhole">
        <span className="look-disc" />
        <span className="look-horizon" />
      </div>
    </div>
  );
}
