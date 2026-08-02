<script>
	/**
	 * The centrepiece.
	 *
	 * A canvas, an optional video behind it, and a 24px readout of the frame time. The
	 * readout is not a debug artefact left in by accident — it is the pitch. A restaurant
	 * owner being shown a redesign has no way to judge "GPU bound"; a number that says
	 * 8.2ms while the surface moves under their cursor is the same claim, checkable.
	 *
	 * `src` is undefined until the shop supplies footage. That is deliberate: the shader
	 * draws its own field when there is no texture, so the page is complete today and
	 * strictly better the day an asset lands, with no code change. Filed to ASSET.
	 *
	 * @type {{ src?: string, poster?: string, ratio?: string }}
	 */
	let { src = undefined, poster = undefined, ratio = '16 / 9' } = $props();

	import { onMount } from 'svelte';
	import { mountBroth } from '$gl/broth.js';

	/** @type {HTMLCanvasElement} */ let canvas;
	/** @type {HTMLVideoElement | undefined} */ let video = $state();

	let ms = $state(0);
	let supported = $state(true);

	onMount(() => {
		const rig = mountBroth({ canvas, video });
		supported = rig.supported;

		// Sampled once a second, not every frame. A readout that updates at 60Hz is
		// unreadable, and reading the median 60 times a second to display it would be the
		// one piece of per-frame CPU work this whole component was built to avoid.
		const tick = setInterval(() => {
			ms = rig.frameMs();
			// The `frame` gate in verify.sh reads this. Published rather than asserted.
			Object.assign(globalThis, { __kinFrame: ms });
		}, 1000);

		return () => {
			clearInterval(tick);
			rig.destroy();
		};
	});
</script>

<figure class="relative m-0 w-full overflow-hidden rounded-3 bg-sumi" style="aspect-ratio: {ratio}">
	{#if src}
		<!-- svelte-ignore a11y_media_has_caption -->
		<video
			bind:this={video}
			class="absolute inset-0 h-full w-full object-cover"
			class:opacity-0={supported}
			{src}
			{poster}
			muted
			loop
			playsinline
			autoplay
			preload="auto"
		></video>
	{/if}

	<canvas bind:this={canvas} class="absolute inset-0 h-full w-full block" aria-hidden="true"></canvas>

	<!-- The state corner. 10 of the 60/30/10, and it holds exactly one value. -->
	<figcaption
		data-chrome
		class="absolute bottom-2 left-2 flex items-center gap-1 h-3 px-2 rounded-1 text-11 font-mono text-mute"
		style="background: var(--veil)"
	>
		<span class="inline-block w-1 h-1 rounded-pill" style="background: var(--matcha)"></span>
		{#if !supported}
			WebGL2 absent · video
		{:else if ms}
			{ms.toFixed(1)} ms · GPU
		{:else}
			measuring
		{/if}
	</figcaption>
</figure>
