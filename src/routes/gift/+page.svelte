<script>
	/**
	 * Gift.
	 *
	 * Their own page is a Square gift-card form with a carousel of seven card artworks in
	 * front of it, and the carousel is the whole problem: it is a control that hides six of
	 * its seven values and requires two taps to see any of them. Seven cards is a grid of
	 * seven, visible at once, chosen in one tap.
	 *
	 * No artwork ships here — the card designs are the shop's assets and none is in the
	 * repository. The grid renders the seal at seven weights instead, which is a real
	 * placeholder rather than a grey box, and swaps to the real files the day they land.
	 * Filed to ASSET.
	 */
	import Seal from '$ui/Seal.svelte';
	import { external, shop } from '$data/shop.js';

	// Their form offers two forms of gift; both go to the same Square endpoint.
	const kinds = [
		{ id: 'one', jp: '一人', label: 'One person', note: 'Sent to one recipient' },
		{ id: 'group', jp: '皆', label: 'Group', note: 'Several recipients, one card' }
	];
</script>

<svelte:head>
	<title>Gift — Kin No Tori Ramen Bar</title>
	<meta name="description" content="Gift vouchers for Kin No Tori Ramen Bar, Atlanta. Any amount, sent by text or email." />
</svelte:head>

<section class="mx-auto max-w-page w-full px-3 pt-8">
	<div class="flex items-end justify-between gap-3 mb-6">
		<div class="flex flex-col">
			<p data-chrome class="m-0 text-11 uppercase tracking-wider text-mute">商品券</p>
			<h1 class="m-0 font-mincho text-64 fw-800 text-ink leading-none">Gift</h1>
		</div>
		<span data-chrome class="text-11 font-mono text-mute pb-1">7 cards · 2 kinds</span>
	</div>

	<!-- Seven, all visible. -->
	<div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-8">
		{#each [0, 1, 2, 3, 4, 5, 6] as n (n)}
			<div
				class="flex items-center justify-center aspect-[3/2] rounded-2 hairline-t hairline-b hairline-l hairline-r"
				style="background: color-mix(in oklab, var(--kin) {n * 6}%, transparent)"
			>
				<Seal size={40} drawn={false} />
			</div>
		{/each}
	</div>

	<div class="grid gap-3 md:grid-cols-12">
		{#each kinds as k (k.id)}
			<a
				href={external.gift}
				class="md:col-span-6 flex items-baseline gap-3 p-6 rounded-3 no-underline hairline-t hairline-b hairline-l hairline-r"
			>
				<span class="font-mincho text-64 fw-800 text-kin leading-none">{k.jp}</span>
				<div class="flex flex-col">
					<span class="text-28 font-mincho text-ink">{k.label}</span>
					<span data-chrome class="text-11 uppercase tracking-wider text-mute">{k.note}</span>
				</div>
			</a>
		{/each}
	</div>

	<p class="mt-6 text-12 font-mono text-mute">{shop.name} {shop.kind} · Square Gift Cards</p>
</section>
