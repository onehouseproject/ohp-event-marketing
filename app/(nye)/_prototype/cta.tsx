// PROTOTYPE. Button labels, locked in round 3 (owner, 2026-12-17): "Claim your night" for the
// Stay & Play offers, with the offer picked above the button, so the label holds whichever one
// is chosen. Single tickets and the room say what they are. Rounds 1 and 2's label options are
// saved in tmp/.

export type CtaOffer = "stayAndPlay" | "solo" | "vip" | "ga" | "room";

type Label = { long: string; short: string };

export const CTA: Record<CtaOffer, Label> = {
  stayAndPlay: { long: "Claim your night", short: "Claim your night" },
  solo: { long: "Claim your night", short: "Claim your night" },
  vip: { long: "Claim your VIP ticket", short: "Claim VIP ticket" },
  ga: { long: "Claim your ticket", short: "Claim ticket" },
  room: { long: "Claim your room", short: "Claim your room" },
};

/** The label for a booking button. */
export function CtaLabel({ offer, size = "long" }: { offer: CtaOffer; size?: "long" | "short" }) {
  return <>{CTA[offer][size]}</>;
}
