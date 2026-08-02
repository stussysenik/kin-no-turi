# face — specification

Self-contained. Implementable by a session that never saw the originating conversation.
Ambiguity here is a bug here, never a patch in code.

---

## Requirement: the colour vocabulary is closed and mode-aware

Colour SHALL be declared only in `src/styles/tokens.css`, as CSS custom properties. Every
atomic colour class SHALL resolve to one of those properties rather than to a literal.

**Scenario: a literal appears in a component**
Given a `.svelte` or `.js` file under `src/` containing `#RRGGBB`, `rgb(`, or `hsl(`
outside a comment, when the `vocab` gate runs, then it SHALL fail and name the file.

**Scenario: a mode is incomplete**
Given a custom property declared under `[data-theme='night']`, when the `modes` gate runs,
then a declaration of the same name SHALL exist under `[data-theme='day']`, and the gate
SHALL fail naming any that do not.

**Scenario: the mode resolves before first paint**
Given a visitor with a stored mode, when the document head is parsed, then
`document.documentElement.dataset.theme` SHALL already carry that mode, so no painted
frame shows the other one.

---

## Requirement: spacing is on an 8px lattice

Every value in the theme's `spacing` block SHALL be a multiple of 8px, or 4px (the
hairline half-step), or 0.

**Scenario: an off-lattice space**
Given a spacing step of 20px, when the `lattice` gate runs, then it SHALL fail and print
the number.

**Scenario: a scale the lattice does not govern**
Given the type scale and the radius scale, when the `lattice` gate runs, then it SHALL NOT
consider them — they are governed by `scale`, which asserts type against
11/12/14/20/28/40/64/96 and radii at 6px or below, with `pill` (999px, a circle) as the
one named exception.

---

## Requirement: the class list in the markup is the design

**Scenario: a shortcut is added**
Given a non-empty `shortcuts` block in `uno.config.js`, when the `atomic` gate runs, then
it SHALL fail.

**Scenario: `@apply` is used**
Given `@apply` in any file under `src/`, when the `atomic` gate runs, then it SHALL fail
and name the file.

Hand-written CSS is permitted only for: `@font-face`, the token block, keyframes, and the
four base rules in `tokens.css`. That list is closed.

---

## Requirement: every route is a directory of HTML

**Scenario: a route in the map has no page**
Given an entry in `routes` in `src/lib/data/shop.js`, when the `routes` gate runs, then
`build/<href>/index.html` SHALL exist, and the gate SHALL fail naming any that does not.

**Scenario: JavaScript is off**
Given a visitor with scripting disabled, when they open `/menu/`, then every section,
item, description and price SHALL be present in the served HTML.

---

## Requirement: a chrome string is a noun, a value, or a ≤2-word command

Chrome elements SHALL carry `data-chrome`. Their rendered text SHALL NOT exceed 32
characters.

**Scenario: a sentence in a chrome slot**
Given a `[data-chrome]` element whose rendered text exceeds 32 characters, when the
`voice` gate runs against the **built HTML**, then it SHALL fail and quote the string.

**Scenario: the shop's own copy**
Given a sentence transcribed from the shop, then it is exempt from the neutral-voice rule
— their voice is theirs — but it SHALL NOT be marked `data-chrome`, because the density
rule still applies to chrome. It renders as body text.

---

## Requirement: nothing on the page is invented

Every price, dish, hour and address SHALL be transcribed from a shop-controlled surface,
and its record SHALL cite the capture it came from.

**Scenario: a fact nobody verified**
Given a record whose accuracy is unconfirmed, then it SHALL carry `verified: false`, SHALL
render, and SHALL be visibly marked on the surface that renders it.

**Scenario: a whole section is missing**
Given a menu section with no source, then it SHALL be declared by name with a zero item
count and SHALL render as a named row with zero rows — never omitted, and never filled
with a sentence about the future.

---

## Requirement: the centrepiece degrades twice and measures itself

**Scenario: no WebGL2**
Given a browser without a WebGL2 context, when the canvas mounts, then the canvas SHALL
hide itself and any `<video>` beneath it SHALL remain playing.

**Scenario: no video asset**
Given no `src`, when the shader runs, then it SHALL render its own field and the page
SHALL be complete.

**Scenario: off screen**
Given the canvas has left the viewport, then the render loop SHALL stop — not throttle.

**Scenario: reduced motion**
Given `prefers-reduced-motion: reduce`, then exactly one frame SHALL be drawn and the loop
SHALL never start.

**Scenario: the budget**
Given 120 rendered frames, then the median frame duration SHALL be published on
`globalThis.__kinFrame`, and the `frame` gate SHALL fail above 16.6ms.

---

## Requirement: the bundle is lighter than what it replaces

**Scenario: the ceiling**
Given the production build, when the `weight` gate runs, then total gzipped JS and CSS
SHALL be at or under 90KB, and the gate SHALL print the measured figure.

---

## Requirement: gates print what they did not prove

**Scenario: an unproven claim**
Given a claim no check covers — the frame budget with no headless browser, the face, the
accuracy of a transcription — then the gate run SHALL print it under NOT PROVEN.

**Scenario: the face**
No visual gate SHALL be marked passed by any agent, under any circumstance.
