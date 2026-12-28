"use client";

import type { CSSProperties } from "react";
import { useLook } from "./look";
import { PhotoAvatar, type PhotoAvatarMode } from "./photo-avatar";

// In these styles the avatar is Rana's own face, redrawn from the portrait.
const fromPhoto: Record<string, PhotoAvatarMode> = { matrix: "glyphs", gaming: "pixels", space: "stars" };

/**
 * The assistant's avatar: an original little helper face that dresses for the current
 * style (a hat in Old West, a visor in Futuristic, a mask in Hero comic…). In Matrix,
 * Gaming and Space it is Rana's face instead, as code glyphs, pixels or stars.
 * `ink` draws the face and `paper` fills the disc, so it can sit on any background.
 */
export function ChatAvatar({ className = "size-9", ink, paper }: { className?: string; ink: string; paper: string }) {
  const look = useLook();
  const mode = fromPhoto[look];
  if (mode) return <PhotoAvatar mode={mode} paper={paper} className={className} />;
  const vars = { "--ca-ink": ink, "--ca-paper": paper } as CSSProperties;
  return (
    <svg viewBox="0 0 40 40" className={`chat-avatar shrink-0 overflow-visible ${className}`} style={vars} aria-hidden="true">
      <circle cx="20" cy="20" r="20" style={paperFill} />
      <Face look={look} />
    </svg>
  );
}

const inkFill: CSSProperties = { fill: "var(--ca-ink)" };
const paperFill: CSSProperties = { fill: "var(--ca-paper)" };
const inkLine: CSSProperties = { fill: "none", stroke: "var(--ca-ink)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
const paperLine: CSSProperties = { ...inkLine, stroke: "var(--ca-paper)" };

/** Round eyes that blink now and then (see .chat-avatar-eyes in globals.css). */
const Eyes = ({ y = 21, r = 2.2, style = inkFill }: { y?: number; r?: number; style?: CSSProperties }) => (
  <g className="chat-avatar-eyes" style={{ transformOrigin: `20px ${y}px` }}>
    <circle cx="14.5" cy={y} r={r} style={style} />
    <circle cx="25.5" cy={y} r={r} style={style} />
  </g>
);
const Smile = ({ y = 27 }: { y?: number }) => <path d={`M15 ${y} Q20 ${y + 3.5} 25 ${y}`} style={inkLine} />;

function Face({ look }: { look: string }) {
  switch (look) {
    case "futuristic": // visor with glowing slits
      return (
        <>
          <rect x="8" y="16.5" width="24" height="8" rx="4" style={inkFill} />
          <rect x="11.5" y="19.4" width="6" height="2.2" rx="1.1" style={paperFill} className="chat-avatar-eyes" />
          <rect x="22.5" y="19.4" width="6" height="2.2" rx="1.1" style={paperFill} className="chat-avatar-eyes" />
          <path d="M16 29h8" style={inkLine} />
          <path d="M20 4.5v4" style={inkLine} />
        </>
      );
    case "shonen": // headband and a determined look
      return (
        <>
          <rect x="3" y="10.5" width="34" height="4.5" style={inkFill} />
          <path d="M35 12.5l4.5-3M35 13.5l4 3.5" style={inkLine} />
          <path d="M11.5 17.5l5.5 1.6M28.5 17.5L23 19.1" style={inkLine} />
          <Eyes y={22} />
          <path d="M15.5 27.5Q20 31 24.5 27.5" style={inkLine} />
        </>
      );
    case "west": // cowboy hat
      return (
        <>
          <path d="M1.5 12.5Q20 19 38.5 12.5Q33 15 20 15.2Q7 15 1.5 12.5Z" style={inkFill} />
          <path d="M11 13.4Q11 2.5 16 2.5Q18 2.5 20 4.5Q22 2.5 24 2.5Q29 2.5 29 13.4Q20 15 11 13.4Z" style={inkFill} />
          <path d="M11.4 11Q20 12.6 28.6 11" style={{ ...paperLine, strokeWidth: 1.4 }} />
          <Eyes y={22.5} />
          <Smile y={28} />
        </>
      );
    case "sunset": // sunglasses
      return (
        <>
          <path d="M8.5 18h23" style={inkLine} />
          <rect x="9.5" y="17.5" width="9" height="6.5" rx="3" style={inkFill} />
          <rect x="21.5" y="17.5" width="9" height="6.5" rx="3" style={inkFill} />
          <path d="M11.5 19.5l2.5-1M23.5 19.5l2.5-1" style={{ ...paperLine, strokeWidth: 1.1 }} />
          <Smile y={28} />
        </>
      );
    case "comic": // hero mask
      return (
        <>
          <path d="M6 17.5Q20 14 34 17.5Q35 22 31 24.5Q25.5 26 20 22.5Q14.5 26 9 24.5Q5 22 6 17.5Z" style={inkFill} />
          <Eyes y={20.6} r={1.9} style={paperFill} />
          <path d="M15 29Q20 32 25 29" style={inkLine} />
          <path d="M34 17.5l4.5-2.5M34 19.5l4.5 1" style={inkLine} />
        </>
      );
    case "noir": // fedora and narrowed eyes
      return (
        <>
          <path d="M3 14.5Q20 10.5 37 14.5Q20 17 3 14.5Z" style={inkFill} />
          <path d="M10.5 13.2Q11 4 20 4Q29 4 29.5 13.2Q20 11.5 10.5 13.2Z" style={inkFill} />
          <path d="M10.8 11.2Q20 9.4 29.2 11.2" style={{ ...paperLine, strokeWidth: 1.5 }} />
          <g className="chat-avatar-eyes">
            <path d="M12 22h5M23 22h5" style={inkLine} />
          </g>
          <path d="M16.5 28.5h7" style={inkLine} />
        </>
      );
    default: // Original: friendly face with an antenna
      return (
        <>
          <path d="M20 4v4.5" style={inkLine} />
          <circle cx="20" cy="3.5" r="2" style={inkFill} />
          <Eyes />
          <Smile />
        </>
      );
  }
}
