# 0001: The NYE page renders one version of each section

Date: 2026-12-18. Status: accepted.

## Context

The /nye page was redesigned in ten prototype rounds and a final review (2026-12-17 to 2026-12-18). Each round put several versions of a section on the live route, switched by URL params and a floating bar, in `app/(nye)/_prototype/`. The owner picked one version per section, and the page shipped that way in PR #38 (merge commit 8bf4c3a) with every switch locked.

## Decision

Each section renders only the picked version, from `app/(nye)/_components/`. The page reads no URL params, so Next.js prerenders /nye as a static page. The versions that lost, the switcher and the old components they replaced are deleted.

## Where the other versions are

- Git history: commit 4ea7d76, on branch `nye-pricing-prototype`, holds every version and the switcher.
- `tmp/nye-prototype-round-1/` to `round-11/` in the main checkout (outside git): each round's starting state as a patch and an archive.
- The comments in each component name the round it was picked in, so `round N pick` leads back to those folders.

## Consequences

A new design question on this page starts a new prototype from the current components; the old switcher is in history if its shape helps.
