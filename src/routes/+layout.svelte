<script>
	/**
	 * The shell every route sits inside.
	 *
	 * Load order matters and is not alphabetical: the UnoCSS reset first so nothing
	 * inherits a browser default, then `virtual:uno.css` for the generated atoms, then
	 * `tokens.css` last so the custom properties and the four base rules win over
	 * anything the reset asserted. Reversed, the reset flattens the type stack and the
	 * page renders in Times.
	 */
	import '@unocss/reset/tailwind.css';
	import 'virtual:uno.css';
	import '../styles/tokens.css';

	import Nav from '$ui/Nav.svelte';
	import Foot from '$ui/Foot.svelte';

	let { children } = $props();
</script>

<div class="min-h-screen flex flex-col bg-sumi text-ink font-gothic">
	<Nav />
	<main class="flex-1 w-full">
		{@render children()}
	</main>
	<Foot />
</div>
