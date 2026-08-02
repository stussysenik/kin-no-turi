<script>
	/**
	 * Order — a fork, not a funnel.
	 *
	 * Their live flow opens a modal that asks for a delivery address before it will render
	 * a single dish, so a visitor who only wants to know what a bowl costs has to lie to a
	 * form to find out. The fix is structural and it is one screen: pick up or delivered,
	 * two commands, and the menu still standing behind both.
	 *
	 * The destinations are the shop's real Square endpoints. This is a redesign of the
	 * surface, not a replacement of the payment rail — swapping a working checkout for an
	 * unproven one is not a thing a pitch gets to do.
	 */
	import { external, location, counterState } from '$data/shop.js';
	import { onMount } from 'svelte';

	let state = $state(/** @type {ReturnType<typeof counterState> | null} */ (null));
	onMount(() => {
		state = counterState(new Date());
	});
</script>

<svelte:head>
	<title>Order — Kin No Tori Ramen Bar</title>
	<meta name="description" content="Pickup or delivery from Kin No Tori Ramen Bar, 650 Ponce de Leon Ave NE, Atlanta." />
</svelte:head>

<section class="mx-auto max-w-page w-full px-3 pt-8">
	<div class="flex items-end justify-between gap-3 mb-6">
		<div class="flex flex-col">
			<p data-chrome class="m-0 text-11 uppercase tracking-wider text-mute">注文</p>
			<h1 class="m-0 font-mincho text-64 fw-800 text-ink leading-none">Order</h1>
		</div>
		<span data-chrome class="text-11 font-mono text-mute pb-1">
			{#if state}{state.kitchen ? 'kitchen open' : 'kitchen closed'}{:else}&nbsp;{/if}
		</span>
	</div>

	<div class="grid gap-3 md:grid-cols-12">
		<!-- `note` is a chrome value and stays inside the 32-character ceiling. The first
		     version put the full street address here; it read as a label that had grown
		     into a sentence, and the `voice` gate named it. The address belongs on
		     /visit, at editorial size, where it is the answer rather than a caption. -->
		{#each [{ id: 'pickup', jp: '店頭', label: 'Pickup', note: location.label, href: external.order }, { id: 'delivery', jp: '配達', label: 'Delivery', note: 'Address at checkout', href: external.order }] as o (o.id)}
			<a
				href={o.href}
				class="md:col-span-6 flex flex-col gap-3 p-6 rounded-3 no-underline hairline-t hairline-b hairline-l hairline-r"
			>
				<span class="font-mincho text-96 fw-800 text-kin leading-none">{o.jp}</span>
				<div class="flex items-baseline justify-between gap-2">
					<span class="text-28 font-mincho text-ink">{o.label}</span>
					<span data-chrome class="text-11 uppercase tracking-wider text-mute">{o.note}</span>
				</div>
			</a>
		{/each}
	</div>

	<div class="flex flex-wrap items-center gap-3 mt-6 h-6 hairline-t">
		<a href="/menu/" data-chrome class="text-11 uppercase tracking-wider text-ink no-underline">Menu</a>
		<a href={location.phoneHref} data-chrome class="text-11 uppercase tracking-wider text-mute no-underline">
			{location.phone}
		</a>
		<!-- Not chrome. This is the shop's own sentence, quoted verbatim, and CLAUDE.md
		     exempts quoted copy from the neutral-voice rule — but not from the density
		     rule, so it is body text at 12px rather than a 46-character label. -->
		<span class="text-12 font-mono text-kin ml-auto">{location.note}</span>
	</div>
</section>
