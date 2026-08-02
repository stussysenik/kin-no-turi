<script>
	/**
	 * The mark — a hanko, drawn rather than placed.
	 *
	 * Every coordinate below was typed by hand on a 48-unit grid whose divisions are the
	 * same 8px lattice the page uses, scaled. That is the point of it: the shop's real
	 * logo is a raster square, and a raster square cannot draw itself, cannot follow a
	 * mode, and cannot be 24px in the chrome and 192px on the hero without shipping three
	 * files. This is one file that does all four.
	 *
	 * The draw-on is the 2016 move, done the 2016 way: `stroke-dasharray` set to the
	 * path's length and `stroke-dashoffset` animated to zero, so the line appears to be
	 * laid down by a brush. The trick that makes it survive hand-authoring is
	 * `pathLength="100"` — it renormalises every path to 100 units regardless of its real
	 * arc length, so a stagger written in percentages stays a stagger no matter how the
	 * curves are edited afterwards. Without it, changing one control point re-times the
	 * whole animation.
	 *
	 * @type {{ size?: number, drawn?: boolean, title?: string }}
	 */
	let { size = 48, drawn = true, title = 'Kin No Tori' } = $props();
</script>

<svg
	class="block shrink-0"
	width={size}
	height={size}
	viewBox="0 0 48 48"
	fill="none"
	role="img"
	aria-label={title}
	class:drawn
>
	<!-- The seal border. Square, 2px radius, hanko red — the one element transcribed
	     directly from their logo rather than invented. -->
	<rect
		class="edge"
		x="2.5"
		y="2.5"
		width="43"
		height="43"
		rx="2"
		pathLength="100"
		stroke="var(--hanko)"
		stroke-width="2"
	/>

	<!-- Steam, first to appear and last to settle. Two curls, not three: a third reads as
	     a decoration rather than as heat. -->
	<path class="s1" d="M19 10 C19 7 23 7 23 4" pathLength="100" stroke="var(--mute)" stroke-width="1.5" stroke-linecap="round" />
	<path class="s2" d="M27 11 C27 8 31 8 31 5" pathLength="100" stroke="var(--mute)" stroke-width="1.5" stroke-linecap="round" />

	<!-- Noodles. The gold is spent here and nowhere else in the mark. -->
	<path class="n1" d="M13 13 C17 9 21 17 25 13 C29 9 33 17 36 13" pathLength="100" stroke="var(--kin)" stroke-width="1.5" stroke-linecap="round" />
	<path class="n2" d="M12 18 C16 14 20 22 24 18 C28 14 32 22 36 18" pathLength="100" stroke="var(--kin)" stroke-width="1.5" stroke-linecap="round" />

	<!-- The bowl. Rim first, then the body, so it reads as being set down. -->
	<path class="rim" d="M9 23 H39" pathLength="100" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" />
	<path class="body" d="M11 23 C11 33 16 39 24 39 C32 39 37 33 37 23" pathLength="100" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" />
</svg>

<style>
	/*
	 * Hand-written CSS, and it is on the closed list in CLAUDE.md: keyframes cannot be
	 * expressed atomically, and a `stroke-dashoffset` stagger is six declarations that
	 * exist only here.
	 */
	svg :is(rect, path) {
		stroke-dasharray: 100;
		stroke-dashoffset: 0;
	}

	.drawn :is(rect, path) {
		stroke-dashoffset: 100;
		animation: draw 1200ms cubic-bezier(0.65, 0, 0.35, 1) forwards;
	}

	/* The order is the order a bowl is made in, and the delays are the whole performance. */
	.drawn .edge  { animation-delay: 0ms;   animation-duration: 900ms; }
	.drawn .body  { animation-delay: 180ms; }
	.drawn .rim   { animation-delay: 420ms; animation-duration: 400ms; }
	.drawn .n1    { animation-delay: 620ms; }
	.drawn .n2    { animation-delay: 720ms; }
	.drawn .s1    { animation-delay: 980ms; animation-duration: 800ms; }
	.drawn .s2    { animation-delay: 1120ms; animation-duration: 800ms; }

	@keyframes draw {
		to {
			stroke-dashoffset: 0;
		}
	}

	/* Stopped, not hurried: the finished mark, immediately. */
	@media (prefers-reduced-motion: reduce) {
		.drawn :is(rect, path) {
			animation: none;
			stroke-dashoffset: 0;
		}
	}
</style>
