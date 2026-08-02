import adapter from '@sveltejs/adapter-static';

/**
 * SvelteKit configuration — static site generation.
 *
 * `adapter-static` with `prerender = true` in the root layout turns every route in
 * `src/routes` into a real directory of HTML at build time: `/menu` becomes
 * `build/menu/index.html`. That is what makes `kinnotori.com/menu` a URL a person can
 * paste, rather than a client-side route that only exists once JavaScript has run.
 *
 * `fallback: null` is deliberate. A fallback page is how an SPA fakes routes it did not
 * build; refusing one means a route that failed to prerender fails the build loudly
 * instead of shipping a blank shell to a customer looking for the hours.
 *
 * Cross-platform: the same component tree builds to `build/` for a CDN today, and the
 * adapter is the only line that changes for a Tauri or Capacitor shell later. Nothing
 * in `src/` knows which one it is running inside.
 */
export default {
  kit: {
    adapter: adapter({
      pages: 'build',
      assets: 'build',
      fallback: null,
      precompress: false,
      strict: true
    }),
    prerender: {
      // A dead internal link is a defect, not a warning: the menu is the product.
      handleHttpError: 'fail',
      handleMissingId: 'fail'
    },
    alias: {
      $data: 'src/lib/data',
      $gl: 'src/lib/gl',
      $ui: 'src/lib/ui'
    }
  }
};
