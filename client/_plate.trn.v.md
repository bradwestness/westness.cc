# westness_site_client

Pure-Terrane, Z3-verified browser WebAssembly controller (`Only: alloc, dom`) powering all
client-side interactivity on **[westness.cc](https://westness.cc)** via `ext/browser/{js,ux}`
and `terrane.boot.mjs` — zero hand-written UI JavaScript:
- 3-way system-aware color theme switcher (`#theme-toggle`, `matchMedia`, `localStorage`)
- Interactive 3D Cover-Flow project showcase (`[data-album-showcase]`) with smooth RAF spring
  easing, reduced-motion support, tabs, prev/next buttons, range scrubber, pointer drag/swipe,
  keyboard navigation, horizontal trackpad wheel scrubbing, resize relayout, and `?project=N`
  deep linking

## Permissions
- Only: `alloc, dom`

## Dependencies
- `std/core` (allow: `pure`)
- `std/alloc` (allow: `alloc`)
- `ext/browser` (allow: `alloc, dom`)

## Entrypoint
- `main::mount`

## Limits
- Wasm size: <= 64 KB
- Memory: <= 2 MB
- Fuel: <= 2,000,000
- Max fn params: <= 10
- Max fn branches: <= 35
- Max file lines: <= 500
- Overflow: checked
