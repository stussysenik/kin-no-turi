# face — tasks

The ledger. The checkboxes are the only record of progress; nothing about status is
written in prose anywhere in this repository.

---

## 1. The vocabulary

- [x] 1.1 `src/styles/tokens.css` — nine names, two authored modes, the four base rules.
      **Proof**: `modes` gate, 11 tokens declared under night, all 11 present under day.
- [x] 1.2 `uno.config.js` — theme maps every colour class to a custom property, never a
      literal. **Proof**: `vocab` gate, 0 literals in `src/`.
- [x] 1.3 The 8px lattice as the `spacing` block, 15 steps. **Proof**: `lattice` gate.
- [x] 1.4 Two type registers, 11/12/14 and 20/28/40/64/96, no 16px. **Proof**: `scale`
      gate, 8 sizes on the declared scale.
- [x] 1.5 `shortcuts: {}` and no `@apply`. **Proof**: `atomic` gate.
- [ ] 1.6 Self-host both families, subset from the data files as the corpus. Filed ASSET
      (licences) and wave 2 task 2 (the work). **Not started.**

## 2. The shell

- [x] 2.1 `src/app.html` — mode resolved synchronously in the head, before first paint.
- [x] 2.2 `+layout.js` — `prerender = true`, `trailingSlash = 'always'`, so a route is a
      directory and needs no rewrite rule on a static host.
- [x] 2.3 `+layout.svelte` — reset → uno → tokens, in that order. Reversed, the reset
      flattens the type stack and the page renders in Times.
- [x] 2.4 `Nav.svelte` — 48px bar, mark as home, five routes, mode control, one command.
- [x] 2.5 `Foot.svelte` — the Strangeways band ([[READINGS]] R1) with hours added.

## 3. The six surfaces

- [x] 3.1 `/` — one-pager, 60/30/10 stated in its own doc-comment.
- [x] 3.2 `/menu` — every transcribed section, jump index, zero-row sections named.
- [x] 3.3 `/calendar` — the week derived from `hours`, the kitchen drawn as the gold span,
      a zero-row Dates table with its columns standing.
- [x] 3.4 `/visit` — address at editorial size, hours, contact, the unverified counter
      marked as unverified on the surface.
- [x] 3.5 `/order` — a two-way fork, both forks to Square.
- [x] 3.6 `/gift` — seven cards visible at once, replacing a one-at-a-time carousel.
- [ ] 3.7 A print stylesheet for `/menu`. Wave 2 task 3. **Not started.**

## 4. The centrepiece

- [x] 4.1 `broth.vert` — fullscreen triangle from `gl_VertexID`, no buffer, no attribute.
- [x] 4.2 `broth.frag` — domain-warped fBm, twice; pointer ring with exponential decay;
      gold film on the crests; one device-pixel of grain.
- [x] 4.3 `broth.js` — degrade twice, stop off-screen, honour reduced motion, cap DPR at
      2, re-read the palette on a mode change, publish the median frame time.
- [x] 4.4 `Broth.svelte` — the canvas, the optional video, the state chip.
- [ ] 4.5 The `frame` gate — a headless measure of `globalThis.__kinFrame` against 16.6ms.
      Wave 2 task 1. **Recorded NOT MEASURED, not assumed passing.**

## 5. The mark

- [x] 5.1 `Seal.svelte` — hand-typed on a 48-unit grid, `pathLength="100"` so the stagger
      survives an edit, drawn in the order a bowl is made.
- [ ] 5.2 Re-time the stagger for hero sizes. `pathLength` normalises length, not
      perceived speed, so at 96px the strokes finish out of order. Wave 3 task 1.

## 6. The gates

- [x] 6.1 `tasks/gate.mjs` — nine checks, each carrying its own `Red by:` line.
- [x] 6.2 `verify.sh` — builds first, then measures the build. A stale `build/` reports
      yesterday's tree as today's state.
- [x] 6.3 The NOT PROVEN roster prints on every run.
- [x] 6.4 Three gates falsified and repaired before any surface was touched. Written up as
      [[lessons]] L1–L4; the corollary is L5.

---

## Findings

**F1 — every gate that fired first was wrong.** Three of nine. Reading prose as code
(L1); enforcing a law it was not written to enforce (L2); a regex that could not match the
tag it was aimed at (L3), with a whitespace-keyed extractor underneath it (L4). All three
fixed in the gate, never in the surface.

**F2 — exactly one real surface defect reached a gate.** `/order` put the 33-character
street address in a chrome label and the shop's 46-character kitchen sentence inside
`data-chrome`. The address moved to `/visit` at editorial size; the sentence dropped
`data-chrome` and became 12px body. Both are the gate working as intended.

**F3 — the page is complete with no video.** The shader draws its own field, so the ASSET
sitting gates an improvement rather than a hole. This was a design constraint, not a
happy accident: a hero that needs an asset the client has not sent is a hero that demos
as a grey box.

**F4 — 57.1KB gzipped, six pages, 352KB on disk.** Against a 90KB ceiling. 32.9KB of room
remains, and self-hosted subsetted type is what it is reserved for.
