<script>
	/**
	 * The one-pager.
	 *
	 * Proportion, stated: 60 the bowl (the canvas and the three broths), 30 the way in
	 * (the counter strip, the menu grid, the visit band), 10 the state (open / kitchen /
	 * frame time). Everything below derives from that split rather than improvising one.
	 *
	 * The order answers the questions in the order a first arrival asks them — what is
	 * this, is it open, what is in it, where is it — which is exactly the order their live
	 * site does not use. Their nav opens on a delivery-address dialog before it will show
	 * a bowl.
	 */
	import { onMount } from 'svelte';
	import Broth from '$ui/Broth.svelte';
	import Seal from '$ui/Seal.svelte';
	import { shop, location, counterState, external } from '$data/shop.js';
	import { sections, sectionsPending, price, itemCount } from '$data/menu.js';

	// Resolved after hydration only: the prerendered HTML has no idea what time it is.
	let state = $state(/** @type {ReturnType<typeof counterState> | null} */ (null));
	onMount(() => {
		state = counterState(new Date());
	});

	const broths = sections.filter((s) => s.id.includes('paitan') || s.id === 'yasai');
	const featured = [
		sections[0].items.find((i) => i.name === 'Gyoza'),
		sections[0].items.find((i) => i.name === 'Takoyaki'),
		sections[1].items.find((i) => i.name === 'Honey Miso Ramen')
	].filter(Boolean);
</script>

<svelte:head>
	<title>Kin No Tori Ramen Bar — Atlanta</title>
	<meta
		name="description"
		content="Kin No Tori Ramen Bar, 650 Ponce de Leon Ave NE, Atlanta. Tori paitan, yasai, and appetizers. Kitchen closes 30 minutes before closing time."
	/>
</svelte:head>

<!-- ═══ 60 — the bowl ═══════════════════════════════════════════════════════ -->
<section class="mx-auto max-w-page w-full px-3 pt-8 pb-6">
	<div class="grid gap-3 md:grid-cols-12 items-end mb-3">
		<div class="md:col-span-7 flex items-end gap-3">
			<Seal size={64} />
			<div class="flex flex-col">
				<p data-chrome class="m-0 text-11 uppercase tracking-wider text-mute">{shop.kana}</p>
				<h1 class="m-0 font-mincho text-64 fw-800 text-ink leading-none">{shop.kanji}</h1>
			</div>
		</div>
		<div class="md:col-span-5 flex flex-col md:items-end gap-1">
			<p class="m-0 font-mincho text-28 text-kin">{shop.hero}</p>
			<p data-chrome class="m-0 text-11 uppercase tracking-wider text-mute font-mono">
				{shop.heroRoman}
			</p>
		</div>
	</div>

	<Broth ratio="21 / 9" />
</section>

