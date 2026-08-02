# The iteration contract

Read this first in an unattended run. `CLAUDE.md` applies unchanged; this file is the
shape of one unit and the budget it runs under.

Conversation history is assumed lost between iterations. **Disk is the only memory.**

---

## One unit, then end

1. `sh tasks/dispatcher.sh` — it names one unit.
2. Read `tasks/state.json` → `CLAUDE.md` → the one change directory in play. Nothing else
   until the unit demands it.
3. Do that unit. Do not widen it. A unit that grew was never scoped.
4. Run `sh verify.sh`. Record the number it printed in `state.json.gates`.
5. Append **one** line to `tasks/session.log`, stamped `date "+%Y-%m-%dT%H:%M%z"` read
   from the shell.
6. Update `state.json`: `task`, `gates`, `next`, `updated`. File anything unclosable to
   `parked`, by sitting.
7. End. Do not start the next unit.

## Budget

- **200k context ceiling.** ~40 tool calls, ~15 files read. Past that, land what exists
  and end — a unit that ran out of room mid-edit costs more than a unit that stopped.
- **Gate output through `tail -20`.** A full build log is the single most expensive thing
  a session can read and it says nothing the summary does not.
- **One targeted search beats five broad ones.** Before searching, check whether the
  answer is already recorded — `state.json`, `tasks.md`, a module doc-comment,
  [[KINNOTORI]]. Rediscovery is the most common waste in this repository.

## Stop conditions

The runner stops on any of: `state.json.blocked` true, two consecutive units with no
commit, two consecutive gate failures, or the unit count.

## Git, unattended only

- Branch `night/$(date +%F)`, cut from `main`. The runner refuses to start anywhere else.
- One commit per completed unit. `type(scope): three words`, no body.
- `main` is never written to by the loop. Nothing is pushed. Merging is the owner's act.
- A `night/*` branch older than today is fast-forwarded onto `main` as the **first** act
  of the next session, before any work. Asking permission to land yesterday's own green
  work is the failure mode.

## What a unit may never do

- Mark a visual gate passed. `face` is not self-certifiable, under any circumstance.
- Promote a decision in [[DECISIONS]] to `agreed`.
- Invent a price, a dish, an hour, or an address. See `MUST.md`.
- Drive a browser interactively. One headless shot inside a gate script is allowed; a
  click-and-screenshot loop is not.
- Add an entry to `shortcuts`.
