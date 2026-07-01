import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'

// Chrome 50 (2016) can't handle a few things Tailwind v3 still emits:
// - :where() selectors (Preflight base reset uses a handful)
// - nested calc(N * calc(1 - var(--tw-x-reverse))) used by space-x/space-y/divide-y
//   (confirmed on real Chrome 50 hardware: the rule parses and loads fine, but the
//   margin/border-width silently computes to nothing — plain calc(var()) works,
//   only the *nested* calc(calc()) form fails)
// This app never uses space-x-reverse/space-y-reverse/divide-y-reverse, so hardcoding
// the reverse variable to its default (0) is safe.
// Runs as a real postcss plugin (not a post-build hook) so Vite's content hash reflects
// the actual fixed output — a post-bundle hook left the filename identical across
// rebuilds even when the CSS content changed, which risks stale-cache confusion.
const chrome50Fixes = () => ({
  postcssPlugin: 'chrome50-fixes',
  OnceExit(root) {
    root.walkRules(rule => {
      if (rule.selector.includes(':where(')) {
        rule.selector = rule.selector.replace(/:where\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, '$1')
      }
    })
    root.walkDecls(decl => {
      let m
      if (decl.prop === 'margin-right' && (m = decl.value.match(/^calc\((.+) \* var\(--tw-space-x-reverse\)\)$/))) {
        decl.value = '0'
      } else if (decl.prop === 'margin-left' && (m = decl.value.match(/^calc\((.+) \* calc\(1 - var\(--tw-space-x-reverse\)\)\)$/))) {
        decl.value = m[1]
      } else if (decl.prop === 'margin-bottom' && (m = decl.value.match(/^calc\((.+) \* var\(--tw-space-y-reverse\)\)$/))) {
        decl.value = '0'
      } else if (decl.prop === 'margin-top' && (m = decl.value.match(/^calc\((.+) \* calc\(1 - var\(--tw-space-y-reverse\)\)\)$/))) {
        decl.value = m[1]
      } else if (decl.prop === 'border-bottom-width' && decl.value === 'calc(1px * var(--tw-divide-y-reverse))') {
        decl.value = '0'
      } else if (decl.prop === 'border-top-width' && decl.value === 'calc(1px * calc(1 - var(--tw-divide-y-reverse)))') {
        decl.value = '1px'
      }
    })
    root.walkDecls(/^--tw-(space-x|space-y|divide-y)-reverse$/, decl => decl.remove())
  },
})
chrome50Fixes.postcss = true

export default {
  plugins: [
    tailwindcss(),
    autoprefixer(),
    chrome50Fixes(),
  ],
}
