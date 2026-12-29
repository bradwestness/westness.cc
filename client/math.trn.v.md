# westness_site_client/math

Pure, Z3-verified fixed-point Cover-Flow math, CSS transform/opacity/scrubber formatting, and
query-string/range-input parsers (`Only: alloc`) using milli-unit integers (`1000 == 1.000`).

## Permissions
- Only: `alloc`

## Dependencies
- `std/core` (allow: `pure`)
- `std/alloc` (allow: `alloc`)

## Limits
- Wasm size: <= 32 KB
- Memory: <= 1 MB
- Fuel: <= 1,000,000
- Max fn params: <= 10
- Max fn branches: <= 35
- Max file lines: <= 500
- Overflow: checked

## Behavior

### `clamp_i64(v: int, lo: int, hi: int) -> int`

Clamps `v` into `[lo, hi]`.

- Given `lo <= hi`
- Returns `result >= lo and result <= hi`

| v | lo | hi | returns |
| --- | --- | --- | --- |
| -5 | 0 | 13 | 0 |
| 4 | 0 | 13 | 4 |
| 20 | 0 | 13 | 13 |

### `round_milli(pos_m: int) -> int`

Rounds a non-negative milli-unit position (`1000 == 1.000`) to the nearest integer index.

- Given `pos_m >= 0 and pos_m <= 1000000`
- Returns `result >= 0 and result <= 1000`

| pos_m | returns |
| --- | --- |
| 0 | 0 |
| 499 | 0 |
| 500 | 1 |
| 2750 | 3 |

### `parse_milli(s: bytes) -> int`

Parses a non-negative decimal string (e.g. `"3.452"`) into milli-units (`3452`), or returns `-1`
if `s` contains no leading digits.

- Returns `result >= -1 and result <= 1000000`

| s | returns |
| --- | --- |
| "0" | 0 |
| "3.452" | 3452 |
| "12.5" | 12500 |
| "" | -1 |

### `parse_project_param(search: bytes, max_idx: int) -> int`

Parses `?project=N` (or `&project=N`) from `location.search` and clamps to `[0, max_idx]`,
defaulting to `0` when absent or invalid.

- Given `max_idx >= 0 and max_idx <= 1000`
- Returns `result >= 0 and result <= max_idx`

| search | max_idx | returns |
| --- | --- | --- |
| "" | 13 | 0 |
| "?project=5" | 13 | 5 |
| "?foo=1&project=99" | 13 | 13 |
| "?project=abc" | 13 | 0 |

### `format_fixed(val_scaled: int, decimals: int) -> bytes`

Formats a signed integer scaled by `10^decimals` (`decimals` in `1..=3`) as a decimal string.

- Given `decimals >= 1 and decimals <= 3`
- Returns `len(result) >= 3`

| val_scaled | decimals | returns |
| --- | --- | --- |
| 0 | 1 | "0.0" |
| -1050 | 1 | "-105.0" |
| 779 | 3 | "0.779" |
| 1000 | 3 | "1.000" |

### `format_cover_transform(delta_m: int, cover_w: int) -> bytes`

Computes the 3D CSS `transform` string for a Cover-Flow item at milli-unit offset `delta_m`
(`item_index * 1000 - pos_m`) and tile pixel width `cover_w`.

- Returns `len(result) >= 32`

| delta_m | cover_w | returns |
| --- | --- | --- |
| 0 | 220 | "translate(-50%, -50%) translate3d(0.0px, 0px, 0.0px) rotateY(0.00deg) scale(1.000)" |
| 1000 | 220 | "translate(-50%, -50%) translate3d(206.8px, 0px, -105.0px) rotateY(-32.00deg) scale(0.870)" |

### `format_cover_opacity(delta_m: int) -> bytes`

Computes the clamped `[0.000, 1.000]` CSS opacity string for a Cover-Flow item at `delta_m`.

- Returns `len(result) >= 5`

| delta_m | returns |
| --- | --- |
| 0 | "1.000" |
| 1000 | "0.779" |
| 4000 | "0.000" |

### `cover_z_index(delta_m: int) -> int`

Computes the integer `z-index` (`round(100 - |delta| * 10)`) for a Cover-Flow item at `delta_m`.

| delta_m | returns |
| --- | --- |
| 0 | 100 |
| 1000 | 90 |
| -2000 | 80 |

### `format_scrubber_pct(pos_m: int, max_idx: int) -> bytes`

Formats the CSS `--scrubber-progress` percentage string (e.g. `"50.00%"`).

- Given `max_idx >= 0 and max_idx <= 1000`
- Returns `len(result) >= 5`

| pos_m | max_idx | returns |
| --- | --- | --- |
| 0 | 13 | "0.00%" |
| 5000 | 10 | "50.00%" |
| 13000 | 13 | "100.00%" |

### `format_counter(idx: int, count: int) -> bytes`

Formats the 2-digit counter string `"01 / 14"`.

- Given `idx >= 0 and idx <= 999 and count >= 0 and count <= 999`
- Returns `len(result) >= 7`

| idx | count | returns |
| --- | --- | --- |
| 0 | 14 | "01 / 14" |
| 13 | 14 | "14 / 14" |
