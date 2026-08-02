#!/usr/bin/env node
/**
 * The board — derived, never stored.
 *
 * Every number printed here is computed from `tasks/state.json` at read time. There is no
 * hand-written "Status (date)" heading anywhere in this repository, because a status
 * someone typed is drift with a timestamp on it: it is correct exactly once, and every
 * session afterwards reads a number that no longer describes the tree.
 *
 * A derived number is still a claim. If this file has a bug it reports fiction as state,
 * which is a defect of the same class as a wrong gate.
 */

import { readFileSync } from 'node:fs';

const S = JSON.parse(readFileSync(new URL('./state.json', import.meta.url), 'utf8'));

const green = Object.entries(S.gates).filter(([, v]) => String(v).startsWith('passed'));
const open = Object.entries(S.gates).filter(([, v]) => !String(v).startsWith('passed'));

/** @param {string[]} rows */
const bySitting = (rows) => {
	/** @type {Record<string, string[]>} */ const out = {};
	for (const r of rows) {
		const [sitting] = r.split(' — ');
		(out[sitting] ||= []).push(r.slice(sitting.length + 3));
	}
	return out;
};

console.log(`
  KIN NO TORI — board            ${S.updated}   branch ${S.branch}
  ${'─'.repeat(72)}
  WAVE ${S.wave} of ${S.change.length}   ${S.change.join(' · ')}
  GATES ${green.length} green, ${open.length} open   ${S.blocked ? 'BLOCKED' : 'running'}`);

if (open.length) {
	console.log('\n  OPEN GATES');
	for (const [k, v] of open) console.log(`    ${k.padEnd(10)} ${String(v).split(' — ')[0]}`);
}

console.log(`\n  NEXT — ${S.next.length} agent-workable units`);
S.next.forEach((/** @type {string} */ n, i) => {
	const head = n.split(' — ')[0];
	console.log(`    ${String(i + 1).padStart(2)}. ${head}`);
});

console.log('\n  PARKED — open to the owner, by sitting');
const groups = bySitting(S.parked);
for (const [sitting, items] of Object.entries(groups)) {
	console.log(`    ${sitting} (${items.length})`);
	for (const it of items) console.log(`       · ${it.split('.')[0]}.`);
}

// A USER-only item standing in `next` is a misfiled gate, and the board says so rather
// than leaving it to be read as work. See CLAUDE.md § Queue Doctrine.
const misfiled = S.next.filter((/** @type {string} */ n) => /^(REVIEW|DECIDE|ASSET|CONTENT)\b/.test(n));
if (misfiled.length) {
	console.log(`\n  MISFILED — ${misfiled.length} owner item(s) standing in next`);
	for (const m of misfiled) console.log(`    ! ${m.split(' — ')[0]}`);
}

console.log('');
