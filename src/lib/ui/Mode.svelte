<script>
	/**
	 * The mode control.
	 *
	 * A segmented pair, not a switch. A switch has one label and two meanings, so the
	 * reader has to work out whether it shows the state or the action; two labelled
	 * segments show both states and mark which one is true, which is the Face Law rule
	 * that a control shows the value it holds.
	 *
	 * The value written to `localStorage` is the *chosen* mode, never the resolved one.
	 * Writing the resolved mode would freeze a visitor into whatever their OS happened to
	 * be doing the first time they arrived, and they would never track it again.
	 */
	import { onMount } from 'svelte';

	let mode = $state('night');

	onMount(() => {
		mode = document.documentElement.dataset.theme || 'night';
	});

	/** @param {string} next */
	function set(next) {
		mode = next;
		document.documentElement.dataset.theme = next;
		localStorage.setItem('kin-mode', next);
	}
</script>

<div
	data-chrome
	class="flex items-center gap-0 h-3 p-0 rounded-1 hairline-b hairline-t hairline-l hairline-r overflow-hidden"
	role="group"
	aria-label="Mode"
>
	{#each [{ id: 'day', label: 'Day' }, { id: 'night', label: 'Night' }] as m (m.id)}
		<button
			type="button"
			class="h-3 px-2 text-11 font-gothic uppercase tracking-wider cursor-pointer bg-transparent b-0 transition-colors"
			class:text-sumi={mode === m.id}
			class:bg-kin={mode === m.id}
			class:text-mute={mode !== m.id}
			aria-pressed={mode === m.id}
			onclick={() => set(m.id)}
		>
			{m.label}
		</button>
	{/each}
</div>
