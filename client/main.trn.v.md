# westness_site_client/main

Pure-Terrane browser WebAssembly controller (`Only: alloc, dom`) replacing `static/scripts/site.js`
on `westness.cc`.

## Permissions
- Only: `alloc, dom`

## Dependencies
- `std/core` (allow: `pure`)
- `std/alloc` (allow: `alloc`)
- `ext/browser` (allow: `alloc, dom`)

## Limits
- Wasm size: <= 64 KB
- Memory: <= 2 MB
- Fuel: <= 2,000,000
- Max fn params: <= 10
- Max fn branches: <= 35
- Max file lines: <= 500
- Overflow: checked

## Behavior

### `mount() -> unit`

Wires the 3-way system-aware `#theme-toggle` button via `ext/browser/ux::mount_theme_toggle` and
mounts the interactive 3D Cover-Flow project showcase (`[data-album-showcase]`) when present on
the page.

- Unchecked: `browser DOM event listeners, RAF, and layout host FFI`
