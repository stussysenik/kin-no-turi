<script>
	/**
	 * The chrome bar.
	 *
	 * 48px tall — two lattice rows — and it holds a 24px mark, five 24px links, a 24px
	 * mode control and one command, all on the same baseline. Density is the signal of a
	 * tool: the same five entries in their live nav occupy 96px and say less.
	 *
	 * `Home` is not a link. The mark is the way home, as it is in Figma, Linear, and every
	 * other surface the Face Law names. Spending a nav slot on the page the reader is
	 * already looking at is the cheapest thing to cut.
	 */
	import { page } from '$app/state';
	import Seal from '$ui/Seal.svelte';
	import Mode from '$ui/Mode.svelte';
	import { routes, external } from '$data/shop.js';

	let path = $derived(page.url.pathname);
</script>

<header
	data-chrome
	class="sticky top-0 z-50 w-full bg-sumi hairline-b backdrop-blur-md"
	style="background: color-mix(in oklab, var(--sumi) 88%, transparent)"
>
	<nav class="mx-auto max-w-page h-6 px-3 flex items-center gap-3" aria-label="Primary">
		<a href="/" class="flex items-center gap-1 no-underline text-ink" aria-label="Kin No Tori, home">
			<Seal size={24} drawn={false} />
			<span class="hidden sm:inline font-mincho text-14 fw-700 tracking-tight">Kin No Tori</span>
		</a>

		<ul class="flex items-center gap-0 list-none m-0 p-0 flex-1">
			{#each routes as r (r.href)}
				<li>
					<a
						href={r.href}
						class="flex items-center h-3 px-2 no-underline text-11 font-gothic uppercase tracking-wider transition-colors"
						class:text-ink={path === r.href}
						class:text-mute={path !== r.href}
						aria-current={path === r.href ? 'page' : undefined}
					>
						{r.label}
					</a>
				</li>
			{/each}
		</ul>

		<Mode />

		<!-- The one command in the chrome, and it is the one the shop is paid for. -->
		<a
			href={external.order}
			class="hidden sm:flex items-center h-3 px-2 rounded-1 bg-kin text-sumi no-underline text-11 font-gothic fw-700 uppercase tracking-wider"
		>
			Order
		</a>
	</nav>
</header>
