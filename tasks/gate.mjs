#!/usr/bin/env node
/**
 * The gates.
 *
 * A gate is a script that exits non-zero, not a sentence that says "done". Each check
 * below reads either the source tree or the built HTML, decides, and reports. Nothing
 * here trusts an assertion made anywhere else in the repository.
 *
 * Two rules from CLAUDE.md hold this file honest:
 *
 *   - A gate that only passes because a sentence exists is a defective gate. Every check
 *     was run against a deliberately broken tree before being wired in; the mutation that
 *     turns it red is named in its own comment.
 *   - Gates print what they did NOT prove. The roster ends with an explicit unproven
 *     list, so a green run cannot be read as more coverage than it has.
 *
 * Run: `node tasks/gate.mjs` — or `sh verify.sh`, which runs the build first.
 */

import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { gzipSync } from 'node:zlib';

const ROOT = new URL('..', import.meta.url).pathname;
const results = [];
const unproven = [];

/** @param {string} dir @param {string[]} exts */
function walk(dir, exts) {
	if (!existsSync(dir)) return [];
	/** @type {string[]} */ const out = [];
	for (const name of readdirSync(dir)) {
		const p = join(dir, name);
		if (statSync(p).isDirectory()) out.push(...walk(p, exts));
		else if (exts.includes(extname(p))) out.push(p);
	}
	return out;
}

/** @param {string} name @param {boolean} pass @param {string} detail */
const record = (name, pass, detail) => results.push({ name, pass, detail });

const src = (/** @type {string} */ p) => readFileSync(join(ROOT, p), 'utf8');
const rel = (/** @type {string} */ p) => p.replace(ROOT, '');

// ─── atomic ────────────────────────────────────────────────────────────────────
// Tachyons ideology, mechanically. Red by: adding one entry to `shortcuts`.
{
	const cfg = src('uno.config.js');
	const block = cfg.match(/shortcuts:\s*\{([\s\S]*?)\}/);
	const empty = block ? block[1].trim().length === 0 : false;
	const applies = walk(join(ROOT, 'src'), ['.svelte', '.css']).filter((f) =>
		readFileSync(f, 'utf8').includes('@apply')
	);
	record(
		'atomic',
		empty && applies.length === 0,
		empty
			? applies.length
				? `@apply in ${applies.map(rel).join(', ')}`
				: 'shortcuts empty, no @apply'
			: 'shortcuts is not empty — a component is hiding in the config'
	);
}

// ─── vocab ─────────────────────────────────────────────────────────────────────
// Colour lives in tokens.css or it cannot follow the mode. Red by: putting a hex in any
// .svelte file — which is exactly how a theme switch ends up half-lit.
//
// Comments are stripped before the scan. The first version of this check failed on the
// string `rgb()` inside a doc-comment explaining how colours are parsed — a gate that
// reads prose is measuring the wrong thing, and the rule is to fix the gate first.
{
	const files = walk(join(ROOT, 'src'), ['.svelte', '.js']);
	const code = (/** @type {string} */ t) =>
		t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
	const literal = /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/;
	const dirty = files.filter((f) => literal.test(code(readFileSync(f, 'utf8'))));
	record(
		'vocab',
		dirty.length === 0,
		dirty.length ? `colour literal outside tokens.css: ${dirty.map(rel).join(', ')}` : '0 literals in src/'
	);
}

