# Documentation website

This static Astro site uses `ClientRouter` for navigation and browser history. The examples use **`relict-metro-ui@0.4.3` from npm**.

Published at **https://kai-shoo.github.io/relict-metro-ui/**.

## Development

Use a Node.js version supported by Astro (>=22.23.4). Run these commands from the repository root.

```sh
npm --prefix website ci
npm run docs:dev
```

Open `http://localhost:4321/relict-metro-ui/`. Use the following commands to check the site, build it, and preview the build.

```sh
npm run docs:check
npm run docs:build
npm run docs:preview
```

The output is `website/dist/`. GitHub Pages deploys it automatically when changes to the website reach `main`. A manual run is also available in the **Deploy documentation** workflow.

The default base path is `/relict-metro-ui`. To host at the root of a domain, build with `DOCS_BASE=/ npm run docs:build` and update `site` in `site.config.mjs`. Serve directory indexes. Use `404.html` for missing pages.

## Find and use an example

- Open [Components](https://kai-shoo.github.io/relict-metro-ui/components/). Select a group or enter part of a name in **Find a component**. Clear the field to see all groups.
- Open a guide such as [button](https://kai-shoo.github.io/relict-metro-ui/components/button/). Try the live example. Switch themes to see the same state in both themes. Expand **Example code** with Enter. Select **Copy** to copy the code.
- On a phone, open **Browse** first. Select **A–Z** next to **Components**. Select a letter or type it to jump to its group. Select the arrow to browse all components. You can also type a letter when a link in the list has focus. Press Escape to close the list.
- On a narrow screen, open **On this page**. Select a heading to jump to that section. Press Escape to close the list without jumping.
- Press Ctrl+K or Cmd+K to search. Try `button`, `metro-button`, or `toggle-switch`. The matching guide appears first.
- Open the [icon catalog](https://kai-shoo.github.io/relict-metro-ui/icons/) and type part of a name, such as `volume`. Select an SVG to preview it. Select **Copy**. Import `relict-metro-ui/icon` in your app.
- Open [Example apps](https://kai-shoo.github.io/relict-metro-ui/examples/) to try complete workflows. Select **Component catalog** to try a control in a standalone page. Share a specific control with a URL such as [`/examples/catalog/?tag=metro-repeat-button`](https://kai-shoo.github.io/relict-metro-ui/examples/catalog/?tag=metro-repeat-button).
- Open [Start](https://kai-shoo.github.io/relict-metro-ui/examples/start/). Hover over a tile. Select the arrow in its lower right corner to resize it. You can also press Tab to focus the arrow and Enter to resize the tile. Hold a tile or press F2 to edit it. Drag the tile over another tile until the plus sign appears. Release it to create a folder. Select **Reset** to restore the initial layout.

## Structure

- `src/layouts/Docs.astro` — shared shell and client router.
- `src/pages/components/[slug].astro` renders each guide. Edit the usage text in `src/lib/component-guides.ts`. Edit the groups in `src/lib/component-groups.ts`.
- Edit API entries and basic examples in the matching group file under `src/lib/component-api/*.ts`. For example, edit `controls.ts` for `metro-button`.
- `src/lib/component-catalog.ts` uses the release catalog and `src/lib/component-examples.ts` for live previews and copyable code. Edit custom examples in `src/lib/component-examples.ts`.
- `src/lib/example-styles.mjs` sets the spacing for text in the catalog and live previews. Each full example includes only the rules for the components it uses. Restart the dev server after you change these rules.
- Edit the instructions, markup, and setup function for each recipe in `src/lib/recipes.ts`. Edit the Recipes page in `src/pages/recipes.astro`.
- `src/components/IconCatalog.astro` — SVG previews, search, and markup for the names in `metroIconNames`.
- `../docs/*.md` and `../README.md` — English reference documents.
- `content/example-translations.json` — English text for the published example apps.
- `src/lib/paths.ts` — base-aware URLs shared by server and client code.
- `src/scripts/client.ts` — theme, search, filtering, and copy buttons. Page listeners are cleaned up during navigation.
- `src/styles/docs.css` — site styling. The UI kit supplies the controls.
- `scripts/remark-links.mjs` — converts Markdown links to website routes.
- `scripts/sync-examples.mjs` — copies release examples and the browser bundle, applies English example text, and adjusts deployment paths. Generated `public/examples/` and `public/dist/` directories are not committed.

Pagefind builds a full-text English index during production builds. Development uses a smaller title, heading, and component-tag index at `/search.json`.

## Verification

Install the website dependencies as described above. Run these commands from the repository root.

```sh
npm ci
npx playwright install chromium
npm run test:docs
```

If Chromium is already installed, omit the Playwright install step. For example, run `METRO_CHROMIUM_PATH=/usr/bin/chromium npm run test:docs` on Linux.

`npm run test:docs` builds the site and starts its own servers. It opens every standalone example from the index in development and static preview. It also checks the following items on the static site.

- Each registered component's guide, live demo, API link, copyable import, and search entry.
- Component group links, filters, and recovery from an empty result.
- Keyboard navigation in the component list and page outline. The tests check focus, section visibility, and the current guide.
- Live form state after a theme change. The tests also open the source with the keyboard and compare the clipboard with the displayed code.
- Exact component matches and readable results in the production search index.
- Page width at 320 and 390 CSS pixels. At 320 pixels, the tests check that **Close** fits on one line. They also check the header controls at 200% text size.
- Each registered SVG, icon search, preview, clipboard markup, and recovery from an empty result.
- Direct URLs under the project base path, internal links, browser history, theme persistence, full-text search, and English content.

## Updating the UI kit

Publishing is not required for local development. The website pins a released package in its own lockfile. To update it, run these commands.

```sh
cd website
npm install --save-exact relict-metro-ui@<version>
```

To test unreleased changes, run `npm pack` in the repository root and temporarily install the resulting `.tgz` in `website`. Restart development or rebuild to refresh copied examples. Restore the intended npm dependency before committing.
