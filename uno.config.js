import { defineConfig, presetWind3 } from 'unocss';

/**
 * The atomic vocabulary — Tachyons ideology on the UnoCSS engine.
 *
 * Tachyons' claim is that a design system is a *closed set of single-purpose classes*,
 * and that the class list in the markup is therefore the design itself, readable in
 * place with no indirection. UnoCSS supplies the on-demand generator; this file supplies
 * the closure. Everything a page may say is named here, and nothing else is sayable.
 *
 * Two laws hold this file to that ideology, both gated by `verify.sh`:
 *
 *   1. `shortcuts` is empty and stays empty. A shortcut (`btn`, `card`) is a component
 *      wearing a class's clothes; the moment one exists the design stops living in the
 *      markup and starts living here, which is the exact indirection Tachyons removes.
 *   2. The theme is the only source of values. `bg-sumi` resolves; `bg-[#161C0F]` is a
 *      raw value and the `vocab` gate fails the build on it.
 *
 * Colour is declared here as a *reference* to a CSS custom property, never as a literal.
 * That single indirection is what makes two authored modes possible: `data-theme` swaps
 * the custom properties in `src/styles/tokens.css` and every atomic class follows,
 * without generating a second class for every colour in a `dark:` variant.
 */
export default defineConfig({
  presets: [presetWind3({ preflight: false })],

  // Law 1. Empty, and gated. See CLAUDE.md § Tachyons Ideology.
  shortcuts: {},

  theme: {
    /**
     * Five brand values and two neutrals. `sumi` (墨, ink) and `washi` (和紙, paper) are
     * the two surfaces; `hanko` (判子) is the seal red transcribed from their logo mark;
     * `kin` (金) is gold, the redesign's one addition — the shop's own name means golden
     * bird and the live site never spends it. `matcha` marks a single state: open now.
     */
    colors: {
      sumi: 'var(--sumi)',
      washi: 'var(--washi)',
      hanko: 'var(--hanko)',
      kin: 'var(--kin)',
      matcha: 'var(--matcha)',
      ink: 'var(--ink)',
      mute: 'var(--mute)',
      hair: 'var(--hair)',
      veil: 'var(--veil)'
    },

    /**
     * The 8px lattice, closed. Named by step count so a class states its own arithmetic:
     * `p-3` is three lattice units, 24px, the same 24px as a control's height. `h` is the
     * hairline half-step, the only sub-8 value that exists, and it exists because a 1px
     * rule between two 8px rows is what makes the rhythm visible at all.
     */
    spacing: {
      h: '4px',
      0: '0px',
      1: '8px',
      2: '16px',
      3: '24px',
      4: '32px',
      5: '40px',
      6: '48px',
      8: '64px',
      10: '80px',
      12: '96px',
      16: '128px',
      20: '160px',
      24: '192px',
      32: '256px'
    },

    /**
     * Two registers, and the gap between them is the point. 11/12/14 is chrome — labels,
     * values, commands, all set in the gothic. 20/28/40/64/96 is editorial — the shop's
     * own words, set in the mincho. There is no 16px: a 16px string is chrome that grew
     * or editorial that shrank, and either way it has lost its register.
     */
    fontSize: {
      11: ['11px', { 'line-height': '16px', 'letter-spacing': '0.06em' }],
      12: ['12px', { 'line-height': '16px', 'letter-spacing': '0.04em' }],
      14: ['14px', { 'line-height': '24px', 'letter-spacing': '0.01em' }],
      20: ['20px', { 'line-height': '32px', 'letter-spacing': '0em' }],
      28: ['28px', { 'line-height': '40px', 'letter-spacing': '-0.01em' }],
      40: ['40px', { 'line-height': '48px', 'letter-spacing': '-0.02em' }],
      64: ['64px', { 'line-height': '64px', 'letter-spacing': '-0.03em' }],
      96: ['96px', { 'line-height': '96px', 'letter-spacing': '-0.04em' }]
    },

    fontFamily: {
      mincho: 'var(--face-mincho)',
      gothic: 'var(--face-gothic)',
      mono: 'var(--face-mono)'
    },

    // 2–6px. A radius past 6px reads as a consumer app; past 12px it reads as a toy.
    borderRadius: { none: '0', 1: '2px', 2: '4px', 3: '6px', pill: '999px' },

    // The magnetic grid: 12 columns, one gutter value, and it is a lattice step.
    gridTemplateColumns: {
      12: 'repeat(12, minmax(0, 1fr))',
      bowl: 'minmax(0, 7fr) minmax(0, 5fr)',
      row: 'max-content minmax(0, 1fr) max-content'
    },

    // Snapping happens against these, never against a magic number in a component.
    maxWidth: { page: '1440px', column: '640px', prose: '52ch' },

    animation: {
      keyframes: {
        rise: '{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
        draw: '{to{stroke-dashoffset:0}}'
      },
      durations: { rise: '480ms', draw: '1600ms' },
      timingFns: {
        rise: 'cubic-bezier(.22,.61,.36,1)',
        draw: 'cubic-bezier(.65,0,.35,1)'
      },
      fillMode: { rise: 'both', draw: 'forwards' }
    }
  },

  /**
   * Two rules the preset cannot express. Both are mechanism, not decoration:
   * `hairline` resolves to a true device pixel on retina (0.5px), which is the
   * difference between a rule that looks drawn and one that looks printed; `lattice`
   * paints the 8px grid itself, so the layout can be checked against the law it claims
   * to obey without opening a devtools overlay.
   */
  rules: [
    ['hairline-b', { 'border-bottom': '1px solid var(--hair)' }],
    ['hairline-t', { 'border-top': '1px solid var(--hair)' }],
    ['hairline-r', { 'border-right': '1px solid var(--hair)' }],
    ['hairline-l', { 'border-left': '1px solid var(--hair)' }],
    [
      'lattice',
      {
        'background-image':
          'linear-gradient(to right, var(--hair) 1px, transparent 1px), linear-gradient(to bottom, var(--hair) 1px, transparent 1px)',
        'background-size': '8px 8px'
      }
    ]
  ],

  // Chrome is never selectable; a caret in a label is a surface that thinks it is a form.
  variants: [],

  content: {
    pipeline: {
      include: [/\.(svelte|html|js)($|\?)/]
    }
  }
});
