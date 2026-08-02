# The Factory

How the Kin no Tori redesign is built. Read this to operate the system, audit it, or
pick it up cold.

`CLAUDE.md` is the law — what must be true. This file is the mechanism — how the law is
executed and how to verify it was. Where the two disagree, `CLAUDE.md` wins and this
file is the bug.

## The one-paragraph version

The site is built by a loop of three roles working from disk, not from memory. A
**teacher** turns direction into one spec. A **student** implements exactly one approved
spec. The **owner** holds every creative and one-way-door decision and is the only one
who promotes a decision to `agreed` or passes a visual gate. Each pass writes its result
to disk before it ends, so the next pass — human or agent, hours or weeks later —
resumes from files alone. Nothing important lives in a conversation.

## The records

Six files carry the whole story. Each answers a different question, and they interlock —
that interlock is the provenance system.

| Record | Answers | Written by |
|---|---|---|
| `DOCS/KINNOTORI.mdx` | What are we building and why | teacher, from owner direction |
| `DOCS/DECISIONS.md` | Who decided what, when, at what confidence | any role; **only the owner** promotes to `agreed` |
| `DOCS/READINGS.md` | What evidence a claim rests on | teacher, from sources actually consumed |
| `openspec/changes/*/` | What exactly gets built | teacher |
| `tasks/state.json` | Where the build stands right now | every pass |
| `tasks/session.log` | What happened, in order | every pass |

Plus git: one commit per completed unit, and the diff is the proof.

### The trace

Any line of code answers "why do you exist?" by walking backwards:

```
line of code
  → the task in openspec/changes/<change>/tasks.md that required it
  → the requirement in that change's spec.md
  → the proposal that framed it
  → the DECISIONS.md entry the proposal cites
  → the READINGS.md entry that decision rests on, or the screenshot it transcribes
```

And forwards, from any commit:

```
git show <sha> -- tasks/session.log       → the one-line narrative of that commit
git log -S"<phrase>" -- tasks/session.log → the commit that phrase describes
```

Every commit contains exactly one new `session.log` line. That is what makes the mapping
bidirectional and total: narrative → diff and diff → narrative, with no index to
maintain and nothing that can drift out of sync.

**A claim with no reachable source is a defect**, not a style problem. A transcribed
price cites the screenshot it came from. A price nobody has seen carries
`verified: false` and the gate counts it. An honest gap is a record; a confident gap is
a lie a restaurant has to answer for.

## The roles

Never mixed in one session. Mixing them is how specs acquire implementation bias and
implementations acquire scope.

**Teacher** — direction → converge → write ONE spec. Zero implementation code. Every
non-obvious claim cites a `READINGS.md` entry or a screenshot path. Output is a change
under `openspec/changes/`: proposal, spec, tasks.

**Student** — implements exactly one approved spec. Ambiguity is a bug in the spec,
fixed there. Never improvise around a spec.

**Owner** — holds brand, look and feel, product shape, prices, legal, and every one-way
door. Promotes decisions to `agreed`. Runs the live visual review. Commits.

## Gates

A gate is a script that exits non-zero, not a sentence that says "done". `verify.sh`
runs the cumulative suite. Results are recorded in `state.json.gates` with the number
that proved them.

Two rules that keep gates honest:

- **A gate that only passes because a sentence exists is a defective gate.** Fix the
  gate before the surface.
- **Gates print what they did *not* prove.** A green gate with an unproven claim beside
  it is worth more than a green gate that implies more than it tested.

The gate roster, and what each one actually proves:

| Gate | Proves | Does not prove |
|---|---|---|
| `lattice` | every space/size literal in `src/` and the page HTML is a theme token or an 8px multiple | that the resulting rhythm reads well |
| `vocab` | no hex, rgb, or raw px colour outside `src/styles/tokens.css` | that the palette is the right palette |
| `atomic` | `shortcuts` is empty in `uno.config.js`; no `@apply` anywhere | that the class lists are readable |
| `voice` | no chrome string over 32 characters outside the quoted-copy allowlist | that the words are the right words |
| `routes` | every route in the map has a built `index.html`; every nav href resolves | that the information architecture is right |
| `content` | counts records with `verified: false` and names them | that the verified ones are correct |
| `modes` | every token has a value under both `data-theme` values | that either mode looks good |
| `frame` | the served page reports a median frame under 16.6ms over 120 frames | that it holds on the owner's hardware |
| `weight` | the production bundle is under its stated byte ceiling | that it feels fast on a real network |

**No visual gate is ever self-certified.** The face is judged by the owner looking at
it. An agent may build the surface, serve it, and stop — never assert that it looks
right.

### The queue and the sittings

`state.json` carries two lists and they are not the same kind of thing.

- **`next`** is the work queue: only units an agent can actually close. A session reads
  it, takes one, and ends. It is never a place to leave a question.
- **`parked`** is what is open to the owner, filed by **sitting** — the one occasion
  that can close it. `REVIEW` (eyes on a served surface), `DECIDE` (a DECISIONS
  promotion), `ASSET` (a file only the owner has — video, photography, licensed fonts),
  `CONTENT` (a string only the shop can confirm — a price, a dish, an hour). One sitting
  closes many items; that is the whole reason for the grouping. A USER item standing in
  `next` is a misfiled gate.

A verdict is written down once, with its date, and re-read by the next session.
Re-deriving a settled verdict is how a queue turns into a stream of questions.

## Standing bars

- **A pitch, not a portfolio piece.** Every unit must make the redesign more convincing
  to a restaurant owner who has never heard of WebGL. "It's a prototype" is not a
  defense — the bar applies to what exists today.
- **Face Law** governs every surface string, density value, and palette choice.
- **Surgical minimalism.** Every line justified or absent.
- **Their content, our structure.** Transcribed or hand-written. Never generated.

## Failure modes this system is built against

| Failure | The mechanism that prevents it |
|---|---|
| Work lost when a session ends or compacts | Every unit is resumable from disk alone |
| A decision quietly reversed | `DECISIONS.md` status + binding veto, owner-only promotion |
| An invented price on a real restaurant's page | `verified` per record; the `content` gate counts and names |
| A spec only its author can implement | Specs are self-contained; ambiguity is a spec bug |
| A green board that doesn't match reality | `status.sh` derives from `state.json`; gates print their own gaps |
| A 200-file diff nobody can review | One commit per unit, one `session.log` line per commit |
| An agent asserting the face looks right | No visual gate is self-certifiable |
| A queue that grows into a stream of questions | `next` holds only agent-workable units |
| Atomic CSS quietly becoming a component library | `shortcuts` empty, gated by grep |
| A 60fps claim nobody measured | `frame` gate reads the number the page prints |
