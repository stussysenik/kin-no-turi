#!/bin/sh
# dispatcher.sh — what to do next, in three lines or fewer.
#
# `status.sh` is the horizon; this is the instruction. A session runs this, takes the one
# unit it names, and ends. Reading the whole board and choosing is how a queue turns into
# a stream of questions (CLAUDE.md § Queue Doctrine).
cd "$(dirname "$0")/.." || exit 1
F="tasks/state.json"

[ ! -f "$F" ] && echo "BLOCKED — no state file" && exit 1

node -e '
const S = JSON.parse(require("fs").readFileSync("tasks/state.json","utf8"));
if (S.blocked) { console.log("BLOCKED — " + (S.blocked_reason || "reason unrecorded")); process.exit(1); }
const open = Object.entries(S.gates).filter(([,v]) => !String(v).startsWith("passed")).map(([k]) => k);
console.log("WAVE " + S.wave + " — " + S.change.join(" "));
console.log("GATES " + (Object.keys(S.gates).length - open.length) + " green" + (open.length ? ", open: " + open.join(", ") : ""));
console.log("NEXT: " + (S.next[0] || "queue empty — read parked, the work left is the owner’s"));
'
