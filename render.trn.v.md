# westness_site/render

Pure, Z3-verified (`Only: alloc`) HTML, OpenGraph/Twitter SEO, Schema.org `@graph` JSON-LD,
and `sitemap.xml` renderers for `westness.cc`.

## Permissions
- Only: `alloc`

## Dependencies
- `std` (allow: `alloc`)
- `ext/slipform` (allow: `alloc`)

## Limits
- Wasm size: <= 64 KB
- Memory: <= 8 MB
- Fuel: <= 50,000,000
- Max fn params: <= 10
- Max fn branches: <= 40
- Max file lines: <= 450
- Overflow: checked

## Behavior

### `render_tabs_html(blob: bytes) -> bytes`

Renders `<button role="tab" class="scrubber-tab">` controls for every project in `blob`.

- Returns `len(result) >= 0`

| blob | returns |
| --- | --- |
| "" | "" |
| "Demo\x1e\x1e\x1e\x1e\x1e\x1e\x1e\x1e" | "                <button type=\"button\" role=\"tab\" class=\"scrubber-tab is-active\" data-album-tab=\"0\" data-label=\"Demo\" aria-selected=\"true\" aria-controls=\"project-panel-0\">Demo</button>\n" |

### `render_panels_html(blob: bytes, count: int) -> bytes`

Renders `<article class="project-detail" role="tabpanel">` panels for every project in `blob`.

- Given `count >= 0`
- Returns `len(result) >= 0`
- Returns `len(blob) == 0 or len(result) > 0`

| blob | count | returns |
| --- | --- | --- |
| "" | 0 | "" |

### `render_index_seo_html(desc: bytes, blob: bytes, count: int) -> bytes`

Renders `<title>`, meta description, canonical, OpenGraph, Twitter Card, and Schema.org `@graph`
(`Person`, `WebSite`, `CollectionPage` + `ItemList` of `SoftwareSourceCode`) JSON-LD tags for the
homepage.

- Given `count >= 0`
- Returns `len(result) >= 64`

### `render_404_seo_html() -> bytes`

Renders `<title>`, meta description, and `noindex` meta tag for `404.html`.

- Returns `len(result) >= 32`

### `render_sitemap_xml() -> bytes`

Renders `sitemap.xml` for `https://westness.cc/`.

- Returns `len(result) >= 32`
