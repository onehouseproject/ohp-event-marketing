"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { DIMENSION_KEYS, DIMENSIONS, type Dimension, type Option, optionCount, parseVariants } from "./variants";
import s from "./PrototypeBar.module.css";

// PROTOTYPE. The floating switcher: one row per question, arrows to cycle its five options.
// Keyboard: ↑ ↓ pick the question, ← → cycle its options. Hidden on the production site, so a
// stray merge can't show it to buyers; it shows in development and on Vercel previews.

const HIDDEN = process.env.NEXT_PUBLIC_VERCEL_ENV === "production";

export function PrototypeBar() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const variants = parseVariants(Object.fromEntries(params.entries()));
  const [active, setActive] = useState<Dimension>(DIMENSION_KEYS[0] ?? "");
  const [open, setOpen] = useState(true);

  const go = useCallback(
    (dim: Dimension, step: 1 | -1) => {
      const n = optionCount(dim);
      const next = (((variants[dim] - 1 + step + n) % n) + 1) as Option;
      const query = new URLSearchParams(params.toString());
      query.set(dim, String(next));
      for (const key of DIMENSION_KEYS) if (!query.has(key)) query.set(key, String(variants[key]));
      router.replace(`${pathname}?${query.toString()}`, { scroll: false });
    },
    [params, pathname, router, variants],
  );

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const i = DIMENSION_KEYS.indexOf(active);
      if (event.key === "ArrowLeft") go(active, -1);
      else if (event.key === "ArrowRight") go(active, 1);
      else if (event.key === "ArrowUp") setActive(DIMENSION_KEYS[(i + DIMENSION_KEYS.length - 1) % DIMENSION_KEYS.length]);
      else if (event.key === "ArrowDown") setActive(DIMENSION_KEYS[(i + 1) % DIMENSION_KEYS.length]);
      else return;
      event.preventDefault();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, go]);

  if (HIDDEN || DIMENSION_KEYS.length === 0) return null;

  return (
    <div className={s.bar} role="region" aria-label="Prototype options">
      <button type="button" className={s.toggle} onClick={() => setOpen(!open)} aria-expanded={open}>
        Prototype {open ? "▾" : "▴"}
      </button>
      {open ? (
        <ul className={s.rows}>
          {DIMENSION_KEYS.map((dim) => (
            <li key={dim} className={dim === active ? s.active : ""}>
              <button type="button" className={s.dim} onClick={() => setActive(dim)}>
                {DIMENSIONS[dim].label}
              </button>
              <button
                type="button"
                className={s.arrow}
                aria-label={`Previous ${DIMENSIONS[dim].label} option`}
                onClick={() => {
                  setActive(dim);
                  go(dim, -1);
                }}
              >
                ←
              </button>
              <span className={s.value}>
                <b>{variants[dim]}</b> {DIMENSIONS[dim].options[variants[dim] - 1]}
              </span>
              <button
                type="button"
                className={s.arrow}
                aria-label={`Next ${DIMENSIONS[dim].label} option`}
                onClick={() => {
                  setActive(dim);
                  go(dim, 1);
                }}
              >
                →
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
