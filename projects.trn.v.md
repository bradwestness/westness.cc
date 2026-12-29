# westness_site/projects

Pure, Z3-verified (`Only: alloc`) TOML `[[extra.projects]]` frontmatter parser for `content/_index.md`.

## Permissions
- Only: `alloc`

## Dependencies
- `std` (allow: `alloc`)

## Limits
- Wasm size: <= 32 KB
- Memory: <= 4 MB
- Fuel: <= 20,000,000
- Max fn params: <= 10
- Max fn branches: <= 40
- Max file lines: <= 450
- Overflow: checked

## Behavior

### `parse_index_description(md: bytes) -> bytes`

Extracts the top-level `description = "..."` field from `content/_index.md` frontmatter.

- Returns `len(result) >= 1`

| md | returns |
| --- | --- |
| "+++\ndescription = \"Hello\"\n+++\n" | "Hello" |
| "+++\ntitle = \"Projects\"\n+++\n" | "Open-source projects by Brad Westness." |

### `parse_projects_blob(md: bytes) -> bytes`

Parses all `[[extra.projects]]` blocks from `content/_index.md` into `\x1d`-delimited records
whose `\x1e`-delimited fields are: `0=name`, `1=url`, `2=repo`, `3=post`, `4=image`,
`5=image_alt`, `6=image_style`, `7=tags_nl`, `8=description`.

- Returns `len(result) >= 0`

| md | returns |
| --- | --- |
| "" | "" |
| "+++\n[[extra.projects]]\nname = \"Demo\"\n+++\n" | "Demo\x1e\x1e\x1e\x1e\x1e\x1e\x1e\x1e" |

### `count_projects(blob: bytes) -> int`

Counts the number of project records in `blob`.

- Returns `result >= 0`

| blob | returns |
| --- | --- |
| "" | 0 |
| "Demo" | 1 |

### `record_field(rec: bytes, field_idx: int) -> bytes`

Returns the `field_idx`-th `\x1e`-delimited field of project record `rec`, or `""` if out of range.

- Given `field_idx >= 0`
- Returns `len(result) >= 0`

| rec | field_idx | returns |
| --- | --- | --- |
| "Alpha\x1eBeta" | 0 | "Alpha" |
| "Alpha\x1eBeta" | 1 | "Beta" |
| "Alpha\x1eBeta" | 2 | "" |
