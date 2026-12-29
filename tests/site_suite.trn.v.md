# westness_site/tests/site_suite

Native unit test suite for `westness_site` (`Only: alloc`) verifying TOML `[[extra.projects]]`
frontmatter parsing, Cover-Flow tab/panel rendering, Schema.org `@graph` JSON-LD generation,
404 SEO metadata, and `sitemap.xml`.

## Permissions
- Only: `alloc`

## Dependencies
- `std` (allow: `alloc`)
- `ext/slipform` (allow: `alloc`)
- `westness_site` (allow: `alloc`)

## Limits
- Wasm size: <= 128 KB
- Memory: <= 8 MB
- Fuel: <= 50,000,000
- Overflow: checked

## Tests

### `test_projects_parser_and_render() -> bool`

Verifies parsing multiple `[[extra.projects]]` blocks, tab/panel HTML generation with 2-digit
indices and XSS escaping, Schema.org JSON-LD `CollectionPage`/`ItemList`, 404 SEO, and
`sitemap.xml`.