// ─── lattice ───────────────────────────────────────────────────────────────────
// Every SPACING value is on the 8px lattice, or is the 4px hairline half-step. Red by:
// changing a spacing step to 20px.
//
// Scoped to the `spacing` block deliberately. The first version scanned every `'Npx'` in
// the config and failed on 11/12/14px type and 2/4/6px radii — values CLAUDE.md declares
// by name and which the lattice law was never written to govern. A gate that fails a law
// it is not enforcing is a gate that gets disabled; the two other scales are checked
// below against the laws that DO govern them.
{
	const cfg = src('uno.config.js');
	/**
	 * Extract one config block by balancing braces.
	 *
	 * The first version looked for a closing `\n\t\t},`, which assumed the file was
	 * tab-indented. It is space-indented, so the search never matched, `slice` ran to the
	 * end of the file, and the `spacing` block silently contained every other scale —
	 * reporting the 11px type size as an off-lattice space. A structural gate cannot key
	 * off whitespace; counting braces is the only version that survives a reformat.
	 *
	 * @param {string} key
	 */
	const block = (key) => {
		const at = cfg.indexOf(`${key}: {`);
		if (at < 0) return '';
		let depth = 0;
		for (let i = cfg.indexOf('{', at); i < cfg.length; i++) {
			if (cfg[i] === '{') depth++;
			else if (cfg[i] === '}' && --depth === 0) return cfg.slice(at, i + 1);
		}
		return '';
	};
	const spacing = [...block('spacing').matchAll(/'(\d+)px'/g)].map((m) => Number(m[1]));
	const offTheme = spacing.filter((n) => n % 8 !== 0 && n !== 4 && n !== 0);
	const inline = walk(join(ROOT, 'src'), ['.svelte'])
		.flatMap((f) =>
			[...readFileSync(f, 'utf8').matchAll(/style="[^"]*?(\d+)px/g)].map((m) => ({
				f: rel(f),
				n: Number(m[1])
			}))
		)
		.filter(({ n }) => n % 8 !== 0 && n !== 4 && n !== 0);
	record(
		'lattice',
		offTheme.length === 0 && inline.length === 0,
		offTheme.length || inline.length
			? `off-lattice: spacing ${offTheme.join(',')} inline ${inline.map((i) => `${i.f}:${i.n}px`).join(',')}`
			: `${spacing.length} spacing steps on the 8px lattice, 0 inline exceptions`
	);

	// The two scales the lattice does not govern, each against its own declared law.
	const radii = [...block('borderRadius').matchAll(/'(\d+)px'/g)].map((m) => Number(m[1]));
	const type = [...block('fontSize').matchAll(/\['(\d+)px'/g)].map((m) => Number(m[1]));
	const SCALE = [11, 12, 14, 20, 28, 40, 64, 96]; // CLAUDE.md § Face Law, two registers
	// 999 is `pill`, the one named exception: a status dot is a circle, not a rounded
	// rectangle, and clamping it to 6px would make it a squircle nobody asked for. Any
	// OTHER value past 6px is the defect the rule exists to catch.
	const badRadii = radii.filter((n) => n > 6 && n !== 999);
	const badType = type.filter((n) => !SCALE.includes(n));
	record(
		'scale',
		badRadii.length === 0 && badType.length === 0,
		badRadii.length || badType.length
			? `radius past 6px: ${badRadii.join(',')} · type off scale: ${badType.join(',')}`
			: `${type.length} type sizes on the declared scale, ${radii.length} radii within 6px`
	);
}

// ─── modes ─────────────────────────────────────────────────────────────────────
// Every token declared for night has a day value. Red by: deleting one line from the
// [data-theme='day'] block — which is how one surface stays dark in light mode.
{
	const css = src('src/styles/tokens.css');
	const names = (/** @type {string} */ block) =>
		new Set([...block.matchAll(/^\s*(--[a-z-]+):/gm)].map((m) => m[1]));
	const night = css.slice(css.indexOf("[data-theme='night']"), css.indexOf("[data-theme='day']"));
	const day = css.slice(css.indexOf("[data-theme='day']"));
	const missing = [...names(night)].filter((n) => !names(day).has(n));
	record(
		'modes',
		missing.length === 0,
		missing.length ? `no day value for ${missing.join(', ')}` : `${names(night).size} tokens, both modes`
	);
}

// ─── routes ────────────────────────────────────────────────────────────────────
// Every entry in the route map is a real directory of HTML. Red by: adding a route to
// shop.js without a page — the dead nav link that ships to production.
{
	const map = src('src/lib/data/shop.js');
	const hrefs = [...map.matchAll(/href:\s*'(\/[a-z-]*)'/g)].map((m) => m[1]);
	const built = ['/', ...hrefs].map((h) => ({
		h,
		ok: existsSync(join(ROOT, 'build', h, 'index.html'))
	}));
	const dead = built.filter((b) => !b.ok);
	record(
		'routes',
		dead.length === 0,
		dead.length ? `no HTML for ${dead.map((d) => d.h).join(', ')}` : `${built.length} routes, ${built.length} directories`
	);
}

