"use client";

import { useEffect, type RefObject } from "react";

/**
 * Behaviour for menus built on <details>: close on Escape (returning focus to the
 * button), on a click outside and when focus leaves; keep the list on screen by
 * opening towards the other side when it would overflow.
 */
export function useDetailsMenu(ref: RefObject<HTMLDetailsElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const close = (focus: boolean) => {
      if (!el.open) return;
      el.open = false;
      if (focus) el.querySelector("summary")?.focus();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close(true);
    const onPointer = (e: PointerEvent) => !el.contains(e.target as Node) && close(false);
    const onToggle = () => {
      const list = el.querySelector("ul");
      if (!el.open || !list) return;
      list.style.left = list.style.right = "";
      const box = list.getBoundingClientRect();
      if (box.right > window.innerWidth - 8) Object.assign(list.style, { left: "auto", right: "0" });
      else if (box.left < 8) Object.assign(list.style, { left: "0", right: "auto" });
    };
    const onFocusOut = (e: FocusEvent) => {
      if (e.relatedTarget && !el.contains(e.relatedTarget as Node)) close(false);
    };
    el.addEventListener("toggle", onToggle);
    el.addEventListener("focusout", onFocusOut);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      el.removeEventListener("toggle", onToggle);
      el.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [ref]);
}
