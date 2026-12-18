"use client";

import { createContext, type ReactNode, useContext } from "react";
import { DEFAULT_VARIANTS, type Variants } from "./variants";

// PROTOTYPE. The same variants as `getVariants()`, for client components.

const VariantContext = createContext<Variants>(DEFAULT_VARIANTS);

export function VariantProvider({ variants, children }: { variants: Variants; children: ReactNode }) {
  return <VariantContext.Provider value={variants}>{children}</VariantContext.Provider>;
}

export function useVariants(): Variants {
  return useContext(VariantContext);
}