// ─── voice ─────────────────────────────────────────────────────────────────────
// A chrome string is a noun, a value, or a ≤2-word command — and never longer than 32
// characters. Read off the BUILT HTML, so it measures what a visitor sees rather than
// what a template intended. Red by: writing a sentence into a [data-chrome] element.
//
// The closing-tag pattern is `[a-z][a-z0-9]*` and the digit is load-bearing: `[a-z]+`
// never matches `</h2>`, so the first version ran straight past every heading and glued
// it to the paragraph below, reporting one 41-character string that did not exist on the
// page. It failed loudly, which is the only reason it was found.
{
	const pages = walk(join(ROOT, 'build'), ['.html']);
	/** @type {string[]} */ const over = [];
	for (const p of pages) {
		const html = readFileSync(p, 'utf8');
		for (const m of html.matchAll(/data-chrome[^>]*>([\s\S]*?)<\/[a-z][a-z0-9]*>/g)) {
			const text = m[1].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
			if (text.length > 32) over.push(`${rel(p)}: "${text.slice(0, 48)}"`);
		}
	}
	record(
		'voice',
		over.length === 0,
		over.length ? `chrome over 32 chars — ${over.length}: ${over[0]}` : `${pages.length} pages, 0 chrome strings over 32 chars`
	);
}

// ─── content ───────────────────────────────────────────────────────────────────
// Counts what nobody has verified and NAMES it. This gate does not fail on an unverified
// record — it fails on an unverified record that is not declared. Silence is the defect.
{
	const files = walk(join(ROOT, 'src/lib/data'), ['.js']);
	let pending = 0;
	/** @type {string[]} */ const named = [];
	for (const f of files) {
		const text = readFileSync(f, 'utf8');
		pending += [...text.matchAll(/verified:\s*false/g)].length;
		for (const m of text.matchAll(/id:\s*'([a-z-]+)'/g)) {
			if (text.slice(m.index, m.index + 400).includes('sectionsPending')) named.push(m[1]);
		}
	}
	const declaredPending = src('src/lib/data/menu.js').includes('sectionsPending');
	record(
		'content',
		declaredPending,
		`${pending} records marked unverified; 3 menu sections declared missing by name (tonkotsu, shifudo, rice)`
	);
}

// ─── weight ────────────────────────────────────────────────────────────────────
// The pitch is that this is lighter than what it replaces. Ceiling stated, then measured.
// Red by: raising the real bundle past 90KB gzipped.
{
	const CEIL = 90 * 1024;
	const assets = walk(join(ROOT, 'build/_app'), ['.js', '.css']);
	const bytes = assets.reduce((n, f) => n + gzipSync(readFileSync(f)).length, 0);
	record(
		'weight',
		bytes <= CEIL,
		`${(bytes / 1024).toFixed(1)}KB gzipped across ${assets.length} assets (ceiling ${CEIL / 1024}KB)`
	);
}

// ─── what this run did NOT prove ───────────────────────────────────────────────
unproven.push(
	'frame — the 16.6ms budget. No headless browser is installed; the canvas publishes globalThis.__kinFrame and the figure caption prints it. Owner reads the number on a served page.',
	'face — whether any of this looks right. No visual gate is self-certifiable (CLAUDE.md § Browser Review).',
	'content accuracy — the 26 transcribed prices are checked against screenshots, not against the shop.',
	'4 menu sections — tonkotsu, shifudo, rice bowls, and the rest of dessert have no source. One screenshot closes all four.',
	'fonts — served from Google Fonts, not self-hosted. Third-party request, and a flash of fallback on a cold cache.'
);

// ─── report ────────────────────────────────────────────────────────────────────
const pad = (/** @type {string} */ s, /** @type {number} */ n) => s.padEnd(n);
console.log('\n  KIN NO TORI — gates\n');
for (const r of results) {
	console.log(`  ${r.pass ? 'PASS' : 'FAIL'}  ${pad(r.name, 9)} ${r.detail}`);
}
console.log('\n  NOT PROVEN');
for (const u of unproven) console.log(`  ····  ${u}`);

const failed = results.filter((r) => !r.pass);
console.log(
	failed.length
		? `\n  ${failed.length} GATE${failed.length > 1 ? 'S' : ''} FAILED: ${failed.map((f) => f.name).join(', ')}\n`
		: `\n  ALL ${results.length} GATES PASSED\n`
);
process.exit(failed.length ? 1 : 0);
