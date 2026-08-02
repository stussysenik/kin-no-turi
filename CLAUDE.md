# Kin no Tori — Working Agreement

The law: what must be true. `DOCS/FACTORY.md` is the mechanism: how the law is
executed and verified. Where they disagree, this file wins and FACTORY.md is the bug.

## Session Start (mandatory)

- **Read `DOCS/KINNOTORI.mdx` first** — the single live source of truth: what this is,
  the brand system, the route map, the roadmap, the open gates. Direction already given
  lives there; never make the owner re-say it.
- Then `tasks/state.json` (where the build stands), `tasks/lessons.md` (corrections
  already paid for), `DOCS/DECISIONS.md` (statuses) before proposing anything.
- Then the one change directory in play under `openspec/changes/`. Nothing else until
  the unit demands it.

## What This Is

A redesign pitch. Kin No Tori Ramen Bar runs a Square-hosted site today; this is the
artisan replacement, built to be shown beside it and win. It ships as a static site —
vanilla ES modules, UnoCSS, one WebGL2 canvas, zero runtime framework — because the
craft argument only holds if the artifact is the argument.

**Their content, our structure.** Every string on these pages is either transcribed from
the live site or written by hand for this one. No lorem, no invented dishes, no invented
prices. A price nobody verified is a lie a restaurant has to answer for.

**Two modes, both first-class.** `data-theme="night"` and `data-theme="day"`. Night is
the shop after dark and the default; day is the lunch rush. Neither is a filter over the
other — both are authored, both are gated.

## Face Law — the design does the talking

Target class: Figma, Framer, Linear, Resolve, Xcode. Held beside those, a screenshot
that reads as a web page, a template, or a demo has failed regardless of green gates.

- **Neutral voice.** A chrome string is a **noun** (what a thing is), a **value** (what
  is true now), or a **command** (imperative, ≤2 words). No second person, no roadmap
  state, no apology, no exclamation. The one exemption is *quoted shop copy* — their
  voice is theirs, transcribed verbatim, and is never edited to fit this rule.
- **The lattice is 8px and it is closed.** Every margin, padding, gap, row height and
  control height is a multiple of 8, or 4 where a hairline demands it. A value off the
  lattice is a defect the gate names by number.
- **Density is the signal.** 11/12/14px chrome type, 24px rows and controls, 8px
  gutters, 1px hairlines (0.5px at 2×), 2–6px radii. Editorial sizes belong to the
  bowl copy, never to the chrome. One radius exception, named: `pill` (999px) for a
  circle — a status dot clamped to 6px is a squircle nobody asked for.
- **Proportion before enumeration.** 60/30/10 — 60 the work (the bowl, the video, the
  menu), 30 the controls that move through it, 10 the state. A surface that deviates
  states its ratio in its own doc-comment; it does not improvise one.
- **Monochrome carries it, colour marks state.** The palette is two neutrals and three
  brand values. Gold is the accent and it is rationed — see `--kin-gold` in
  `src/styles/tokens.css`; a surface that uses gold twice has used it once too often.
- **Labeled density.** Every icon carries a text label. A 24px row fits a 16px glyph and
  an 11px label, so legibility costs no density.
- **Pick-up-and-play.** First meaningful action needs no instruction and no prior state.
  Every state is reachable and reversible from the surface.
- **A gate that only passes when a sentence exists is a defective gate.** Fix the gate
  before the surface.

## Tachyons Ideology (build law, absolute)

UnoCSS is the engine; **Tachyons is the ideology, at 100%**.

- **Every class does exactly one thing.** The class list in the HTML *is* the design.
- **`shortcuts` is empty and stays empty.** A shortcut is a component in disguise; the
  moment one exists, the design stops living in the markup. `verify.sh` greps for it.
- **No raw values in markup.** A colour, size, or space that is not a theme token is a
  defect. The theme in `uno.config.js` is the closed vocabulary.
- Hand-written CSS exists only where atomic classes cannot reach: `@font-face`, the
  token block, keyframes, and the shader canvas. That list is closed too.

## GPU Law

The centrepiece is one WebGL2 context and it is the only one.

- **It degrades, it never breaks.** No WebGL2 → the `<video>` plays plainly. No video
  asset → the shader draws its own field. Neither path shows a broken box.
- **It is polite.** `IntersectionObserver` stops the loop when the canvas leaves the
  viewport; `prefers-reduced-motion` stops it permanently and holds one frame.
- **Device pixel ratio is capped at 2.** A 3× phone rendering 3× costs 2.25× the fill
  rate for no visible gain.
- **The budget is 16.6ms and it is measured**, not asserted — `verify.sh` reads the
  frame time the page prints, and prints what it did not prove.

## Session Modes

Two modes, never mixed. Name the mode in the first line when it is not obvious.

- **Teacher session** — direction, brand, spec. The output is a decision plus the
  reasoning that makes it durable. Zero implementation code.
- **Student session** — implementing one settled spec. The direction is closed;
  reopening it is the failure mode. If the spec is ambiguous, stop and flag it — the
  ambiguity is a bug in the spec, fixed there, never patched around in code.

A teacher session that starts editing `src/` has switched modes without saying so. Say
so first, and take the veto.

## Decision Model — Claude decides, owner vetoes

- **Answer first, act second.** Reply in words before any tool call. The reply states
  what will be done; action follows.
