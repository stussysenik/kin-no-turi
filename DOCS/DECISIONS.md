# Decisions

Every non-trivial decision, with status, holder, and Claude's confidence. **Only the owner
promotes to `agreed`.** A veto flips a row to `contested` and reverts dependent artifact
text the same turn.

Status: `proposed` · `contested` · `agreed`. A recommendation is not a decision.

Related: [[KINNOTORI]] states what these decide about · [[READINGS]] is the evidence ·
[[FACTORY]] is why the ledger exists.

---

### D1 — SvelteKit + `adapter-static`, Tauri 2 later

**status** proposed · **holder** owner · **confidence** 0.9 · **date** 2026-08-02

The stack moved twice inside the first session: vanilla Vite MPA → Astro → SvelteKit
static. The owner's third instruction, "cross-platform first", is what closed it — that
phrase selects the toolchain with a working native shell, not the one with the nicest SSG
story.

Checked before committing: `nativesvelte` is not a package. The two nearest things are
**Svelte Native** (NativeScript, dormant, and it renders *native widgets*, which makes a
WebGL hero structurally impossible) and **Svelte NodeGui** (Qt, desktop only). What
actually delivers Svelte plus cross-platform native today is SvelteKit static output
wrapped in **Tauri 2** — one artifact, shells for macOS, iOS, Android, Windows.

Astro was the right *behaviour* and the wrong *tool* for this constraint: its islands
belong to whichever framework you pick, so a Tauri future would carry Astro's build plus
Svelte's runtime instead of one of them.

**Cost of reversal**: low today, high after wave 3. Nothing in `src/` knows what it is
running inside; the adapter is the only line that changes.

---

### D2 — UnoCSS with `shortcuts: {}`, permanently

**status** proposed · **holder** owner · **confidence** 0.85 · **date** 2026-08-02

Tachyons ideology at 100% means the class list in the markup *is* the design. A shortcut
(`btn`, `card`) is a component wearing a class's clothes, and the moment one exists the
design stops living in the markup and starts living in the config — the exact indirection
Tachyons removes. `verify.sh` greps for a non-empty `shortcuts` block and for `@apply`.

**The argument against, stated**: long class lists are harder to read than a named
component, and a design system with no names is a design system nobody can discuss. The
counter is that the names live in `uno.config.js`'s *theme* — `sumi`, `kin`, `pill`, the
lattice steps — so there is a vocabulary; it is just a vocabulary of values rather than of
compositions.

---

### D3 — Hand-written WebGL2, no library

**status** proposed · **holder** owner · **confidence** 0.9 · **date** 2026-08-02

Three.js is ~600KB to draw one full-screen triangle. There is no scene, no camera, no
material system, and no geometry — the screen *is* the geometry and everything that moves
moves inside the fragment shader. The whole renderer is 220 lines including the degrade
path and the frame measurement.

**Cost of reversal**: low. `mountBroth` is one function behind one component.

---

### D4 — Gold is the accent, and it is rationed

**status** proposed · **holder** owner · **confidence** 0.7 · **date** 2026-08-02

金の鳥 is *golden bird*. The live site spends no gold. Here it is the only accent, it
marks state, and it appears once per surface — the kitchen's open span, a price, the crest
of fat on the broth.

**This is the decision the rest hangs from.** Lowest confidence on the board because it is
a brand call and brand is the owner's, not Claude's. If vetoed, the palette collapses to
two neutrals plus the transcribed seal red, and every surface changes — the calendar chart
loses its only colour, the menu prices go to `ink`, and the shader's gold film comes out.

**Cost of reversal**: one token value plus roughly nine class swaps. Cheap in code,
total in effect.

---

### D5 — Two authored modes, not one and an inversion

**status** proposed · **holder** owner · **confidence** 0.8 · **date** 2026-08-02

`[data-theme]` reassigns nine names. Day is not Night inverted: ink drops to a green-black
so the page keeps its temperature, gold darkens to hold 4.5:1 on paper, and the hairline
weakens because a rule that is one device pixel on a dark ground reads as two on a light
one. Gated — every token declared for one mode must have a value in the other.

**Open question**: which is the default for a first-time arrival at lunchtime? Currently
the OS preference decides, and `localStorage` holds the *chosen* mode rather than the
resolved one, so a visitor who never touches the control keeps tracking their system.

---

### D6 — The frame-time readout stays on the surface

**status** proposed · **holder** owner · **confidence** 0.55 · **date** 2026-08-02

The canvas prints its median frame time in a 24px corner chip. A restaurant owner being
shown a redesign has no way to judge "GPU bound"; a number reading 8.2ms while the surface
moves under their cursor is the same claim, checkable.

**Lowest confidence after D4, and for the opposite reason** — this is not a brand call, it
is a taste call about whether instrumentation belongs on a customer-facing page at all.
The argument against is strong: a diner does not care, and a number they cannot interpret
is chrome spending 10% of the surface on nothing. The argument for is that this build is a
*pitch* before it is a restaurant page, and the pitch's whole claim is craft.

If vetoed, it moves behind a devtools-only affordance and the `frame` gate reads
`globalThis.__kinFrame` directly, which it already does.

---

## Open questions

**Q1** — Is `/calendar` the right analogue to Strangeways' page, or is it a week chart
wearing a calendar's name? Closed by: the shop saying whether they run dated events.
Held by the owner. Filed CONTENT.

**Q2** — Should `/order` link out to Square, or should the menu carry an add-to-cart of
its own? Today it links out, because swapping a working checkout for an unproven one is
not a thing a pitch gets to do. Closed by: a decision about whether this replaces their
Square account or sits in front of it.

**Q3** — Does the Alpharetta counter get its own routes (`/visit/alpharetta`) or a second
column on `/visit`? Unanswerable until its hours exist. Filed CONTENT.
