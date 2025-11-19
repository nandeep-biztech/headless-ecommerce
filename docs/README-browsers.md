# Browser Support and Build Targets

This project ships a modern frontend built with Next.js and React. To reduce legacy polyfills and transpilation overhead (and to improve bundle size / performance), the repository now includes a `.browserslistrc` that targets modern, widely-used browsers.

What changed

- `.browserslistrc`: targets the last 2 major versions of popular browsers + >0.5% usage, excludes `IE 11` and `op_mini`.
- `tsconfig.json`: updated `target` to `ES2022` and `lib` to `ES2022` to avoid TypeScript downleveling to older JS that triggers helpers/polyfills.

Why this helps

- Tools like SWC/Babel will avoid injecting polyfills for modern language features (e.g., `Array.at`, `Object.fromEntries`, `String.prototype.trimStart/End`) when they know the target browsers support them.
- This can reclaim ~10–20 KiB of legacy helpers and polyfills from client bundles and reduce parse/compile time in the browser, improving LCP and other metrics.

Trade-offs

- Narrowing targets reduces support for older browsers. If you must support older enterprise browsers (IE11, old Android WebView, etc.) you should not apply these changes or you should add conditional polyfills.
- If you must support a small percentage of users on older browsers, prefer conditional dynamic polyfills: only load polyfills for browsers that need them.

How to test locally

1. Install dependencies and build with bundle analyzer enabled:

```bash
npm install
NEXT_PUBLIC_ANALYZE=true npm run build
```

2. Inspect the analyzer output (console will print a link or check `.next/analyze` depending on your setup).

3. Run Lighthouse for the homepage and check "Legacy JavaScript" savings and LCP improvements.

If you want me to run the build and produce the bundle analysis here, tell me and I'll run it and report the exact bundle savings and the modules responsible for any remaining legacy helpers.
