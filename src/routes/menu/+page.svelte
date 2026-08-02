<script>
	/**
	 * The menu — one page, every bowl, no dialog in front of it.
	 *
	 * Their live surface will not show a dish until a delivery address has been entered,
	 * which means the single most-wanted page on a restaurant site is behind a form. This
	 * is the same data as a document: prerendered HTML, readable with JavaScript off,
	 * linkable per section, and printable.
	 *
	 * Sections with no items render as named rows with a zero count. Naming what is
	 * missing is a record; hiding it is how a menu quietly loses a category.
	 */
	import { sections, sectionsPending, price, itemCount } from '$data/menu.js';
	import { shop } from '$data/shop.js';

	const all = [...sections, ...sectionsPending.map((s) => ({ ...s, items: [], verified: false }))];
</script>

<svelte:head>
	<title>Menu — Kin No Tori Ramen Bar</title>
	<meta name="description" content="Every bowl at Kin No Tori Ramen Bar, by broth. Tori paitan, yasai, appetizers, dessert, drink." />
</svelte:head>

<section class="mx-auto max-w-page w-full px-3 pt-8">
	<div class="flex items-end justify-between gap-3 mb-6">
		<div class="flex flex-col">
			<p data-chrome class="m-0 text-11 uppercase tracking-wider text-mute">{shop.name}</p>
			<h1 class="m-0 font-mincho text-64 fw-800 text-ink leading-none">Menu</h1>
		</div>
		<span data-chrome class="text-11 font-mono text-mute pb-1">{itemCount} items · {all.length} sections</span>
	</div>

	<!-- Section index. A jump list, not a filter: the whole document stays on screen. -->
	<nav data-chrome class="flex flex-wrap gap-0 mb-6 hairline-t hairline-b py-1" aria-label="Sections">
		{#each all as s (s.id)}
			<a
				href="#{s.id}"
				class="flex items-center h-3 px-2 text-11 uppercase tracking-wider no-underline"
				class:text-ink={s.items.length > 0}
				class:text-mute={s.items.length === 0}
			>
				{s.label}
			</a>
		{/each}
	</nav>

	{#each all as s (s.id)}
		<section id={s.id} class="mb-8 scroll-mt-8">
			<div class="flex items-baseline gap-2 h-6 hairline-b mb-3">
				<span class="font-mincho text-40 fw-700 text-kin leading-none">{s.jp}</span>
				<h2 class="m-0 text-28 font-mincho text-ink">{s.label}</h2>
				{#if s.note}
					<span data-chrome class="text-11 uppercase tracking-wider text-mute">{s.note}</span>
				{/if}
				<span data-chrome class="ml-auto text-11 font-mono text-mute">{s.items.length} items</span>
			</div>

			<div class="grid gap-x-6 gap-y-0 md:grid-cols-2">
				{#each s.items as i (i.name)}
					<article class="flex flex-col gap-0 py-2 hairline-b">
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
							<p class="m-0 pt-1 text-14 text-mute max-w-prose">{i.desc}{i.truncated ? '…' : ''}</p>
						{/if}
					</article>
				{/each}
			</div>
		</section>
	{/each}
</section>
