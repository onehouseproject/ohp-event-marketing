"use client";

// PROTOTYPE, round 2. Whether the visitor has scrolled past the first booking button, and
// whether any booking button (`[data-book]`) is on screen now. The sticky booking bar and the
// merged countdown bar use it so a view never has two primary buttons. It re-reads the buttons
// whenever the prototype options change, since a switch can replace them.

import { useEffect, useRef, useState } from "react";
import { useVariants } from "../VariantContext";

export function useBookVisibility() {
  const variants = useVariants();
  const key = JSON.stringify(variants);
  const [passed, setPassed] = useState(false);
  const [otherVisible, setOtherVisible] = useState(true);

  // Round 8: read the live buttons on every scroll frame instead of observing a list taken once,
  // so a button that a switch (or a hot reload) replaces is never measured detached.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const buttons = Array.from(document.querySelectorAll("[data-book]"));
      const h = window.innerHeight;
      setPassed((buttons[0]?.getBoundingClientRect().bottom ?? 0) < 0);
      setOtherVisible(
        buttons.some((b) => {
          const r = b.getBoundingClientRect();
          return r.width > 0 && r.bottom > 0 && r.top < h;
        }),
      );
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [key]);

  return { passed, otherVisible };
}

/**
 * Publishes an element's height as `--countdown-h` on <html>, so the booking bar (and anything
 * else fixed to the top) can sit below the countdown. Cleared when the element goes.
 */
export function usePublishHeight<T extends HTMLElement>(active = true) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    const root = document.documentElement;
    if (!el || !active) {
      root.style.removeProperty("--countdown-h");
      return;
    }
    const update = () => root.style.setProperty("--countdown-h", `${el.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--countdown-h");
    };
  }, [active]);
  return ref;
}
