# westness_site

Pure-Terrane static site generator for **[westness.cc](https://westness.cc)** powered by
**Slipform** (`ext/slipform/{blog,feed,site_index,serve}`), **Tarmac** (`views/*.trn.html`),
**Pure-Terrane Image & WebP Processing** (`ext/image/{core,webp}`), and a pure-Terrane browser
WebAssembly UI controller (`client/`, `Only: alloc, dom`) — zero Zola, zero Node.js, zero Python,
zero hand-written UI JS.

## Permissions
- Only: `alloc, async, clock, dom, fs, io, net, rng`

## Dependencies
- `std` (allow: `alloc, async, clock, fs, io, net, rng`)
- `ext/slipform` (allow: `alloc, async, clock, fs, io, net, rng`)
- `ext/image` (allow: `alloc`)
- `ext/browser` (allow: `alloc, dom`)

## Entrypoint
- `main`

## Models

### `Project`
- `name: string`
- `url: string`
- `repo: string`
- `post: string`
- `host: string`
- `description: string`
- `tags_html: string`
- `index_label: string`
- `image_style: string`
- `picture_html: string`

## Limits
- Wasm size: <= 768 KB
- Memory: <= 128 MB
- Fuel: <= 500,000,000
- Max fn params: <= 10
- Max fn branches: <= 40
- Max file lines: <= 500
- Overflow: checked
