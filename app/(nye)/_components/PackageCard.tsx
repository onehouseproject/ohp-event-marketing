import { MathRider } from "../_prototype/math";
import { getVariants } from "../_prototype/server";

/**
 * The package rider in the run of show, with its button. `compact` is the rail's version.
 * PROTOTYPE (2026-12-17, round 3): the `math` option picks one of five shapes in
 * _prototype/math/; fold the winner back in here.
 */
export function PackageCard({ compact = false }: { compact?: boolean }) {
  return <MathRider option={getVariants().math} compact={compact} />;
}
