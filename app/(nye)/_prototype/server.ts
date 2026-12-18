import "server-only";
import { cache } from "react";
import { DEFAULT_VARIANTS, type Variants } from "./variants";

// PROTOTYPE. The variants for this request, set once by the page and read by any server
// component under it, so they need no prop threading. Client components use `useVariants()`.

const store = cache((): { variants: Variants } => ({ variants: { ...DEFAULT_VARIANTS } }));

export function setVariants(variants: Variants) {
  store().variants = variants;
}

export function getVariants(): Variants {
  return store().variants;
}
