# westness_site/media

Pure-Terrane responsive `<picture>` WebP variant generator (`ext/image` + BLAKE3 cache under
`static/processed_images/`).

## Permissions
- Only: `alloc, fs`

## Dependencies
- `std` (allow: `alloc, fs`)
- `ext/image` (allow: `alloc`)

## Limits
- Wasm size: <= 160 KB
- Memory: <= 128 MB
- Fuel: <= 500,000,000
- Max fn params: <= 10
- Max fn branches: <= 40
- Max file lines: <= 500
- Overflow: checked

## Behavior

### `mkdir_parents(path: bytes) -> unit`

Recursively creates parent directories for relative file path `path` via `(host fs.mkdir ...)`.

- Unchecked: `host filesystem directory creation side-effect`

### `build_responsive_picture(src: bytes, alt: bytes, sizes: bytes, cls: bytes, loading: bytes, fetchpriority: bytes, out_dir: bytes, skip_images: bool) -> bytes`

Generates a `<picture>` element for `src` (relative to `static/`) with BLAKE3-cached responsive
WebP variants encoded natively by `ext/image` and written to both `static/processed_images/` and
`<out_dir>/processed_images/`.

- Returns `len(result) >= 19`
