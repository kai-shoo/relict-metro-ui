const content = ['string | number | Node | null', 'Set text, a number, or a DOM node. Set `null` (the default) to restore the default slot.'] as const;
const variant = [
  'body | subtle | small | title1 | title2 | title3 | large | group-header | contrast | accent | huge',
  'Text style. Defaults to `body`.',
] as const;
const paneOrder = 'first-second | second-first | single';

export default {
  grid: {
    html: `<metro-grid columns="1fr auto">
  <span>Weekdays</span><strong>9 am to 6 pm</strong>
  <span>Saturday</span><strong>10 am to 4 pm</strong>
</metro-grid>`,
    attributes: {
      columns: ['string', 'Use a count of equal columns (1 to 100) or a CSS grid track list. Defaults to one flexible column.'],
      rows: ['string', 'Use a count of equal rows (1 to 100) or a CSS grid track list. Defaults to `auto`.'],
    },
    slots: {
      default: 'Grid items. Set `--metro-grid-column` and `--metro-grid-row` on a child to place it in a specific cell.',
    },
    parts: ['grid'],
  },

  'stack-panel': {
    html: `<metro-stack-panel>
  <label><input type="checkbox" checked> Email alerts</label>
  <label><input type="checkbox"> Text alerts</label>
</metro-stack-panel>`,
    attributes: {
      orientation: ['vertical | horizontal', 'Arrange items in one column (the default) or one row.'],
    },
    slots: { default: 'Items in display order. Set `--metro-layout-gap` on the panel to adjust spacing.' },
    parts: ['panel'],
  },

  'wrap-panel': {
    html: `<metro-wrap-panel style="max-inline-size: 15rem">
  <span>Photography</span>
  <span>Drawing</span>
  <span>Printmaking</span>
  <span>Pottery</span>
</metro-wrap-panel>`,
    attributes: {
      orientation: ['horizontal | vertical', 'Wrap items into rows by default. For columns, set `vertical` and limit the panel height.'],
    },
    slots: { default: 'Items to wrap. Set `--metro-layout-gap` on the panel to adjust spacing.' },
    parts: ['panel'],
  },

  canvas: {
    html: `<metro-canvas style="--metro-canvas-height: 5rem">
  <span>Start</span>
  <span style="--metro-canvas-x: 6rem; --metro-canvas-y: 3rem">Finish</span>
</metro-canvas>`,
    slots: {
      default: 'Position each child from the inline and block starts with `--metro-canvas-x` and `--metro-canvas-y`. Use `--metro-canvas-layer` for stacking. Set `--metro-canvas-height` on the canvas to reserve space.',
    },
    parts: ['canvas'],
  },

  border: {
    html: `<metro-border style="--metro-border-width: 2px; --metro-border-padding: 1rem">
  <strong>Quiet area</strong> Please silence your phone.
</metro-border>`,
    slots: {
      default: 'Content inside the frame. Set `--metro-border-color`, `--metro-border-width`, and `--metro-border-padding` on the border.',
    },
    parts: ['surface'],
  },

  shape: {
    html: `<metro-shape kind="polygon" label="Up"></metro-shape>`,
    script: `document.querySelector('metro-shape').points = [
  { x: 50, y: 10 },
  { x: 95, y: 90 },
  { x: 5, y: 90 },
];`,
    attributes: {
      kind: ['rectangle | ellipse | line | polygon', 'Shape to draw. Defaults to `rectangle`.'],
      label: ['string', 'Accessible name. Leave it empty for a decorative shape.'],
    },
    properties: {
      points: ['readonly MetroShapePoint[]', 'For a polygon, supply an array of `{ x, y }` coordinates in the 0 to 100 view box. Defaults to an empty array.'],
    },
    parts: ['shape'],
  },

  'content-control': {
    html: `<metro-content-control>
  <strong slot="header">Book club</strong>
  <p>Meet in the reading room on Friday at 6 pm.</p>
  <small slot="footer">All ages welcome</small>
</metro-content-control>`,
    properties: { content },
    slots: {
      header: 'Content above the body.',
      default: 'Body to show when `content` is `null`.',
      footer: 'Content below the body.',
    },
    parts: ['surface', 'header', 'content', 'footer'],
  },

  'content-presenter': {
    html: `<label for="title">Book title</label>
<input id="title">
<metro-content-presenter>Untitled</metro-content-presenter>`,
    script: `const preview = document.querySelector('metro-content-presenter');
document.querySelector('#title').addEventListener('input', event => {
  preview.content = event.target.value.trim() || null;
});`,
    properties: { content },
    slots: { default: 'Fallback when `content` is `null`.' },
    parts: ['content'],
  },

  'text-block': {
    html: `<metro-text-block variant="title3" level="2" trim="balance">
  Workshops for new members
</metro-text-block>`,
    attributes: {
      variant,
      text: ['string', 'Fallback text when the default slot is empty.'],
      level: ['number', 'Use 1 to 6 for a heading. The default is `0` for a paragraph.'],
      trim: ['wrap | ellipsis | balance', 'Wrap lines by default. Use `ellipsis` to shorten one line or `balance` to even out line lengths.'],
    },
    slots: { default: 'Text or inline content to show in place of `text`.' },
    parts: ['text'],
  },

  'rich-text-block': {
    html: `<metro-rich-text-block style="--metro-prose-width: 40ch">
  <p>Bring a <strong>sketchbook</strong> to the first class.</p>
  <p>We supply pencils and ink.</p>
</metro-rich-text-block>`,
    attributes: { variant },
    slots: { default: 'Paragraphs, headings, links, or other formatted content. Set `--metro-prose-width` to limit the line length.' },
    parts: ['content'],
  },

  label: {
    html: `<metro-label><label for="email">Email address</label></metro-label>
<input id="email" type="email" autocomplete="email">`,
    slots: { default: 'Use a native `label` element. Match its `for` attribute to the input’s `id`.' },
  },

  expander: {
    html: `<metro-expander label="How do I renew a book?">
  Sign in to your library account and select Renew.
</metro-expander>`,
    attributes: {
      label: ['string', 'Header text when the `label` slot is empty. Defaults to `Details`.'],
      open: ['boolean', 'When present, shows the content. Read or set `open` to control the current state.'],
    },
    events: {
      'metro-toggle': 'Fires when the user expands or collapses the content. Read the new state in `detail.open`.',
    },
    slots: {
      label: 'Header content to show in place of the `label` attribute.',
      default: 'Content to show when expanded.',
    },
    parts: ['header', 'chevron', 'content'],
  },

  'split-view': {
    html: `<metro-split-view display-mode="overlay" pane-label="Ingredients" toggle-label="Ingredients">
  <p slot="pane">2 eggs, 1 cup of milk, 1 cup of flour</p>
  <p>Whisk the eggs and milk. Add the flour slowly.</p>
</metro-split-view>`,
    attributes: {
      open: ['boolean', 'When present, shows the pane. Read or set `open` to control the current state.'],
      'display-mode': ['inline | overlay | compact-inline | compact-overlay', 'Place the pane beside the content (default `inline`) or over it. Compact modes show a rail when closed.', 'displayMode'],
      placement: ['start | end', 'Place the pane at the inline start (default) or end.'],
      'pane-label': ['string', 'Accessible name for the pane. Defaults to `Pane`.', 'paneLabel'],
      'toggle-label': ['string', 'Text on the pane button. Defaults to `Toggle pane`.', 'toggleLabel'],
    },
    methods: {
      'showPane(trigger?)': 'Open the pane. Pass a trigger element to receive focus on close. Return `true` if the pane opened or `false` if already open.',
      'closePane()': 'Close the pane and return focus to the trigger or pane button. Return `true` if the pane closed or `false` if already closed.',
    },
    events: {
      'metro-pane-change': 'Fires when the user or a pane method changes the state. Read `detail.open`. Setting `open` directly sends no event.',
    },
    slots: {
      default: 'Main content.',
      pane: 'Content of the open pane.',
      compact: 'Rail content for the two compact modes.',
    },
    parts: ['toggle', 'body', 'compact', 'pane', 'content', 'scrim'],
  },

  'two-pane-view': {
    html: `<metro-two-pane-view min-wide-width="480" first-label="Event" second-label="Location">
  <strong slot="first">Poetry reading at 7 pm</strong>
  <span slot="second">West Library, room 3</span>
</metro-two-pane-view>`,
    attributes: {
      'pane-priority': ['first | second', 'Pane to keep visible in single mode. Defaults to `first`.', 'panePriority'],
      'wide-mode': [paneOrder, 'Order of panes side by side. Defaults to `first-second`. Use `single` to disable wide mode.', 'wideMode'],
      'tall-mode': [paneOrder, 'Order of panes from top to bottom. Defaults to `single`, which disables tall mode.', 'tallMode'],
      'min-wide-width': ['number', 'Minimum component width for wide mode in CSS pixels. Defaults to 641.', 'minWideWidth'],
      'min-tall-height': ['number', 'Minimum component height for tall mode in CSS pixels. Defaults to 641. Wide mode takes priority.', 'minTallHeight'],
      'first-label': ['string', 'Accessible name for the first pane. Defaults to `First pane`.', 'firstLabel'],
      'second-label': ['string', 'Accessible name for the second pane. Defaults to `Second pane`.', 'secondLabel'],
    },
    properties: {
      mode: ['wide | tall | single', 'Current layout of the panes. Read only.'],
    },
    events: {
      'metro-layout-change': 'Fires when the layout changes after the initial render. Read the new mode in `detail.mode`.',
    },
    slots: {
      first: 'Content of the first pane.',
      second: 'Content of the second pane.',
    },
    parts: ['layout', 'first', 'second'],
  },

  'scroll-viewer': {
    html: `<metro-scroll-viewer label="Workshop schedule" style="max-block-size: 5rem">
  <p data-metro-key="drawing">9 am — Drawing</p>
  <p data-metro-key="printing">10 am — Printmaking</p>
  <p data-metro-key="painting">11 am — Painting</p>
</metro-scroll-viewer>`,
    attributes: {
      orientation: ['vertical | horizontal | both', 'Scroll direction. Defaults to `vertical`. Limit the viewer size in CSS.'],
      label: ['string', 'Set an accessible name to expose the viewer as a named region.'],
    },
    methods: {
      'getAnchor(axis?)': 'Return `{ key, offset, axis }` for the first visible keyed item or `null` if none is visible. The axis defaults to `vertical` except in `horizontal` mode. Right-to-left horizontal anchors include `edge: "right"`.',
      'restoreAnchor(anchor)': 'Scroll to the saved key and offset. Return `true` on success. Return `false` for a missing or hidden item or an invalid offset.',
    },
    slots: { default: 'Scrollable content. Give each item a stable `data-metro-key` to restore the scroll position after an update.' },
  },
} as const;
