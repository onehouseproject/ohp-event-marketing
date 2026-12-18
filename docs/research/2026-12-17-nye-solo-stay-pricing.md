# NYE pricing: launch prices, final-week prices and Stay & Play Solo

Owner decision, 2026-12-17. This memo carries the commercial terms for the New Year's Eve Gala tickets: prices, what each ticket includes, the rules of the offer and the economics behind them. How the page presents them is the builder's call. Where `app/(nye)/event.ts` (including the `PROPOSED_PRICES` prototype on branch `nye-pricing-prototype`) disagrees with this memo, this memo wins.

**Update, later on 2026-12-17 (owner):** VIP bought alone is **$198** at launch, not $199, so a single VIP ticket and the VIP tickets inside Stay & Play for Two cost the same. The page shows each launch price against its full price from Dec 25 (struck through): Stay & Play for Two $842 (two VIP at $296 and a $250 room) to $399, Solo $546 to $299, VIP $296 to $198, general admission $199 to $149. The economics below still use $199 for VIP alone; at $198 that sale keeps $1 less.

**Second update, later on 2026-12-17 (owner):**

- **Solo adds up as VIP $296 plus the $3 room** (owner, round 4, reversing a brief $198 + $101 split), so the page can say the $3 hotel room comes with Stay & Play for two or solo, matching the ads. Solo totals $299 and keeps $164 after the room.
- **Struck prices are full prices.** Each struck price is the offer's parts at full price: $842, $546, $296, $199. They stand even though Stay & Play for Two sells as a package at $549 from Dec 25, because the owner wants the widest gap. The page labels them "full price", never "after Dec 25".
- **Every offer stays on sale after the launch.** That includes Solo, which replaces "solo not sold" below. Solo's package price from Dec 25 is not set yet.
- **The launch ends December 24 at 11:59 PM Central.**
- **Drawing entry.** Buying a ticket enters you automatically, as a convenience. Anyone can enter free without buying. Every auto-entry line on the page says so.

The math and a profit calculator: https://claude.ai/artifact/2pa6B6gDTuuPGP9VLCXuP5

## Why this changed

Ads promise "a hotel room for $3". Singles want it too. Before this decision a single could pair the $3 room with one VIP ticket: $201 paid, about $66 left after the hotel's room charge, which is below the cost of the ad that sold it. The fix:

- Every price on the page becomes a launch price. A higher final-week price, really charged, takes over when the launch ends.
- The $3 room exists only inside a bundle.
- A new bundle for singles prices its VIP ticket at the final-week VIP price.

## Fixed numbers

$399 (Stay & Play for Two) and $3 (the room inside a bundle) appear in the Meta ads. Neither changes during the launch.

## Prices

| Ticket | Launch price | Built as | Final-week price | Saving at launch |
|---|---|---|---|---|
| Stay & Play for Two | $399 | 2 VIP at $198 + room $3 | $549 | $150 |
| Stay & Play Solo (new) | $299 | 1 VIP at $296 + room $3 | Not sold. Bought separately: VIP $296 + Hotel Room $250 = $546 | $247 |
| VIP | $199 | | $296 | $97 |
| General admission | $149 | | $199 | $50 |
| Hotel Room (add-on for ticket holders) | $250 | | $250 | none |

- $198 is the VIP price inside Stay & Play for Two only. A VIP ticket bought alone is $199 at launch. The prototype's proposal to make VIP $198 everywhere is dropped.
- $296 inside Stay & Play Solo is VIP's final-week price, which is what lets the solo room read as $3.
- $549 for Stay & Play after the launch is the price the page and the emails already promise.
- Stay & Play Solo is a launch-only bundle. In the final week a single buys VIP and a Hotel Room separately, or buys Stay & Play for Two.

## What each ticket includes

Unchanged from the existing offer, extended to the new bundle:

