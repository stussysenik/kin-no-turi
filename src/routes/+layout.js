/**
 * Every route is prerendered. There is no server.
 *
 * `trailingSlash: 'always'` is what turns `/menu` into `build/menu/index.html` instead of
 * `build/menu.html`. Both serve, but only the directory form survives being dropped on a
 * plain static host, an S3 bucket, or a Tauri bundle's local filesystem without a rewrite
 * rule — and the whole reason for choosing SSG here was that the artifact should not need
 * one.
 */
export const prerender = true;
export const trailingSlash = 'always';
