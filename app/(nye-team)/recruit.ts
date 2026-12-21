// Facts the two recruitment pages, their signup routes and their emails share.
// The ticket prices themselves live in app/(nye)/event.ts.

import { GIVEBUTTER } from "../(nye)/event.ts";

/** Where buyers land. Links carry UTM tags that Givebutter stores on each order. */
export const GALA_URL = "https://events.onehouseproject.com/nye";

/**
 * Online ticket sales close at 3 PM CT on Thursday, December 31 (owner, 2026-11-17). Partner
 * codes stop working then, and both signup forms close.
 */
export const SALES_CLOSE = "2026-12-31T15:00:00-06:00";

export const GIVEBUTTER_CAMPAIGN_CODE = GIVEBUTTER.campaignCode;

/** The community partner offer (owner, 2026-12-20; Partners C). */
export const PARTNER = {
  /** Givebutter takes a fixed code off each ticket or bundle, so two tickets save $50. */
  discount: {
    amount: 25,
    /**
     * Givebutter item IDs, read from the campaign page on 2026-12-21: General Ticket, VIP Ticket,
     * Stay & Play for One and Stay & Play for Two. The Hotel Room alone (2543306) is left out:
     * room-only purchases aren't sales.
     */
    items: ["2543302", "2543305", "2629911", "2543857"],
    expiresAt: new Date(SALES_CLOSE).toISOString(),
  },
  cashPerSale: 20,
  /** The free-ticket ladder. Each step replaces the one before. */
  ladder: [
    { sales: 3, reward: "General admission" },
    { sales: 5, reward: "VIP" },
    { sales: 10, reward: "two VIP tickets" },
    { sales: 15, reward: "Stay & Play for Two" },
  ],
  source: "NYE partner signup",
  linkSource: "partner",
  tags: {
    /** Written once the staff email is sent, so a retry after a failure still notifies staff. */
    signup: "nye-2026-partner-signup",
    rewardCash: "nye-2026-partner-reward-cash",
    rewardTickets: "nye-2026-partner-reward-tickets",
    /** Followed by the code, lowercased: a repeat signup gets this code back. */
    codePrefix: "nye-2026-partner-code-",
  },
} as const;

/** The phone sales team (owner, 2026-12-20; Phone Sales A). */
export const PHONE_TEAM = {
  followUp: "Erin Barnes will text you within 24 hours.",
  source: "NYE phone team signup",
  linkSource: "phone-team",
  tags: {
    signup: "nye-2026-phone-team-signup",
    /** Followed by the caller's link ID: a repeat signup gets the same link back. */
    linkPrefix: "nye-2026-caller-",
  },
} as const;

/** Signup emails come from here. Replies go to the staff addresses in SIGNUP_NOTIFY_TO. */
export const EMAIL_FROM = "One House Project <events@onehouseproject.com>";

/** A buyer link that credits `id` (a partner code or a caller ID) through Givebutter's UTM capture. */
export function trackedLink(source: string, id: string): string {
  const query = new URLSearchParams({ utm_source: source, utm_content: id });
  return `${GALA_URL}?${query}`;
}
