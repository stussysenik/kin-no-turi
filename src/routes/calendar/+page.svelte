<script>
	/**
	 * The week at the counter — the Strangeways `/calendar` idea, applied.
	 *
	 * What that page gets right is that a shop's calendar is a *place*, not a widget: one
	 * URL that is always correct, that a customer can bookmark, and that the owner updates
	 * by adding a row. What it gets wrong is that a single event rendered as prose has no
	 * structure at all — no time field, no date field, nothing a phone can add to a
	 * calendar and nothing a search engine can read.
	 *
	 * So: the recurring week is *derived* from the same `hours` record the footer and the
	 * open/closed state read, which means it can never disagree with them. The events list
	 * below it is empty, and renders empty — named columns, zero rows. The shop has not
	 * given us one. Inventing a ramen night to fill the space would be the exact defect
	 * MUST.md names.
	 */
	import { hours, location, counterState } from '$data/shop.js';
	import { onMount } from 'svelte';

	let today = $state(/** @type {string | null} */ (null));
	onMount(() => {
		today = counterState(new Date()).today.day;
	});

	/** Minutes a day is open — the bar length. Derived, never written down. */
	const span = (/** @type {(typeof hours)[number]} */ h) => {
		const at = (/** @type {string} */ s) => {
			const [hh, mm] = s.split(':').map(Number);
			return hh * 60 + mm;
		};
		return { from: at(h.open), to: at(h.close), kitchen: at(h.close) - 30 };
	};
	// The chart runs 11:00 to 22:30 — the union of every day, on the half hour.
	const DAY_FROM = 660;
	const DAY_TO = 1350;
	const pct = (/** @type {number} */ m) => ((m - DAY_FROM) / (DAY_TO - DAY_FROM)) * 100;
</script>

<svelte:head>
	<title>Calendar — Kin No Tori Ramen Bar</title>
	<meta name="description" content="The week at Kin No Tori Ramen Bar. Opening hours by day, and the kitchen's last order." />
</svelte:head>

<section class="mx-auto max-w-page w-full px-3 pt-8">
	<div class="flex items-end justify-between gap-3 mb-6">
		<div class="flex flex-col">
			<p data-chrome class="m-0 text-11 uppercase tracking-wider text-mute">週</p>
			<h1 class="m-0 font-mincho text-64 fw-800 text-ink leading-none">Calendar</h1>
		</div>
		<span data-chrome class="text-11 font-mono text-mute pb-1">7 days · 1 counter</span>
	</div>

	<!-- The week as a chart. The gold segment is the kitchen; the remainder of the bar is
	     the room being open with the pass closed, which is their own 30-minute rule drawn
	     rather than printed. -->
	<div class="mb-8">
		<div data-chrome class="flex items-center h-3 hairline-b text-11 uppercase tracking-wider text-mute">
			<span class="w-10">Day</span>
			<span class="flex-1">Service</span>
			<span class="w-16 text-right">Kitchen</span>
		</div>

		{#each hours as h (h.day)}
			{@const s = span(h)}
			<div class="flex items-center h-6 hairline-b gap-2">
				<span
					class="w-10 text-14 font-gothic"
					class:text-ink={today === h.day}
					class:text-mute={today !== h.day}
				>
					{h.day}
				</span>

				<div class="relative flex-1 h-3">
					<div class="absolute inset-y-0 left-0 right-0 rounded-1" style="background: var(--hair)"></div>
					<div
						class="absolute inset-y-0 rounded-1"
						style="left: {pct(s.from)}%; width: {pct(s.to) - pct(s.from)}%; background: var(--hair)"
					></div>
					<div
						class="absolute inset-y-0 rounded-1"
						style="left: {pct(s.from)}%; width: {pct(s.kitchen) - pct(s.from)}%; background: var(--kin)"
					></div>
				</div>

				<span class="w-16 text-right text-12 font-mono text-mute tabular-nums">
					{h.open} – {String(Math.floor(s.kitchen / 60)).padStart(2, '0')}:{String(s.kitchen % 60).padStart(2, '0')}
				</span>
			</div>
		{/each}
	</div>

	<!-- Zero rows, with its columns standing. -->
	<div>
		<div class="flex items-baseline gap-2 h-6 hairline-b">
			<h2 class="m-0 text-28 font-mincho text-ink">Dates</h2>
			<span data-chrome class="ml-auto text-11 font-mono text-mute">0 rows</span>
		</div>
		<div data-chrome class="flex items-center h-3 hairline-b text-11 uppercase tracking-wider text-mute">
			<span class="w-16">Date</span>
			<span class="flex-1">Name</span>
			<span class="w-16 text-right">Time</span>
		</div>
	</div>

	<p class="mt-3 text-12 font-mono text-mute">{location.note}</p>
</section>
