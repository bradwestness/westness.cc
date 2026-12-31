# westness_site/render

Pure, Z3-verified (`Only: alloc`) typed `Project` model builders, Tarmac Cover-Flow HTML
partial renderers (`views/partials/project_{tabs,panels,tags}`), OpenGraph/Twitter SEO
(`ext/slipform/feed::blog_og_meta`), Schema.org `@graph` JSON-LD, `sitemap.xml`, and build-time
internal link & `#anchor` auditing (`ext/slipform/site_index::ssg_check_links`) for `westness.cc`.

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

### `make_project(rec: bytes, idx: int, count: int, picture_html: bytes) -> westness_site/models::Project`

Converts a single `\x1e`-delimited project record `rec` at 0-based position `idx` of `count`
(plus optional pre-rendered responsive `<picture>` HTML) into a typed `westness_site/models::Project`
struct with normalized Tarmac-rendered tags HTML (`views/partials/project_tags`), stripped host,
and zero-padded 2-digit index label.

- Given `idx >= 0 and count >= 0`
- Unchecked: `typed struct construction for Tarmac views`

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

Renders `<title>`, meta description, canonical, OpenGraph, Twitter Card (via
`ext/slipform/feed::blog_og_meta` plus `og:locale`, `og:image:type`/`width`/`height`/`alt`, and
`twitter:image:alt`), and Schema.org `@graph` (`Person`, `WebSite`, `CollectionPage` + `ItemList`
of `SoftwareSourceCode`) JSON-LD tags for the homepage.

- Given `count >= 0`
- Returns `len(result) >= 64`

### `render_404_seo_html() -> bytes`

Renders `<title>`, meta description, and `noindex` meta tag for `404.html`.

- Returns `len(result) >= 32`

### `render_sitemap_xml() -> bytes`

Renders `sitemap.xml` for `https://westness.cc/`.

- Returns `len(result) >= 32`

### `collect_html_ids(slug: bytes, html: bytes) -> bytes`

Scans rendered `html` for `id="..."` attributes and returns tab-delimited `<slug>\t<id>\n` rows
suitable for `ext/slipform/site_index::ssg_check_links`.

- Returns `len(result) >= 0`

| slug | html | returns |
| --- | --- | --- |
| "Home" | "" | "" |
| "Home" | "<main id=\"content\"><h1 id=\"top\">Hi</h1></main>" | "Home\tcontent\nHome\ttop\n" |
| "Home" | "<div data-id=\"skip\" id=\"ok\"></div>" | "Home\tok\n" |

### `audit_site_links(idx_html: bytes, html_404: bytes, disc_html: bytes, extra_pages_nl: bytes) -> bytes`

Audits all internal `href="..."` links and `#anchor` fragments across `Home`, `404`, and `discord`
rendered HTML pages via `ext/slipform/site_index::ssg_check_links` using all collected `id="..."`
attributes and `extra_pages_nl` static asset paths. Returns newline-delimited broken link
diagnostics, or `""` when every internal link and anchor resolves cleanly.

- Returns `len(result) >= 0`

| idx_html | html_404 | disc_html | extra_pages_nl | returns |
| --- | --- | --- | --- | --- |
| "<a href=\"#content\">Skip</a><main id=\"content\"></main>" | "<a href=\"/\">Home</a>" | "<a href=\"https://discord.gg/x\">Join</a>" | "" | "" |
| "<a href=\"#missing\">Bad</a>" | "" | "" | "" | "Home: broken link '#missing'\n" |
| "<a href=\"/nope/\">Bad</a>" | "" | "" | "" | "Home: broken link '/nope/'\n" |