- **VIP:** 2 drink tickets (beer, wine, a cocktail or a soft drink), unlimited food, VIP area access, parking, play chips at 2x the GA stack, the midnight toast.
- **General admission:** the event, parking, play chips at 1x, the midnight toast. Food and drinks are pay as you go.
- **Stay & Play for Two:** two VIP admissions (4 drink tickets in all) and one hotel room. Each guest starts with 3x chips.
- **Stay & Play Solo:** one VIP admission (2 drink tickets) and one hotel room. Chips are an open item below.
- **Every hotel room**, in a bundle or bought alone: the night of December 31 at the venue hotel, room tax included, breakfast for two the next morning. Rooms are a mix of king and queen, so it's "a hotel room" with no bed type named.

## Rules of the offer

1. **The $3 room only comes in a bundle:** Stay & Play for Two or Stay & Play Solo. Nothing pairs a $3 room with a single ticket bought alone.
2. **Final-week prices are real.** On the first day after the launch, Givebutter charges $549, $296, $199 and $250 until online sales close at 3 PM on Thursday, December 31. These are the prices the launch prices are compared against.
3. **Stay & Play Solo has a cap** (see open items) so singles don't take hotel rooms that couples would have paid more for.
4. **Orders already placed stand.** A single who paid $201 for one VIP ticket and a $3 room keeps it.
5. **When the launch ends,** every ad that says $399 is paused or rewritten that day.

## Economics

Assumptions: the hotel charges about $135 a room (owner: $130 to $140). Food and drinks per VIP guest ($50), cost per GA guest ($15) and ad cost per sale ($100) are placeholders, not measured. Givebutter fees not counted.

| Sale | Paid | Left after the room | Profit at the placeholders |
|---|---|---|---|
| Stay & Play for Two | $399 | $264 ($132 a guest) | $64 |
| Stay & Play Solo | $299 | $164 | $14 |
| VIP alone | $199 | $199 | $49 |
| GA alone | $149 | $149 | $34 |
| Old leak: 1 VIP + $3 room | $201 | $66 | −$84 |

- **Solo break-even** = room + one VIP guest + ad cost per sale ($285 at the placeholders). $299 clears it as long as food plus ads for one guest stay under $164.
- **Cannibalization:** a buyer who would have bought VIP alone and takes the solo bundle instead leaves $35 less after the room. The bundle pays off through singles who weren't going to buy VIP alone.
- **Per hotel room:** a couple's room keeps $264, a single's $164. That gap is the reason for the solo cap.
- **Why not $249 or $252:** $252 keeps $117 after the room and loses about $33 per sale at the placeholders. It's only worth it if the hotel block is paid for whether rooms sell or not.

## How prices are stated

Pricing constraints the page has to respect, whatever it looks like:

- Name the higher prices for when they start ("from Dec 25" or whatever the start date is). Avoid "regular" or "was": these tickets have sold at $199 and $149 for weeks, so a "regular" or "was" price claims a past price that never existed.
- If the solo bundle says "$3 room", it also says the VIP ticket inside it is priced at $296, VIP's final-week price. Counsel should review that wording before launch.

## Open items for the owner

- **When the launch ends.** The owner said on 2026-12-17 that launch prices "expire by Dec 24". The live page says "through December 25" (`LAUNCH_LINE`, `LAUNCH_LIMIT_NOTE`), and the emails tie $549 to the end of the launch. Ending before December 25 cuts a published deadline short. Pick the last launch day. Final-week prices start the next day.
- **Solo cap:** suggested 15 rooms. Also decide whether the 50-package launch limit still applies to Stay & Play for Two and whether solo rooms count toward it.
- **Solo chips:** 3x (a Stay & Play guest) or 2x (a VIP).
- **Hotel room block:** how many rooms, and whether you pay for unsold ones. That fact could reopen the $299 choice.
- **Measured costs:** ad cost per sale from Meta, and the hotel's food and drink charge per VIP guest. Both replace placeholders above.

## Outside the page (owner)

- **Givebutter:** add a Stay & Play Solo ticket (1 VIP + room) at $299 with its cap. Keep the $3 room inside the two bundles only. Schedule the final-week price change. End Stay & Play Solo when the launch ends.
- **Meta ads:** no change during the launch. On the last launch day, schedule the $399 ads to stop.
