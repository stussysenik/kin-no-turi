import { sveltekit } from '@sveltejs/kit/vite';
import UnoCSS from 'unocss/vite';

/**
 * Build pipeline.
 *
 * UnoCSS runs *before* SvelteKit so the atomic engine sees the raw `class="..."`
 * attributes in `.svelte` files before the compiler rewrites them into scoped classes.
 * Reversed, the scanner finds nothing and every utility silently disappears — the most
 * common way an atomic setup ships an unstyled page while every gate stays green.
 *
 * `.frag` and `.vert` are hand-written GLSL and stay that way: `assetsInclude` makes
 * Vite treat them as assets so `import src from './broth.frag?raw'` returns the source
 * text verbatim, with no transform between what is typed and what the GPU compiles.
 */
export default {
  plugins: [UnoCSS(), sveltekit()],
  assetsInclude: ['**/*.frag', '**/*.vert'],
  server: { host: '127.0.0.1', port: 4321 },
  build: {
    target: 'es2022',
    // The pitch is that this is lighter than what it replaces. `weight` gates the claim.
    reportCompressedSize: true
  }
};
