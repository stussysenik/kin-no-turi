# face — the design system and the six surfaces

## Why

Kin No Tori's live site is a Square template. It works as a transaction and fails as a
first impression: the menu sits behind a delivery-address dialog, the nav answers three
transactional questions before it answers "what is this", and the shop's own name — 金の鳥,
golden bird — is never once reflected in the palette.

A redesign pitch has to win on the first screen or it does not get a second meeting. That
means the artifact *is* the argument: it has to be visibly denser, visibly faster, and
visibly hand-made, against a template that is none of those.

## What changes

One closed design vocabulary and six prerendered routes that spend it.

- **Nine tokens, two authored modes.** `[data-theme]` reassigns every name; neither mode
  is a filter over the other. Gated: a token declared for one mode must have a value in
  the other.
- **The 8px lattice, closed.** Every space, gap, row and control height is a lattice
  multiple or the 4px hairline half-step. Gated by number.
- **Two type registers with nothing between them.** 11/12/14 chrome in a gothic,
  20/28/40/64/96 editorial in a mincho. No 16px.
- **Tachyons at 100%.** `shortcuts: {}`, permanently, gated by grep. The class list in the
  markup is the design.
- **Six routes as directories.** `/`, `/menu`, `/calendar`, `/visit`, `/order`, `/gift` —
  each a real `index.html`, each readable with JavaScript off.
- **One WebGL2 centrepiece** that degrades twice (no WebGL2 → plain video; no video →
  procedural field) and publishes its own frame time.
- **One hand-drawn SVG mark** that draws itself, on the same lattice, at every size.

## What does not change

Their payment rail. `/order` and `/gift` point at the shop's existing Square endpoints.
Swapping a working checkout for an unproven one is not a thing a pitch gets to do.

Their words. Every price, dish, hour and address is transcribed and cites its screenshot.
Descriptions the shop's own surface truncates stay truncated — completing someone else's
sentence about their own food is inventing it.

## Decisions this rests on

[[DECISIONS]] D1 (SvelteKit static), D2 (`shortcuts: {}`), D3 (hand-written WebGL2),
D4 (gold as the accent — **the one the rest hangs from**), D5 (two authored modes),
D6 (the frame readout on the surface). All six are `proposed`.

## Evidence

[[READINGS]] R1 (Strangeways' calendar as a *place*), R2 (the eleven kinnotori.com
captures), R5 (the 30-minute rule as a state rather than a sentence). R3 and R4 carry
explicit NOT READ caveats and no requirement below cites them.
