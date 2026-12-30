# westness_site/main

Pure-Terrane Slipform + Tarmac + `ext/image` static site generator CLI entrypoint for
`westness.cc` with build-time internal link & `#anchor` auditing (`ext/slipform/site_index`) and
built-in zero-Node local live-reload preview (`ext/slipform/serve`).

Supports optional CLI flags:
- `--out <dir>` (output directory; defaults to `public`)
- `--year YYYY` (override footer copyright year; defaults to current UTC year)
- `--skip-images` (skip encoding uncached WebP variants for rapid local iteration)
- `--serve` (start the Slipform live-reload preview server on `127.0.0.1` after building)
- `--port <N>` (preview server TCP port when `--serve` is enabled; defaults to `8080`)

## Permissions
- Only: `alloc, async, clock, fs, io, net, rng`

## Dependencies
- `std` (allow: `alloc, async, clock, fs, io, net, rng`)
- `ext/slipform` (allow: `alloc, async, clock, fs, io, net, rng`)
- `ext/image` (allow: `alloc`)
- `ext/browser` (allow: `alloc`)

## Limits
- Wasm size: <= 768 KB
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

### `parse_port_arg(args: bytes) -> int`

Parses an optional `--port <N>` CLI flag from `args`, clamping/falling back to `8080` when omitted
or outside `1..=65535`.

- Returns `1 <= result <= 65535`

| args | returns |
| --- | --- |
| "" | 8080 |
| "--serve --port 3000" | 3000 |
| "--serve --port 99999" | 8080 |

### `main(args: string) -> int`

Builds `westness.cc` into `public/` (or `--out <dir>`), audits all internal links and `#anchor`
fragments (returning `1` on any broken link), and optionally serves the generated site locally
when `--serve` is passed. Returns `0` on success.

- Returns `result == 0 or result == 1`
