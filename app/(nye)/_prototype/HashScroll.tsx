"use client";

import { useEffect } from "react";

// PROTOTYPE. The page body renders inside the Suspense boundary that reads the option params,
// so the browser looks for `#win` before the section exists. This scrolls to it once it does.
// Not needed once the prototype is folded in and the page is static again.
export function HashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);
  return null;
}
