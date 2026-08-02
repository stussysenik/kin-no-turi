<script>
	/**
	 * Where, when, and how to reach a person.
	 *
	 * One page, four blocks, no map iframe. A Google Maps embed is 900KB of third-party
	 * JavaScript, a cookie banner in some jurisdictions, and a frame that cannot follow
	 * the mode — to show a rectangle the visitor is going to tap out of anyway. A static
	 * address that is selectable, a phone number that dials, and a directions link that
	 * opens the map app they already use costs nothing and does the same job better.
	 */
	import { location, hours, locationsPending, counterState } from '$data/shop.js';
	import { onMount } from 'svelte';

	let state = $state(/** @type {ReturnType<typeof counterState> | null} */ (null));
	onMount(() => {
		state = counterState(new Date());
	});
</script>

<svelte:head>
	<title>Visit — Kin No Tori Ramen Bar, Atlanta</title>
	<meta name="description" content="650 Ponce de Leon Ave NE Ste 810A, Atlanta, Georgia 30308. Hours, phone, and directions." />
</svelte:head>

<section class="mx-auto max-w-page w-full px-3 pt-8">
	<div class="flex items-end justify-between gap-3 mb-6">
		<div class="flex flex-col">
			<p data-chrome class="m-0 text-11 uppercase tracking-wider text-mute">所在地</p>
			<h1 class="m-0 font-mincho text-64 fw-800 text-ink leading-none">Visit</h1>
		</div>
		<div class="flex items-center gap-1 pb-1">
			<span
				class="inline-block w-1 h-1 rounded-pill"
				style="background: {state?.open ? 'var(--matcha)' : 'var(--hanko)'}"
			></span>
			<span data-chrome class="text-11 uppercase tracking-wider text-mute">
				{#if !state}Hours{:else if state.kitchen}Open{:else if state.open}Last orders{:else}Closed{/if}
			</span>
		</div>
	</div>

	<div class="grid gap-6 md:grid-cols-12">
		<!-- Address ------------------------------------------------------------ -->
		<div class="md:col-span-5 flex flex-col gap-2">
			<h2 data-chrome class="m-0 text-11 uppercase tracking-wider text-mute h-3">{location.label}</h2>
			<p class="m-0 text-40 font-mincho text-ink leading-tight">{location.street}</p>
			<p class="m-0 text-20 font-mincho text-mute">
				{location.city}, {location.region} {location.postal}
			</p>
			<div class="flex gap-1 pt-1">
				<a
					href={location.maps}
					class="flex items-center h-3 px-3 rounded-1 bg-kin text-sumi no-underline text-11 fw-700 uppercase tracking-wider"
				>
					Directions
				</a>
				<a
					href={location.phoneHref}
					class="flex items-center h-3 px-3 rounded-1 text-ink no-underline text-11 uppercase tracking-wider hairline-t hairline-b hairline-l hairline-r"
				>
					Call
				</a>
			</div>
		</div>

		<!-- Hours -------------------------------------------------------------- -->
		<div class="md:col-span-4 flex flex-col">
			<h2 data-chrome class="m-0 text-11 uppercase tracking-wider text-mute h-3 hairline-b">Hours</h2>
			{#each hours as h (h.day)}
				<div
					class="flex items-baseline justify-between h-3 text-14 hairline-b"
					class:text-ink={state?.today.day === h.day}
					class:text-mute={state?.today.day !== h.day}
				>
					<span>{h.day}</span>
					<span class="font-mono text-12 tabular-nums">{h.open} – {h.close}</span>
				</div>
			{/each}
			<p class="m-0 pt-2 text-12 text-kin font-mono">{location.note}</p>
		</div>

		<!-- Contact ------------------------------------------------------------ -->
		<div class="md:col-span-3 flex flex-col">
			<h2 data-chrome class="m-0 text-11 uppercase tracking-wider text-mute h-3 hairline-b">Contact</h2>
			<a class="flex items-center h-3 text-14 text-ink no-underline hairline-b hover:text-kin" href={location.phoneHref}>
				{location.phone}
			</a>
			<a class="flex items-center h-3 text-14 text-ink no-underline hairline-b hover:text-kin" href="mailto:{location.email}">
				{location.email}
			</a>

			<h2 data-chrome class="m-0 mt-3 text-11 uppercase tracking-wider text-mute h-3 hairline-b">
				Other counters
			</h2>
			{#each locationsPending as l (l.label)}
				<div class="flex items-baseline justify-between h-3 text-14 text-mute hairline-b">
					<span>{l.label}</span>
					<span data-chrome class="text-11 font-mono">unverified</span>
				</div>
			{/each}
		</div>
	</div>
</section>
