# westness_site_client/render

Pure-Terrane Cover-Flow DOM state synchronization and `requestAnimationFrame` spring-easing
controller (`Only: alloc, dom`) for `westness.cc`.

## Permissions
- Only: `alloc, dom`

## Dependencies
- `std/core` (allow: `pure`)
- `std/alloc` (allow: `alloc`)
- `ext/browser` (allow: `alloc, dom`)

## Limits
- Wasm size: <= 32 KB
- Memory: <= 2 MB
- Fuel: <= 2,000,000
- Max fn params: <= 10
- Max fn branches: <= 35
- Max file lines: <= 450
- Overflow: checked

## Behavior

### `sync_active_meta(idx: int) -> unit`

Updates active project index, ARIA attributes, tab selection, panel visibility/inert state,
prev/next button disabled state, and optional counter text.

- Unchecked: `browser DOM attribute and classList mutations`

### `render_pos(pos_m: int) -> unit`

Applies 3D CSS `transform`, `opacity`, and `zIndex` to every Cover-Flow item at milli-unit
position `pos_m`, updates the range scrubber, and syncs active metadata when the nearest item
changes.

- Unchecked: `browser DOM style mutations and offsetWidth measurement`

### `tick_frame() -> unit`

Advances one spring-easing `requestAnimationFrame` tick toward `tgtPos`, respecting
`prefers-reduced-motion`.

- Unchecked: `browser requestAnimationFrame host FFI`

### `animate_to(next_m: int) -> unit`

Starts smooth animation (or immediate jump under reduced motion) to clamped milli-unit position
`next_m`.

- Unchecked: `browser requestAnimationFrame and matchMedia host FFI`

### `set_immediate(next_m: int) -> unit`

Cancels any in-flight animation frame and snaps immediately to clamped milli-unit position
`next_m`.

- Unchecked: `browser cancelAnimationFrame and DOM style mutations`
