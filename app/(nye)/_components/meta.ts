import type { TicketPlacement } from "./givebutter";

// The Meta Pixel events our own code may send: TicketClick and DrawingEntry. Givebutter's widget
// sends the checkout events (AddToCart, InitiateCheckout, Purchase) itself, so none of them belong
// here. Drawing entries are a custom event, not the standard Lead, so a ticket campaign can never
// optimize toward people who only want the free drawing.
export type MetaEvent = { name: "TicketClick"; params: { placement: TicketPlacement } };

/** Sends a custom event to the Meta Pixel. Does nothing when the Pixel is not loaded. */
export function trackMeta(event: MetaEvent) {
  try {
    window.fbq?.("trackCustom", event.name, event.params);
  } catch {
    // Tracking must never break a ticket click.
  }
}

/**
 * Sends the custom `DrawingEntry` event for one new drawing entry, with a unique ID.
 * Does nothing when the Pixel is not loaded.
 */
export function trackDrawingEntry(eventId: string) {
  try {
    window.fbq?.("trackCustom", "DrawingEntry", {}, { eventID: eventId });
  } catch {
    // Tracking must never break the form.
  }
}