<!-- ═══ 10 — the state ══════════════════════════════════════════════════════ -->
<section class="mx-auto max-w-page w-full px-3">
	<div class="grid grid-cols-row gap-3 items-center h-6 hairline-t hairline-b">
		<div class="flex items-center gap-1">
			<span
				class="inline-block w-1 h-1 rounded-pill"
				style="background: {state?.open ? 'var(--matcha)' : 'var(--hanko)'}"
			></span>
			<span data-chrome class="text-11 uppercase tracking-wider text-ink">
				{#if !state}
					Hours
				{:else if state.kitchen}
					Open
				{:else if state.open}
					Last orders
				{:else}
					Closed
				{/if}
			</span>
		</div>
		<p class="m-0 text-12 font-mono text-mute truncate">
			{#if state}
				{state.today.day} · {state.today.open} – {state.today.close} · {location.note}
			{:else}
				{location.note}
			{/if}
		</p>
		<a
			href="/visit/"
			data-chrome
			class="text-11 uppercase tracking-wider text-kin no-underline whitespace-nowrap"
		>
			Visit
		</a>
	</div>
</section>

<!-- ═══ 60 — the broths ═════════════════════════════════════════════════════ -->
<section class="mx-auto max-w-page w-full px-3 pt-8">
	<div class="flex items-baseline justify-between h-3 mb-3">
		<h2 data-chrome class="m-0 text-11 uppercase tracking-wider text-mute font-gothic">Broths</h2>
		<span data-chrome class="text-11 font-mono text-mute">{itemCount} items</span>
	</div>

	<div class="grid gap-3 md:grid-cols-12">
		{#each broths as s (s.id)}
			<a
				href="/menu/#{s.id}"
				class="md:col-span-6 flex flex-col gap-2 p-3 rounded-3 no-underline hairline-t hairline-b hairline-l hairline-r"
			>
				<div class="flex items-baseline gap-2">
					<span class="font-mincho text-40 fw-700 text-kin leading-none">{s.jp}</span>
					<div class="flex flex-col">
						<span class="text-20 font-mincho text-ink">{s.label}</span>
						{#if s.note}
							<span data-chrome class="text-11 uppercase tracking-wider text-mute">{s.note}</span>
						{/if}
					</div>
				</div>
				<ul class="list-none m-0 p-0 flex flex-col">
					{#each s.items as i (i.name)}
						<li class="flex items-baseline justify-between gap-2 h-3 text-14">
							<span class="text-ink truncate">{i.name}</span>
							<span class="text-mute font-mono text-12 tabular-nums whitespace-nowrap">
								{price(i.price, i.priceTo)}
							</span>
						</li>
					{/each}
				</ul>
			</a>
		{/each}

		<!-- Named, empty, and structural. An empty surface shows its rows, never a
		     sentence about the future. See CLAUDE.md § Face Law. -->
		{#each sectionsPending as s (s.id)}
			<div class="md:col-span-4 flex items-baseline gap-2 p-3 rounded-3 hairline-t hairline-b hairline-l hairline-r opacity-50">
				<span class="font-mincho text-28 fw-700 text-mute leading-none">{s.jp}</span>
				<div class="flex flex-col">
					<span class="text-14 font-mincho text-mute">{s.label}</span>
					<span data-chrome class="text-11 font-mono text-mute">0 items</span>
				</div>
			</div>
		{/each}
	</div>
</section>

<!-- ═══ 30 — the way in ═════════════════════════════════════════════════════ -->
<section class="mx-auto max-w-page w-full px-3 pt-8">
	<div class="flex items-baseline justify-between h-3 mb-3">
		<h2 data-chrome class="m-0 text-11 uppercase tracking-wider text-mute font-gothic">Featured</h2>
		<a href="/menu/" data-chrome class="text-11 uppercase tracking-wider text-kin no-underline">
			Menu
		</a>
	</div>

	<div class="grid gap-3 md:grid-cols-12">
		{#each featured as i (i.name)}
			<article class="md:col-span-4 flex flex-col gap-1 p-3 rounded-3 hairline-t hairline-b hairline-l hairline-r">
				<div class="flex items-baseline justify-between gap-2">
					<h3 class="m-0 text-20 font-mincho text-ink">{i.name}</h3>
					<span class="text-12 font-mono text-kin tabular-nums whitespace-nowrap">
						{price(i.price, i.priceTo)}
					</span>
				</div>
				{#if i.jp}
					<p data-chrome class="m-0 text-11 text-mute font-mincho">{i.jp}</p>
				{/if}
				{#if i.desc}
					<p class="m-0 text-14 text-mute max-w-prose">{i.desc}{i.truncated ? '…' : ''}</p>
				{/if}
			</article>
		{/each}
	</div>
</section>

<!-- ═══ 30 — the door ═══════════════════════════════════════════════════════ -->
<section class="mx-auto max-w-page w-full px-3 pt-8">
	<div class="grid gap-3 md:grid-cols-12 items-center p-6 rounded-3" style="background: var(--veil)">
		<div class="md:col-span-8 flex flex-col gap-1">
			<p data-chrome class="m-0 text-11 uppercase tracking-wider text-mute">{location.label}</p>
			<p class="m-0 text-28 font-mincho text-ink">{location.street}</p>
			<p class="m-0 text-14 text-mute">{location.city}, {location.region} {location.postal}</p>
		</div>
		<div class="md:col-span-4 flex md:justify-end gap-1">
			<a
				href={external.order}
				class="flex items-center h-3 px-3 rounded-1 bg-kin text-sumi no-underline text-11 fw-700 uppercase tracking-wider"
			>
				Order
			</a>
			<a
				href={location.maps}
				class="flex items-center h-3 px-3 rounded-1 text-ink no-underline text-11 uppercase tracking-wider hairline-t hairline-b hairline-l hairline-r"
			>
				Directions
			</a>
		</div>
	</div>
</section>
