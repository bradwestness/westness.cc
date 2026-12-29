# westness_site/main

Pure-Terrane Slipform + Tarmac + `ext/image` static site generator CLI entrypoint for
`westness.cc`.

Supports optional CLI flags:
- `--out <dir>` (output directory; defaults to `public`)
- `--year YYYY` (override footer copyright year; defaults to current UTC year)
- `--skip-images` (skip encoding uncached WebP variants for rapid local iteration)

## Permissions
- Only: `alloc, io, fs, clock`

## Dependencies
- `std` (allow: `alloc, io, fs, clock`)
- `ext/slipform` (allow: `alloc`)
- `ext/image` (allow: `alloc`)
- `ext/browser` (allow: `alloc`)

## Limits
- Wasm size: <= 512 KB
- Memory: <= 128 MB
- Fuel: <= 500,000,000
- Max fn params: <= 10
- Max fn branches: <= 40
- Max file lines: <= 500
- Overflow: checked

## Behavior

### `unix_secs_to_year(secs: int) -> bytes`

Converts non-negative Unix epoch seconds to a 4-digit UTC year string (`YYYY`).

- Given `secs >= 0`
- Returns `len(result) == 4`

| secs | returns |
| --- | --- |
| 0 | "1970" |
| 1735689600 | "2025" |

### `main(args: string) -> int`

Builds `westness.cc` into `public/` (or `--out <dir>`), returning `0` on success.

- Returns `result == 0 or result == 1`
