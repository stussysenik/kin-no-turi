<script>
	/**
	 * The footer, which is really the second nav.
	 *
	 * Strangeways puts the three things a visitor most often leaves to find — phone,
	 * email, address — across the bottom of every page in one band, and it is the single
	 * best structural idea on their site. Same here, with the hours added, because a
	 * restaurant's footer answers "can I go now" more often than any other question on
	 * the page.
	 */
	import { location, hours, routes, shop } from '$data/shop.js';
</script>

<footer class="w-full hairline-t mt-16">
	<div class="mx-auto max-w-page px-3 py-8 grid gap-6 md:grid-cols-12">
		<div class="md:col-span-4 flex flex-col gap-2">
			<p class="m-0 font-mincho text-28 fw-700 text-ink">{shop.kanji}</p>
			<p class="m-0 text-14 text-mute font-gothic">{shop.name} {shop.kind}</p>
			<p class="m-0 text-12 text-kin font-gothic">{location.note}</p>
		</div>

		<div class="md:col-span-4 flex flex-col gap-1">
			<p data-chrome class="m-0 text-11 uppercase tracking-wider text-mute font-gothic">Contact</p>
			<a class="text-14 text-ink no-underline hover:text-kin" href={location.phoneHref}>{location.phone}</a>
			<a class="text-14 text-ink no-underline hover:text-kin" href="mailto:{location.email}">{location.email}</a>
			<a class="text-14 text-ink no-underline hover:text-kin" href={location.maps}>
				{location.street}, {location.city}, {location.region} {location.postal}
			</a>
		</div>

		<div class="md:col-span-4 flex flex-col gap-1">
			<p data-chrome class="m-0 text-11 uppercase tracking-wider text-mute font-gothic">Hours</p>
			{#each hours as h (h.day)}
				<div class="flex items-baseline justify-between h-3 text-12 font-mono">
					<span class="text-mute">{h.short}</span>
					<span class="text-ink tabular-nums">{h.open} – {h.close}</span>
				</div>
			{/each}
		</div>
	</div>

	<div class="mx-auto max-w-page px-3 pb-6 flex flex-wrap items-center gap-3 hairline-t pt-3">
		{#each routes as r (r.href)}
			<a
				data-chrome
				href={r.href}
				class="text-11 uppercase tracking-wider text-mute no-underline hover:text-ink font-gothic"
			>
				{r.label}
			</a>
		{/each}
	</div>
</footer>
