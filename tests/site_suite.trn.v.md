# westness_site/tests/site_suite

Native unit test suite for `westness_site` (`Only: alloc`) verifying TOML `[[extra.projects]]`
frontmatter parsing, Cover-Flow tab/panel rendering, OpenGraph/Twitter meta (`blog_og_meta`),
Schema.org `@graph` JSON-LD generation, 404 SEO metadata, `sitemap.xml`, and build-time internal
link & `#anchor` auditing (`ssg_check_links`).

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
indices and XSS escaping, `blog_og_meta` OpenGraph/Twitter/canonical tags + custom
`og:image:width`/`height`/`alt`, Schema.org JSON-LD `CollectionPage`/`ItemList`, 404 SEO, and
`sitemap.xml`.

### `test_link_audit() -> bool`

Verifies `collect_html_ids` and `audit_site_links` pass on valid internal links, static manifest
links, and `#anchor` references, and report broken internal pages and missing `#anchor` targets.