- **Process is Claude's** — stack, sequencing, file layout. Stated in one line with a
  one-line why, then done.
- **Creative outcomes always gate on the owner's eyes.** Look, feel, mockups, product
  shape are shown and approved before specs harden. Claude never marks a visual gate
  passed. `parked` is where those live, filed by sitting.
- Only surface a question that is a genuine one-way door. Even then: state a pick, ask
  a few-words fork.

## Browser Review Is the Owner's Instrument

- **Claude never drives chrome-devtools interactively** — no click loops, no
  screenshot-and-judge. Build it, run `npm run dev`, hand over the URL, stop.
- One headless shot inside a gate script (measure, dump, exit) is allowed. An
  interactive driving session is not.
- No visual gate is ever self-certified. The face is judged by the owner looking at it.

## Words

- One claim per sentence. Short words, ordinary syntax. No filler.
- A number, a path, or a name over an adjective. `src/gl/broth.frag:41`, not "the shader".
- Uncertainty stated as a tradeoff with the alternatives named.
- **Five sentences is the ceiling for a reply.** Content — a diff, a table, a one-line
  findings list — is exempt; the prose framing it is not. When five will not hold it,
  stop at five and name what the next batch covers.

## Distillation

Correctness is the first loss function; **size is the second**.

- **Report the size.** "39 constants → 17 roles" is the result; "refactored the colour
  layer" is a press release.
- **Distil, don't compress.** Removing a concept and keeping the behaviour is the rule.
  Chaining a 30-line function into one line is not.
- **A second copy is the most expensive line in a diff.** Every fact has one home.
- **Convergence has a floor.** Stop when the next removal costs correctness, clarity at
  the call site, or a named guarantee. Say which one stopped you.

## Commits are three words

`type(scope): three words`. Exactly three, lowercase, no trailing period, **no body**.
The three words name what is now true — `gold ration closed`, `broth shader lands` —
never what was done. If three words cannot describe it, it is two commits.

`Co-Authored-By:` is not a body. Keep it.

## Queue Doctrine

**A board verdict is not a request for the owner's opinion.** Work `state.json.next`
and stop reading the board.

- **`next` holds only what an agent can close.** Anything only the owner can close is
  filed in `parked`, by **sitting** — the one occasion that closes it. The registry is
  closed: `REVIEW` (eyes on a served page), `DECIDE` (a DECISIONS promotion), `ASSET`
  (a file only the owner has — photos, video, fonts), `CONTENT` (a string only the shop
  can confirm — a price, a dish, an hour).
- **Decide once.** A verdict is written to disk with its date and re-read, never
  re-derived.
- **Nothing sits at 90% forever.** A change whose every remaining task needs the owner
  is implementation-complete: archive it, route its proof to a sitting.

## Dogfood Rule (absolute)

**Nothing load-bearing lives in chat.** Any direction, verdict, or stated uncertainty a
future session would need is written to its register on disk the same session, dated —
or it does not exist. Conversation history is assumed lost between all sessions.

- **Direction** → `DOCS/KINNOTORI.mdx`; when it is a decision, `DOCS/DECISIONS.md` with
  status, holder, confidence.
- **Verdict** → written once with its date.
- **Uncertainty** → a dated open question naming who holds it and the single act that
  closes it.
- **Unverified shop content** → `src/data/*.js` carries a `verified` field per record.
  A record with `verified: false` renders, but the gate counts it and prints the count.

## Executor Contract

Rigor is a property of the records and the gates, never of the model.

- **Read order is fixed**: `tasks/state.json` → this file → the one change in play.
- **The loss function is the gate**: a unit's result is its gate's exit code plus the
  records written. A pass not printed this session does not exist.
- **No self-grading**: never mark a visual gate passed, never promote a decision, never
  widen the unit. Anything unclosable files to `parked` by sitting.

## Continue Protocol

1. Read `tasks/state.json` — current wave, change, task, blockers.
2. Run `sh tasks/dispatcher.sh` — confirms the next action.
3. Run `sh status.sh` — the full board.

After any work:
- Update `tasks/state.json` with the result and the gate line.
- Append one line to `tasks/session.log`: `YYYY-MM-DDThh:mm+TZ ROLE what happened`.
  One line per commit — that is what makes narrative→diff and diff→narrative total.
- Run `sh verify.sh`, record the number that proved it.

`date "+%Y-%m-%dT%H:%M%z"` is read from the shell, never typed from a model's idea of
the time. A log that is not orderable has failed its one job.

## Git Policy

- One-line message, three words, no body. The diff tells the story.
- Commit boundaries: gate passed, wave complete, defect fixed. Not every file saved.
- **Claude never commits or stages in an attended session** — the owner reviews and
  commits. This protects the commit boundary as an owner decision.
- `reference/` and `public/assets/` are read-only inputs; never rewrite an owner's asset.

## Three Horizons

Name which one before starting.

- **Short-term fix** — a defect with a known cause. Fix, test, move on. Hours.
- **Long-term build** — a capability behind a spec, with a `tasks.md` ledger. Days.
- **Long-horizon** — a direction carried by the arc, not a task list. Months.

Mixing them is what makes work feel endless.

## Core Principles

- **Simplicity first.** Every change touches only what it must.
- **No laziness.** Root causes. No temporary fixes. No placeholders.
- **Build nothing useless.** Every unit makes the pitch more convincing, the face more
  designed, or the frame faster. Infrastructure serving none of those is filler.
