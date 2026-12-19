# Relict Metro UI

Relict Metro UI brings the look of **Windows Phone 8 Silverlight** to web components. Use standard HTML, DOM properties, and events to switch between folders, run commands, or link tiles to pages.

[Documentation](https://kai-shoo.github.io/relict-metro-ui/) · [Getting started](https://kai-shoo.github.io/relict-metro-ui/getting-started/) · [Live components](https://kai-shoo.github.io/relict-metro-ui/components/) · [Example apps](https://kai-shoo.github.io/relict-metro-ui/examples/)

## Install and use

```sh
npm install relict-metro-ui
```

### Plain HTML

1. Copy `node_modules/relict-metro-ui/dist/metro-ui.js` into your page directory. You can also use `dist/metro-ui.js` from a local build or an unpacked npm archive.
2. Save this example as `index.html` in the same directory.
3. Serve the directory over HTTP.
4. Open the page and select **Archive**. The panel shows the archived messages. The event listener logs `archive` in the browser console.

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<script type="module" src="./metro-ui.js"></script>

<metro-pivot id="folders" label="Folders" value="inbox">
  <metro-pivot-item value="inbox" label="Inbox">
    <p>Inbox messages</p>
  </metro-pivot-item>
  <metro-pivot-item value="archive" label="Archive">
    <p>Archived messages</p>
  </metro-pivot-item>
</metro-pivot>

<script type="module">
  await customElements.whenDefined('metro-pivot');
  const pivot = document.querySelector('#folders');
  pivot.addEventListener('metro-change', (event) => {
    console.log(event.detail.value);
  });
</script>
</html>
```

The browser module includes Lit and registers all 120 tags. [Try Pivot in the browser](https://kai-shoo.github.io/relict-metro-ui/components/pivot/).

### Application with a bundler

Copy the `<metro-pivot>` element and its contents from the HTML example. Use this TypeScript in your client module after the markup loads. The `pivot` import registers both `metro-pivot` and `metro-pivot-item`.

```ts
import 'relict-metro-ui/pivot';
import type { MetroPivot } from 'relict-metro-ui/pivot';

const pivot = document.querySelector<MetroPivot>('#folders')!;
pivot.addEventListener('metro-change', ({ detail }) => console.log(detail.value));
pivot.value = 'archive';
```

Setting `pivot.value` opens **Archive** without sending an event. Select **Inbox** to log `inbox`.

- Each tag has its own import. Use `relict-metro-ui/checkbox` for `metro-checkbox`. Import `relict-metro-ui/command-bar` and `relict-metro-ui/tile` separately if you use them.
- The root import `relict-metro-ui` registers all elements. `relict-metro-ui/browser` points to the standalone browser module.
- TypeScript provides element and event types for the standard DOM API. In a framework, get a reference to the DOM element. Set its properties and attach listeners with `addEventListener`.

To test a local build before publication, run `npm pack` in the library directory. Install the resulting archive with `npm install ./relict-metro-ui-0.4.2.tgz`.

## Public API

Relict Metro UI uses Lit and TypeScript. Version 0.4.2 covers navigation, collections, tiles, forms, commands, adaptive panes, media, and Toolkit effects. Components from later Windows versions use Phone 8 geometry and theme resources.

[Component API reference](docs/api.md) · [Implementation coverage and host capabilities](docs/implementation.md) · [Design documentation](#design-documentation)

| Element | Attributes and properties | Markup and events |
| --- | --- | --- |
| `metro-pivot` | `value` and `label` are strings. Match `value` to the panel you want to select. The accessible name of the tab list comes from `label` or defaults to `Sections`. | Put `metro-pivot-item` elements directly inside the Pivot. The `metro-change` event carries the selected value in `detail.value`. |
| `metro-pivot-item` | Give each panel a stable, unique, nonempty string `value`. The tab shows `label` or, if that is empty, `value`. | Put panel content in the default slot. Set the Boolean attribute `disabled` to prevent selection. |
| `metro-command-bar` | Set the `commands` DOM property to an array. `label` names the bar. `more-label` (`moreLabel` in JavaScript) names the ellipsis button. | The Boolean attribute and property `open` control expansion. The `metro-command` event carries the command ID in `detail.id`. |
| `metro-tile` | `size` accepts `small`, `medium` (default), or `wide`. Use `href`, `target`, and `rel` for links. | Put content in the default slot. The link keeps `label` as its accessible name when a small tile hides the caption. |
| `metro-tile-board` | Set `columns="auto" tile-size="80"` to fit the container. For a fixed count, use an even number of columns from 4 up. Set `resize-handle="hover"` to show the resize arrow on hover or keyboard focus. Add `editable` to enable full editing. Add `folders` to group them. | Give each child a stable `id`. Save `event.detail.layout` on `metro-layout-change`. Assign the snapshot to `board.layout` to restore it. [Tile board API](docs/api.md#tiles-and-notifications) |

Both `metro-change` and `metro-command` bubble and cross shadow DOM boundaries. The [API reference](docs/api.md) also lists attributes, slots, and events for form controls, overlays, and indicators.

### Panel selection and focus

- **Selection.** Click a tab, activate it with the keyboard, or swipe horizontally. Pivot sends one `metro-change` event when the selection changes. Activating the current tab again has no effect.
- **Programmatic changes.** Set `pivot.value` or the `value` attribute to select a panel without sending an event. Each Pivot manages its own selection and focus.
- **Fallback.** Pivot skips panels with an empty `value` and keeps only the first panel for each value. If the requested panel is missing, disabled, or removed, Pivot selects the first enabled panel in DOM order. If none is available, `value` becomes an empty string.
- **Keyboard.** Left and Right move focus between enabled tabs and wrap at the ends. Home and End focus the first and last enabled tabs. Enter or Space selects the focused tab. Tab moves focus to the active panel.
- **Wide headings.** Select the visible part of an adjacent heading. The row scrolls to the selected tab and shows part of the preceding tab. The last heading wraps around to the first.
- **Touch.** Swipe horizontally to move to an adjacent panel. Swipe vertically to scroll its content. A canceled swipe keeps the current panel. Add `data-metro-no-swipe` to a nested area to exclude it from the Pivot swipe handler.

Store routes, list positions, and item keys in your app so you can restore them when the user returns. The [Mail example](examples/mail/index.html) also tracks the selected folder and browser history.

### Commands and tiles

Add `<metro-command-bar></metro-command-bar>` to the page. Assign a new array to `commands` each time the commands change. Give each command a unique `id` and a readable `label`.

```js
const bar = document.querySelector('metro-command-bar');
bar.commands = [
  { id: 'new', label: 'Compose', iconName: 'add' },
  { id: 'mark-read', label: 'Mark as read', placement: 'secondary' },
];
bar.addEventListener('metro-command', ({ detail }) => console.log(detail.id));
```

Use `iconName` for a monochrome library icon or `icon` for a text symbol. Commands also accept `disabled`, `placement`, and `priority`. By default, the primary row holds up to four commands, depending on the available width. Use `placement: 'secondary'` to put a command in the overflow menu.

Select the ellipsis to show the icon labels and overflow commands. Use Up, Down, Home, or End to move between enabled commands in the menu. Escape closes the menu and returns focus to the ellipsis. When you select an overflow command, the bar restores focus to the ellipsis before it sends `metro-command`. The bar also closes when focus leaves it.

[Icons](docs/api.md#icons) · [Declarative commands and overlays](docs/api.md#command-bar-and-overlays)

A tile with `href` uses a native link. It supports Ctrl+Click, Cmd+Click, and `target="_blank"`. Put text, an image, or a decorative symbol inside the link. For content with its own actions, omit `href` or move the controls outside the tile.

### Theme and CSS parts

Components follow the system light or dark theme. The default accent is Cobalt (`#0050ef`). Set `data-metro-theme="light"` or `data-metro-theme="dark"` on an individual component. To theme a group, set `--metro-color-scheme` on a parent element.

This example gives the components inside `.mail` a dark theme and a pink accent. It also sets the font weight of the Pivot tabs.

```css
.mail {
  --metro-color-scheme: dark;
  --metro-accent: #b61861;
  --metro-on-accent: #fff;
}
.mail metro-pivot::part(tab) {
  font-weight: 300;
}
```

| Purpose | CSS custom properties |
| --- | --- |
| Theme | `--metro-color-scheme` |
| Colors | `--metro-bg`, `--metro-fg`, `--metro-muted`, `--metro-disabled`, `--metro-chrome`, `--metro-border`, `--metro-accent`, `--metro-accent-text`, `--metro-on-accent`, `--metro-focus` |
| Font, spacing, and motion | `--metro-font`, `--metro-space`, `--metro-motion` |
| Tiles | `--metro-tile-bg`, `--metro-tile-fg`, `--metro-tile-width`, `--metro-tile-aspect`, `--metro-tile-padding`, `--metro-tile-gap`, `--metro-tile-size`, `--metro-board-padding` |

| Component | CSS part names for `::part()` |
| --- | --- |
| Pivot | `tablist`, `tab`, `viewport`, `panel` |
| CommandBar | `bar`, `primary`, `command`, `icon`, `separator`, `overflow-toggle`, `overflow` |
| Tile | `surface`, `content`, `label` |
| Tile board | `grid`, `cell`, `grab`, `resize`, `unpin`, `folder`, `folder-heading`, `extract` |

The heading proportions, accent colors, square tile corners, and circular command buttons follow Windows Phone 8 Silverlight. Pivot uses smaller headings in narrow containers. In the light theme, inactive tabs have more contrast than in the original Silverlight style. With `prefers-reduced-motion: reduce`, Pivot switches panels without a transition. Buttons still give visual feedback.

[Fonts and themes](docs/foundations.md) · [Pivot geometry](docs/components.md#title-geometry-and-navigation) · [Application Bar](docs/components.md#application-bar-in-phone-8-silverlight)

## Examples you can copy

From the repository root, run `npm run build` and then `npm run serve`. Open `http://127.0.0.1:4173/` for the Start screen or `http://127.0.0.1:4173/examples/catalog/` for the [component catalog](examples/catalog/index.html).

The catalog gives you an import and an HTML example for each of the 120 tags. Select the component tag button to open an alphabetical LongListSelector. It shows short names such as `text-block`. Use the jump button to go to a letter.

For a single component, copy its HTML snippet and load `metro-ui.js`. For a complete app, copy the example directory with its HTML, CSS, JavaScript, and assets. The source includes the data, commands, and routes. Update the path to `metro-ui.js`. If you copy several screens, keep their relative paths or update the links.

**Navigation and layout**

- [Start screen](examples/start/index.html) — Hold a tile or press F2. Use the lower arrow to resize it. Drag a tile onto another and wait for the plus sign to make a folder. Select **All apps** to pin a tile again. Start saves the layout in this browser.
- [Mail](examples/mail/index.html) — Open **Flagged mail** from Start. Switch folders, run a folder command, or open a message. Back restores the list position and focus. In a short landscape window, the commands move to the side.
- [Projects](examples/navigation/index.html) — The top navigation marks the current route. It keeps links available in compact mode and restores focus after Back.
- [Launch screen](examples/launch/index.html) — Start from a direct link or a saved route. While a record loads, Back returns to the list. The splash screen stays out of the history.
- [Phone Hub](examples/phone-hub/) and [Desktop Hub](examples/phone-hub/desktop.html) — Phone Hub uses the commands of the first visible section.
- [Map](examples/map/index.html) — Open the map from the Hub overview. Zoom in and select a location. Use Back to return through the map to the overview. The geolocation button requests permission separately.

**Forms and settings**

- [Mail settings](examples/controls/index.html) — Open `http://127.0.0.1:4173/examples/controls/` to change settings, save the form, or open Help. Use the menu and dialog to restore the original values.
- [Appearance](examples/appearance/) — Theme changes take effect immediately. The slider and number field control the brightness of the same preview. Save the change or restore the previous value.
- [Contact editor](examples/keyboard/index.html) — The editor uses the visible viewport size. Save stays available when the on-screen keyboard opens. Back preserves your text.
- [Visit form](examples/form/) — Back closes the picker. The form resumes navigation after it saves.
- [Voice directory](examples/speech/) — Use speech, text input, or the on-screen command to open the same record.
- [Survey drafts](examples/drafts/index.html) — The form restores fields and focus. It queues revisions and reuses the same key for each HTTP retry. After the first successful visit, the form opens offline. The demo server keeps receipts until it restarts. See the [submission contract](examples/drafts/README.md).

**Documents and collections**

- [Workspace](examples/workspace/index.html) — Edit a notebook. Drag its tab out of the row to continue in a separate window on the same site. Drop it back at the insertion marker to keep the draft and restore focus. Buttons beside the row also let you move the tab out and back.
- [Note editor](examples/editor/index.html) — Ctrl+S and the menu item run the same command. Back closes the category picker first, then exits selection mode. The app also checks for unsaved text.
- [Clipboard](examples/clipboard/index.html) — Commands check the document version and selection when you work across two documents.
- [Annotations](examples/annotations/index.html) — Field sheets store notes and ink strokes with their page keys.
- [Transfer records](examples/collections/index.html) and [Select across groups](examples/collections/selection.html) — Select records in different groups. Move or copy them in one operation. Use the mouse, the keyboard, or the second Cross-slide threshold to choose the insertion point.
- [Refresh a list](examples/refresh/) — The list keeps the anchor record after a refresh. If the result is empty, focus returns to the filter.
- [Offline files](examples/offline/) — Save a group of files for offline use.
- [Import](examples/imports/index.html) — Choose local files with the picker. After installation, the PWA can also receive data through its manifest and service worker. Review the content and select a destination before saving.

**Media and notifications**

- [Recording archive](examples/media/index.html) — Open `http://127.0.0.1:4173/examples/media/`. One player serves the queue and notifications. Switching panels preserves the playback position. When a toast closes, the message stays in the log. You can zoom in on the diagram. The app generates the audio and diagram locally.
- [Radio archive](examples/music/index.html) — The app keeps the destination if the demo sign-in fails. Search and recent records share a player. Back restores the filter and list position.
- [Camera](examples/camera/index.html) — Use the viewfinder to take a photo or select a file from your device. Preview and confirm the photo. The app saves it in IndexedDB. Reopen it from a link, rotate it, and save a separate PNG.
- [Photo gallery](examples/photos/index.html) — The phone Pivot and wide navigation menu share a collection. A shared key links the card to the enlarged photo during the transition. The photo keeps its zoom level when the window width changes. Back returns to the card.
- [Notifications](examples/notifications/index.html) — With permission, the log sends a system notification through a service worker. The same link opens the event in an existing tab or on a cold start. On supported devices, the log updates the app badge.

## Compatibility

The package runs in the browser. Use a modern browser with Custom Elements, Shadow DOM with manual slot assignment, Pointer Events, `light-dark()`, and CSS container units. Forms use `ElementInternals`. Dialogs and menus use the native `dialog` and Popover APIs.

Camera capture uses `getUserMedia` and requires a secure context and user permission. Browser notifications require permission and an active service worker. System reminders, tile pinning, and the lock screen require host support.

Browser tests ran on Linux with Chromium 155, Firefox 159, and Playwright WebKit 27.2. The tests used simulated touch in Chromium and a test video stream for camera capture. Form accessibility checks used Orca and AT-SPI. Integration tests are still pending for Mobile Safari and Chrome on physical devices, the system file sharing menu, Windows Shell, and a physical pen.

## Design documentation

The guides in `docs/` start with Windows Phone 7–8.1 typography, wide horizontal layouts, direct touch input, system Back, and live tiles. Windows 8/8.1, early UWP, and modern WinUI add patterns for navigation, adaptive layout, and interaction.

| Guide | Coverage |
| --- | --- |
| [Design foundations and visual rules](docs/foundations.md) | Text hierarchy, grid, light and dark themes, accent colors, motion, input, accessibility, and localization |
| [Components and contracts](docs/components.md) | App and shell surfaces, states, dependencies, WinUI equivalents, and the [component interaction map](docs/components.md#component-interaction-map) |
| [User flows and behavior](docs/flows.md) | 41 step-by-step scenarios with checks, state owners, Back order, and recovery rules |
| [Windows Phone Dev Center Archive](docs/windows-phone-archive.md) | 47 reviewed pages for Phone 8 and 7.1 Silverlight, 41 entries from the Phone 8.1 table of contents, the Windows Runtime UX index, and original templates |
| [Windows Runtime UX index, April 2014](docs/winrt-ux-index.md) | 126 MSDN directory links, source URLs, and related PDF sections |
| [Microsoft primary sources](docs/sources.md) | 64 WinUI catalog entries, 14 Windows Design sections, Microsoft guides by platform generation, and archive status |

## Visual specifications

| Topic | Measurements and resources |
| --- | --- |
| Color and typography | [Segoe WP styles](docs/foundations.md#silverlight-sdk-text-sizes-and-styles) · [Light and dark color roles in SDK 8.0](docs/foundations.md#light-and-dark-color-roles-in-sdk-80) · [SDK 7.0 and 7.1 color roles](docs/foundations.md#color-roles-in-sdk-70-and-71) · [Accent palette](docs/foundations.md#phone-75-and-8-accent-palette) |
| Standard Silverlight controls | [Sizes, brushes, and states](docs/silverlight-controls.md) for 19 SDK 8.0 styles, including base and derived styles, with comparisons to SDK 7.0 and 7.1 |
| Phone 8.1 Store app controls | [XAML and WinJS geometry](docs/store-81-visual-specs.md) · [Four XAML theme dictionaries and text sizes](docs/foundations.md#xaml-themes-and-typography-in-phone-81-store-apps) |
| Navigation and lists | [SDK measurements for Panorama, Pivot, LongListSelector, and JumpList](docs/components.md#title-geometry-and-navigation) |
| Toolkit extensions | [Pickers, switches, ContextMenu, HubTile, and other controls](docs/toolkit-visual-specs.md) |
| Icons, App Bar, and Start | [Microsoft icon names and geometry](docs/metro-icons.md) · [Exported asset sizes](docs/foundations.md#phone-8-export-asset-sizes) |

## Platform generations

| Generation | Role in the design guides |
| --- | --- |
| Windows Phone 7 / 7.1 | Original Metro design with PhoneApplicationFrame/Page, Panorama, Pivot, Application Bar, Start, tiles, and hardware buttons. |
| Windows Phone 8 | Extended the Silverlight experience with LongListSelector, new tile sizes, and more lock screen features. |
| Windows Phone 8.1 | Silverlight and Windows Runtime were separate branches. The Phone Store app guides cover Phone Hub, Pivot, controls shared with Windows 8.1, and new system surfaces. |
| Windows 8 / 8.1 Store apps | The related desktop and tablet platform used Hub → Section → Details, Charms, Contracts, and Semantic Zoom. |
| Windows 10/UWP, including Mobile | UWP brought Phone Pivot and AutoSuggestBox to multiple device families. Windows 10 Mobile has a separate Continuum guide. |
| WinUI 2 / WinUI 3 and Fluent | Modern patterns for collections, commands, navigation, focus, and adaptive layouts. WinUI 2 targets UWP. WinUI 3 ships with the Windows App SDK for desktop apps. |

[Windows Phone 8 and Windows 8](docs/sources.md#windows-phone-8-and-windows-8) · [Windows 8.1 and Windows Phone 8.1](docs/sources.md#windows-81-and-windows-phone-81) · [UWP and Windows 10 Mobile](docs/sources.md#windows-10-uwp-and-mobile) · [WinUI and Fluent](docs/sources.md#winui-and-fluent)

## Use the design documentation

Choose a screen model first.

- Use **Hub/Panorama** to show parts of a wide overview.
- Use **Pivot** to switch views within one task.
- Use **List/details** to open a page for a selected item.

Phone 8 also describes a top-level menu, independent panels, and paging between similar pages. Decide where to put commands, what Back does, and which state to restore. Apply the visual profile tokens. Test the same flow with touch, keyboard, mouse, and assistive technology.

Historical guidance identifies its platform generation and source. The **Library contract** sections and user flows describe project decisions. They cover platforms without a hardware Back button, reduced motion, and state restoration with stable identifiers.

[Windows Phone app structure models](docs/flows.md#windows-phone-app-structure-models) · [Phone 8.1 source samples](docs/windows-phone-archive.md#sample-source-analysis)

## Build and test

### Documentation website

The Astro site uses the npm release pinned in [website/package.json](website/package.json). It includes live components, search, and client-side navigation. From the repository root, run these commands.

```sh
npm --prefix website ci
npm run docs:dev
```

Open `http://localhost:4321/relict-metro-ui/`. Run `npm run docs:build` to create the static site in `website/dist/`. See [Development and deployment](website/README.md).

### Library

Use Node.js 22.12, 24, or a newer version that Vitest supports. The [component verification map](docs/component-audit.md) links each tag to its example and browser tests.

```sh
npm ci
npm run typecheck
npm run build
npx playwright install chromium
npm test
npm run test:package
npm pack
```

**Browser tests**

`npm test` checks release tags, builds the library, and runs Vitest Browser Mode in Chromium. To run only the browser tests after a build, use `npm run test:browser`. To update the reference screenshots after a visual change, run `npm run test:browser -- --update`. On Linux, the tests use the Linux Chromium reference screenshots.

Set `METRO_CHROMIUM_PATH` to use a local Chromium executable for browser and package tests. Vitest Browser Mode supports Chromium, Firefox, and WebKit through Playwright. Touch gestures and IME composition use the Chromium DevTools Protocol (CDP). Run tests that require CDP or Chromium reference screenshots in Chromium.

To use another engine, set `METRO_BROWSER=firefox` or `METRO_BROWSER=webkit`. For Firefox, run these commands.

```sh
npx playwright install firefox
METRO_BROWSER=firefox npm run test:browser
```

**Package tests**

`npm run test:package` builds a temporary npm archive and installs it in a separate project. The tests cover plain HTML, React 19 with TypeScript, and Vue 3. They also build all 120 individual imports and load each one in a separate Custom Elements registry. The test project needs access to the npm registry to install dependencies.

`npm pack` creates `relict-metro-ui-0.4.2.tgz`. The archive contains the browser module, ESM modules with TypeScript declarations, the API reference, the design documentation, and the example source files. The library uses a system font stack.

### Release candidate

Push a version tag that matches `package.json`, such as `v0.4.2`. The `v` prefix is optional. For a prerelease tag such as `v0.5.0-rc.1`, use the same prerelease version in `package.json`.

Open the **Release** run for the tag in GitHub Actions. Wait for the browser and package installation checks to pass. Download **release-candidate** from the run's **Artifacts** section. It contains the single `.tgz` archive that the workflow installed and tested.

Verification requires no npm credentials. The workflow stops after verification unless `NPM_STAGE_RELEASE` is `true`.

### Stage and approve a release

**Maintainer setup (outstanding)**

1. In the npm settings for `relict-metro-ui`, add a [GitHub Actions Trusted Publisher](https://docs.npmjs.com/trusted-publishers/).
2. Set the owner to `kai-shoo`, the repository to `relict-metro-ui`, and the workflow filename to `release.yml`. Leave the environment name blank.
3. Allow `npm stage publish`. Disable direct `npm publish` and `npm dist-tag` access.
4. Confirm that the maintainer has package write access and 2FA enabled.
5. In GitHub, go to **Settings → Secrets and variables → Actions → Variables**. Set the repository variable `NPM_STAGE_RELEASE` to `true` only after you configure the Trusted Publisher. Do not add an npm token.

For verification only, remove the variable or set it to `false` before you push a version tag.

**Stage a candidate**

Use an npm CLI that supports `npm stage`, such as npm 11.19.1 bundled with Node.js 24.22.3. For the first run, use a prerelease and follow the live `next` check below. Start that check before you push the tag.

1. Choose an unused version. Run `npm version 0.5.0-rc.1 --no-git-tag-version` with that version.
2. Commit the changes to `package.json` and `package-lock.json`. Land the commit on `main`.
3. Tag that commit. For the example version, run `git tag v0.5.0-rc.1 <commit>`.
4. Push the tag with `git push origin v0.5.0-rc.1`.
5. Open the **Release** run. Confirm that verification and staging passed. The staging job uses the verified archive from that run. It requests `next` for prereleases or `latest` for stable releases. Staging alone does not change either dist-tag.

**Review and approve**

1. Sign in to npm as a maintainer.
2. Run [`npm stage view <stage-id>`](https://docs.npmjs.com/cli/v11/commands/npm-stage) with the stage ID from the job log. Check the package, version, and dist-tag.
3. Download the archive with `npm stage download <stage-id>`. Inspect it and compare it with the **release-candidate** artifact.
4. To approve the candidate, run `npm stage approve <stage-id>` and complete the 2FA prompt. To discard it, run `npm stage reject <stage-id>` and complete the 2FA prompt.

**Live `next` check (outstanding)**

Use the prerelease version from the first run in place of `0.5.0-rc.1`.

1. **Before you push the tag**, record the current dist-tags with `npm view relict-metro-ui dist-tags --prefer-online`.
2. **After staging and before approval**, run `npm view relict-metro-ui@0.5.0-rc.1 version --prefer-online` as a public registry reader. Expect a version-not-found error. Check that the dist-tags have not changed.
3. **After 2FA approval**, repeat both commands. Confirm that the version is public, `next` points to it, and `latest` still has the recorded value.
