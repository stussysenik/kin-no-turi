# Lessons

Corrections already paid for. Read at session start. A repeat of anything below is a
defect, not an accident.

Each entry: what happened, why it happened, and the rule that prevents it.

---

## L1 — A gate that reads prose is measuring the wrong thing

**2026-08-02, wave 1.** The `vocab` gate greps `src/` for colour literals. It failed on
`src/lib/gl/broth.js`, which contains no colour — the match was the string `rgb()` inside
a doc-comment explaining how CSS colours are parsed.

**Why.** The scan ran over raw file text. Source and commentary are different languages
and only one of them is being governed.

**Rule.** A gate that reads source strips comments first. More generally: when a gate
fires, check whether the thing it named is actually the thing the law governs *before*
touching the surface. Here the fix was three lines in the gate; the tempting fix was
rewording a correct comment to appease it, which would have left the gate wrong and taught
the next session to write worse comments.

---

## L2 — A gate must enforce the law it claims, and no other

**2026-08-02, wave 1.** The `lattice` gate scanned every `'Npx'` in `uno.config.js` and
reported `11`, `12`, `14`, `20`, `28` as off-lattice. Those are the **type scale**, which
CLAUDE.md declares by name; and `2`, `6` are radii, which CLAUDE.md also declares by name.
The lattice law governs *spacing*. The gate was failing values its own law permits.

**Why.** The check was written against a regex over the whole config rather than against
the one block the law addresses.

**Rule.** Scope a gate to the block its law names, and give every other scale its own
check against its own law — which is how `scale` came to exist. A gate that fails a law it
is not enforcing is a gate somebody disables, and a disabled gate proves nothing.

---

## L3 — `[a-z]+` does not match `</h2>`

**2026-08-02, wave 1.** The `voice` gate matched chrome elements with
`/data-chrome[^>]*>([\s\S]*?)<\/[a-z]+>/`. Heading tags carry a digit, so `</h2>` never
matched; the capture ran past every heading to the next paragraph's close and reported a
41-character string — `"Atlanta 650 Ponce de Leon Ave NE Ste 810A"` — that appears nowhere
on the page as a single element.

**Why.** HTML tag names are `[a-z][a-z0-9]*`, not `[a-z]+`. The pattern was written from
habit against the tags that happened to be in view.

**Rule.** When a gate reports a value that does not appear in the artifact, the gate is
the suspect, not the artifact. Dump the raw match before believing the count. The fix is
one character class; the cost of not finding it was two false failures and one real one
hidden among them.

---

## L4 — A structural gate cannot key off whitespace

**2026-08-02, wave 1.** The config-block extractor located a block by searching for a
closing `\n\t\t},`. `uno.config.js` is space-indented, so the search never matched, `slice`
ran to the end of the file, and the `spacing` block silently contained every other scale.
The gate then reported the 11px type size as an off-lattice space — L2's symptom, with a
different cause underneath it.

**Why.** Indentation is formatting. A gate that depends on it breaks the first time
anything reformats the file, and breaks *silently*, which is worse than breaking loudly.

**Rule.** Parse structure structurally. The replacement counts braces and survives any
reformat. Any gate that must find a region of a source file balances delimiters or uses a
real parser — never a whitespace pattern.

---

## L5 — Distrust a gate suite that is green on its first run

**2026-08-02, wave 1.** Three of nine gates were wrong on first execution, each in a
different way, and none would have been found by reading them. All three failed loudly on
a clean tree, which is the only reason they were found at all.

**Rule.** A suite that goes green immediately has probably not been falsified. Before
recording a gate as passed, know what mutation turns it red and say so in its comment —
every check in `tasks/gate.mjs` now carries a `Red by:` line. A gate whose failure mode
nobody has seen is a sentence that says "done".

---

## L6 — Read the state from the API before redeploying

**2026-08-02, ship.** A 404 on the production alias was answered with a config guess and a
redeploy, three times. The CLI reported every stuck deployment as `UNKNOWN`; the REST API
reported `BLOCKED` with an exact reason — `TEAM_ACCESS_REQUIRED`, the git author was not a
Vercel team member. No amount of redeploying could have surfaced that, and two of the four
faults chased along the way were self-inflicted: `cmd | tail -n` buffers until EOF and hid
every deploy log, and a stale `~/.bun/bin/vercel` v54 shadowed the v58 install on PATH.

**Rule.** When a deploy is wrong, the first move is to read the deployment record — status,
reason, error code — not to change a file and push again. `UNKNOWN` in a CLI is a rendering
gap, never a state; go to the API for the state. Two corollaries paid for here: never pipe a
command whose progress matters through `tail`, and confirm which binary is on PATH with
`which -a` before trusting its output.
