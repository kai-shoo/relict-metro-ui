const tileLinks = {
  href: ['string', 'Set a destination URL to make the tile a link.'],
  target: ['string', 'Choose where to open the link. Use `_blank` for a new tab or window.'],
  rel: ['string', 'Set link relationships, such as `noreferrer`.'],
} as const;

const liveTileAttributes = {
  ...tileLinks,
  label: ['string', 'Set a stable caption and link name. The default is the first title or `Tile`.'],
  mode: ['flip | cycle | iconic | mosaic', 'Use `flip` (default) for two faces, `cycle` for a sequence, `iconic` for a static front, or `mosaic` to replace one image at a time. Small flip tiles keep the front visible.'],
  interval: ['number', 'Time between updates in milliseconds, from 1000 to 60000. The default is 5000. Tiles stagger their first updates.'],
  pan: ['boolean', 'Pan each image while it is visible in `cycle` mode.'],
  paused: ['boolean', 'When present, stop automatic frame changes.'],
} as const;

const liveTile = {
  properties: {
    content: ['MetroLiveTileContent | null', 'Set `version` and add `front`, `back`, `frames`, `count`, `status`, or size overrides in `sizes`. Set to `null` to clear the content.'],
    version: ['number', 'Last accepted version. Starts at `-1` and stays set when you clear the content. Read only.'],
    frameIndex: ['number', 'Current frame or mosaic step, starting at 0. Read only.'],
  },
  methods: {
    'publish(update)': 'Merge the supplied fields. Use `null` to clear a field. Returns true only for a newer, nonnegative safe integer `version`.',
    'focus(options?)': 'Focus the tile link if it has a destination.',
  },
  parts: ['surface', 'content', 'label', 'visual', 'frame', 'image', 'icon', 'title', 'text', 'count', 'mosaic', 'status'],
} as const;

const pivotAttributes = {
  label: ['string', 'Name the tab list for assistive technology. The default is `Sections`.'],
  value: ['string', 'Key of the selected panel. Defaults to the first enabled panel.'],
} as const;

const pivot = {
  events: {
    'metro-change': 'When the user selects another panel, `detail.value` gives its key.',
  },
  slots: {
    default: 'Add direct `metro-pivot-item` children. Each item supplies one tab and panel.',
  },
  parts: ['tablist', 'tab', 'viewport', 'panel'],
} as const;

const sectionAttributes = {
  heading: ['string', 'Show a title above the sections.'],
  label: ['string', 'Name the region for assistive technology. Defaults to `heading` or `Sections`.'],
  value: ['string', 'Key of the current section. Defaults to the first available section.'],
} as const;

const sections = {
  properties: {
    sectionsInView: ['readonly string[]', 'Keys of the visible sections in order. Read only.'],
    firstVisible: ['string', 'First visible key, or an empty string if no section is visible. Read only.'],
  },
  methods: {
    'focusSection(value?)': 'Select a section and focus its heading. Omit the key to use the current section.',
    'focus(options?)': 'Focus the current heading or its link.',
  },
  events: {
    'metro-change': 'When the user moves to another section, `detail.value` gives its key.',
    'metro-sections-in-view-change': 'When visibility changes, `detail.values` lists the visible keys and `detail.first` gives the first one.',
  },
  slots: {
    default: 'Add direct `metro-hub-section` children in reading order.',
    background: 'Supply a decorative background. It cannot receive focus.',
  },
  parts: ['container', 'background', 'heading', 'viewport', 'track', 'section'],
} as const;

export default {
  tile: {
    html: `<metro-tile label="Steps today">
  <strong>6,240</strong>
</metro-tile>`,
    attributes: {
      ...tileLinks,
      size: ['small | medium | wide', 'Choose the tile size. The default is `medium`.'],
      label: ['string', 'Name the link. Small tiles hide the caption when you supply content.'],
    },
    slots: { default: 'Place text, an icon, or an image in the center of the tile.' },
    parts: ['surface', 'content', 'label'],
  },
  'tile-board': {
    html: `<metro-tile-board columns="auto" tile-size="80" resize-handle="hover" editable>
  <metro-tile id="mail" label="Mail" href="/mail">
    <metro-icon name="mail"></metro-icon>
  </metro-tile>
  <metro-tile id="today" label="Today">18°</metro-tile>
</metro-tile-board>`,
    attributes: {
      columns: ['number | "auto"', 'Set an even count from 4 up. The default is 4. Odd counts round down. Use `auto` to fit pairs of columns to the container.'],
      'tile-size': ['number', 'Set the small tile size in CSS pixels. A fixed grid shrinks to fit. In `auto` mode, the board fits as many pairs as possible and shares the remaining width. Use `--metro-tile-size` for CSS lengths. The automatic default is `5rem`.', 'tileSize'],
      'resize-handle': ['"edit" | "hover"', 'The default is `edit`. Set `hover` to show the resize arrow on hover or keyboard focus. Select the arrow to change the size without entering edit mode. This also works without `editable`.', 'resizeHandle'],
      editable: ['boolean', 'Enable press and hold, dragging, keyboard editing, and unpinning. Off by default.'],
      folders: ['boolean', 'Allow folders. Hold one tile over another until the plus sign appears. Release to group them. Use Shift and an arrow key to group neighbors.'],
      wallpaper: ['URL', 'Show one background through the tiles. Add `opaque` to a child to keep its own color.'],
    },
    properties: {
      resolvedColumns: ['number', 'Read the current column count after layout. It changes with the container in `auto` mode. Read only.'],
      layout: ['MetroTileLayout | null', 'Read a snapshot of pinned tiles. Each entry has `id`, `x`, `y`, and `size`. Folders also have `title` and `tiles`. Assign a saved snapshot to restore it, or `null` to repack all children.'],
      selectedId: ['string | null', 'ID of the tile in edit mode. Read only.'],
      openFolder: ['string | null', 'ID of the expanded folder. Read only.'],
    },
    methods: {
      'edit(id?)': 'Select a tile for editing. Defaults to the first pinned tile. Requires `editable`.',
      'done()': 'Cancel a drag and leave edit mode.',
      'moveTile(id, x, y)': 'Move the tile to a zero-based column and row. Coordinates count small cells from the start of the row and the top of the grid.',
      'resizeTile(id, size?)': 'Set a supported size or cycle through medium, small, and wide. Use `sizes="small medium"` on a child to skip wide.',
      'unpin(id)': 'Remove a tile or folder from the layout. The board keeps the child elements.',
      'pin(id)': 'Pin a child at the bottom of the board.',
      'group(id, into, title?)': 'Move a tile onto another tile or into a folder. Requires `folders`. Folders cannot contain folders.',
      'renameFolder(id, title)': 'Set a nonempty title.',
      'toggleFolder(id)': 'Expand a folder in the grid or close it.',
      'moveOut(id)': 'Move a child out of a folder and pin it at the bottom. Press U while editing for the same action.',
      'playExit(id)': 'Animate visible tiles out. The selected tile leaves last. Await the promise before navigating.',
      'playEntrance(id?)': 'Reverse the animation and focus the returning tile if you supply its ID.',
    },
    events: {
      'metro-layout-change': 'Read `detail.action`, `detail.id`, and `detail.layout` after a change. Ignore the `columns` action to save only user edits. Drag previews and restores do not emit this event.',
      'metro-edit-change': 'Read `detail.id` for the selected tile, or `null` when editing ends.',
      'metro-tile-activate': 'Read `detail.id` on an ordinary activation. Call `preventDefault()` to handle navigation yourself. Modified link clicks keep their native behavior.',
    },
    slots: {
      default: 'Use direct `metro-tile`, `metro-live-tile`, or `metro-hub-tile` children. Supply stable IDs to restore the layout on another visit.',
    },
    parts: ['grid', 'cell', 'grab', 'resize', 'unpin', 'folder', 'folder-heading', 'extract'],
  },
  'live-tile': {
    html: `<metro-live-tile label="Forecast" mode="cycle"></metro-live-tile>`,
    script: `document.querySelector('metro-live-tile').content = {
  version: 1,
  frames: [
    { title: 'Today', text: '18 °C' },
    { title: 'Tomorrow', text: '21 °C' }
  ]
};`,
    attributes: {
      ...liveTileAttributes,
      size: ['small | default | medium | wide | large', 'Starts at `medium`. The `default` size matches `medium`, and `large` matches `wide`.'],
    },
    ...liveTile,
  },
  pivot: {
    html: `<metro-pivot label="Departures" value="bus">
  <metro-pivot-item value="bus" label="Bus">Line 8 at 10:15</metro-pivot-item>
  <metro-pivot-item value="train" label="Train">Express at 10:40</metro-pivot-item>
</metro-pivot>`,
    attributes: pivotAttributes,
    ...pivot,
  },
  panorama: {
    html: `<metro-panorama heading="Weekend">
  <metro-hub-section value="sat" label="Saturday">Visit the market</metro-hub-section>
  <metro-hub-section value="sun" label="Sunday">Walk by the river</metro-hub-section>
</metro-panorama>`,
    attributes: {
      ...sectionAttributes,
      profile: ['phone | desktop', 'Inherited from Hub. Panorama keeps the same layout for either value.'],
      loop: ['auto | always | never', 'Control whether navigation wraps. The default, `auto`, wraps with two or more sections.'],
    },
    ...sections,
  },
  hub: {
    html: `<metro-hub heading="Workshop" profile="desktop">
  <metro-hub-section value="talk" label="Talk" hero>Design for touch</metro-hub-section>
  <metro-hub-section value="lab" label="Lab">Build a keypad</metro-hub-section>
</metro-hub>`,
    attributes: {
      ...sectionAttributes,
      profile: ['phone | desktop', 'Use `phone` (default) for swiping. The desktop layout stacks sections in narrow containers.'],
      loop: ['auto | always | never', 'Control whether navigation wraps. The default, `auto`, wraps only on the phone profile with at least three sections.'],
    },
    ...sections,
  },
  'hub-section': {
    html: `<metro-hub heading="Library">
  <metro-hub-section value="loans" label="Loans" href="#due">
    Two books on loan
  </metro-hub-section>
</metro-hub>
<p id="due">Return both books by Friday.</p>`,
    attributes: {
      value: ['string', 'Give the section a unique, nonempty key in its Hub or Panorama.'],
      label: ['string', 'Set the heading text. Defaults to `value`.'],
      href: ['string', 'Set a destination URL to make the heading a link.'],
      hero: ['boolean', 'When present, mark this section as featured. The wide desktop layout gives it more space.'],
    },
    properties: {
      headerElement: ['HTMLElement | null', 'Heading or heading link that receives focus, or `null` before render. Read only.'],
    },
    events: {
      'metro-section-open': 'When the user activates the heading link, `detail` contains `value`, `href`, and the `invoker` link. Cancel to stop navigation.',
    },
    slots: { default: 'Place the section content below the heading.' },
    parts: ['section', 'heading', 'header-link', 'body'],
  },
  'hub-tile': {
    html: `<metro-hub-tile label="Tasks" mode="iconic"></metro-hub-tile>`,
    script: `document.querySelector('metro-hub-tile').publish({
  version: 1,
  front: { title: 'Due today' },
  count: 3,
  status: '3 tasks due today'
});`,
    attributes: {
      ...liveTileAttributes,
      size: ['small | default | medium | wide | large', 'Starts at `default`, between `small` and `medium`. The `large` size matches `wide`.'],
    },
    ...liveTile,
  },
  'pivot-item': {
    html: `<metro-pivot label="Race results">
  <metro-pivot-item value="heats" label="Heats">Lane 4 won.</metro-pivot-item>
  <metro-pivot-item value="final" label="Final" disabled></metro-pivot-item>
</metro-pivot>`,
    attributes: {
      value: ['string', 'Give the panel a unique, nonempty key in its pivot.'],
      label: ['string', 'Set the tab text. Defaults to `value`.'],
      disabled: ['boolean', 'When present, prevent selection of this panel.'],
    },
    slots: { default: 'Supply the content to show when the parent pivot selects this panel.' },
  },
  'lockable-pivot': {
    html: `<metro-lockable-pivot label="Order" locked>
  <metro-pivot-item value="cart" label="Cart">
    Two tickets at $12 each
    <button type="button" id="review">Review order</button>
  </metro-pivot-item>
  <metro-pivot-item value="total" label="Total">Two tickets, $24</metro-pivot-item>
</metro-lockable-pivot>`,
    script: `const order = document.querySelector('metro-lockable-pivot');
document.querySelector('#review').onclick = () => {
  order.locked = false;
  order.value = 'total';
};`,
    attributes: {
      ...pivotAttributes,
      locked: ['boolean', 'When present, keep the current panel, hide the other tabs, and cancel any swipe in progress.'],
    },
    ...pivot,
  },
  'selector-bar': {
    html: `<form>
  <metro-selector-bar label="Calendar view" name="view" value="week">
    <metro-radio value="day">Day</metro-radio>
    <metro-radio value="week">Week</metro-radio>
    <metro-radio value="month">Month</metro-radio>
  </metro-selector-bar>
  <button type="reset">Reset view</button>
</form>`,
    attributes: {
      label: ['string', 'Set the visible group label.'],
      'aria-label': ['string', 'Name the radio group for assistive technology when you omit the visible label.', 'ariaLabel'],
      value: ['string', 'Set the initial and reset selection to the key of a direct `metro-radio` child.', 'defaultValue'],
      name: ['string', 'Set the field name for form submission.'],
      form: ['string', 'Associate the bar with a form by its ID.', null],
      required: ['boolean', 'When present, require a selection before submission.'],
      disabled: ['boolean', 'When present, disable all choices and omit the field from submission.'],
    },
    properties: {
      value: ['string', 'Read or set the current selection. Returns an empty string if no enabled choice matches.'],
      form: ['HTMLFormElement | null', 'Associated form, if any. Read only.'],
      labels: ['NodeList', 'Associated label elements. Read only.'],
      validity: ['ValidityState', 'Current validation results. Read only.'],
      validationMessage: ['string', 'Current validation error or an empty string. Read only.'],
      willValidate: ['boolean', 'True if the bar participates in form validation. Read only.'],
    },
    methods: {
      'checkValidity()': 'Return false if the selection fails validation. Otherwise return true.',
      'reportValidity()': 'Report any validation error to the user. Return false on failure and true otherwise.',
      'setCustomValidity(message)': 'Set a validation error. Pass an empty string to clear it.',
      'focus(options?)': 'Focus the selected choice or the first enabled choice.',
    },
    events: {
      input: 'When the user changes the selection, read the new key from `value`. No event detail.',
      change: 'When the user commits the selection, read `value`. No event detail.',
    },
    slots: { label: 'Supply a custom group label in place of the `label` text.' },
    parts: ['group', 'legend', 'option', 'input', 'indicator', 'dot', 'label'],
  },
  'navigation-view': {
    html: `<metro-navigation-view label="Visit" placement="top" value="hours">
  <p id="hours">Open daily from 09:00 to 17:00.</p>
  <p id="entry">Enter through the north gate.</p>
</metro-navigation-view>`,
    script: `const visit = document.querySelector('metro-navigation-view');
visit.items = [
  { id: 'hours', label: 'Hours', href: '#hours' },
  { id: 'entry', label: 'Directions', href: '#entry' }
];
visit.addEventListener('metro-navigation', event => {
  visit.value = event.detail.id;
});`,
    attributes: {
      label: ['string', 'Name the navigation region. The default is `Navigation`.'],
      value: ['string', 'Set this to the current item ID. Following a link does not update it automatically.'],
      placement: ['side | top', 'Place links beside the content (default) or above it at widths of 40rem or more.'],
      'menu-label': ['string', 'Set the compact menu button text. The default is `Menu`.', 'menuLabel'],
      open: ['boolean', 'When present, show the menu in the compact layout.'],
      'show-back': ['boolean', 'When present, show the Back button.', 'showBack'],
      'can-go-back': ['boolean', 'When present, enable the Back button.', 'canGoBack'],
      'back-label': ['string', 'Set the Back button text. The default is `Back`.', 'backLabel'],
    },
    properties: {
      items: ['readonly MetroNavigationItem[]', 'Assign links with a unique `id`, a `label`, and a destination in `href`. Set `disabled` to show an unavailable item.'],
    },
    methods: {
      'closeMenu()': 'Close the compact menu and focus its button. Returns true if the menu closed.',
    },
    events: {
      'metro-navigation': 'On link activation without modifier keys, `detail` contains `id` and `href`. Cancel to handle navigation yourself.',
      'metro-navigation-back': 'When the user activates Back, handle the request in your app. No event detail.',
    },
    slots: { default: 'Supply the main content beside or below the navigation links.' },
    parts: ['toggle', 'back', 'nav', 'list', 'item', 'link', 'content'],
  },
  'breadcrumb-bar': {
    html: `<h2 id="courses">Courses</h2>
<metro-breadcrumb-bar></metro-breadcrumb-bar>`,
    script: `document.querySelector('metro-breadcrumb-bar').items = [
  { id: 'courses', label: 'Courses', href: '#courses' },
  { id: 'drawing', label: 'Drawing' }
];`,
    attributes: {
      label: ['string', 'Name the navigation region. The default is `Breadcrumbs`.'],
    },
    properties: {
      items: ['readonly MetroBreadcrumbItem[]', 'List items from root to current page. Give each a unique `id` and a `label`. Add `href` to link an ancestor. The last item always shows as text.'],
    },
    events: {
      'metro-breadcrumb': 'On ancestor link activation without modifier keys, `detail` contains `id` and `href`. Cancel to handle navigation yourself.',
    },
    parts: ['nav', 'list', 'item', 'link', 'text', 'current', 'separator'],
  },
  'tab-view': {
    html: `<metro-tab-view label="Budget" reorderable>
  <metro-tab-view-item value="rent" label="Rent">$800 per month</metro-tab-view-item>
  <metro-tab-view-item value="food" label="Food">$300 per month</metro-tab-view-item>
</metro-tab-view>`,
    attributes: {
      label: ['string', 'Name the tab list. The default is `Documents`.'],
      value: ['string', 'Key of the selected tab. Defaults to the first enabled tab.'],
      'close-label': ['string', 'Set the text before the tab name in the close button label. The default is `Close`.', 'closeLabel'],
      reorderable: ['boolean', 'When present, allow users to drag tabs into a new order and drop tabs onto the strip.'],
      detachable: ['boolean', 'When present, request a destination when a user drops a tab outside the strip.'],
    },
    properties: {
      dragAdapter: ['MetroTabDragAdapter | null', 'For drops from another window, supply `peers()`, `createItem(detail)`, and optionally `canReceive(detail)`. Enable `reorderable` on the receiver.'],
    },
    methods: {
      'closeTab(value)': 'Request removal of a closable tab. The promise resolves to true if the tab closes.',
      'moveTab(value, index)': 'Move an enabled tab to a zero-based index. Returns true if the order changes.',
      'transferTab(value, destination)': 'Move a session to `{ target, index?, item? }` or use a function that resolves to a destination. The promise resolves to true on success.',
    },
    events: {
      'metro-change': 'When the user selects another tab, `detail.value` gives its key.',
      'metro-before-tab-close': 'Before removal, read `detail.value` and `detail.session`. Cancel to keep the tab or call `detail.waitUntil(decision)` with a boolean or promise. All decisions must resolve to true.',
      'metro-tab-close': 'After removal, `detail` contains the closed tab’s `value` and `session`.',
      'metro-tab-reorder': 'After a move, `detail` contains the tab `value` and its new `index`.',
      'metro-tab-detach-request': 'On a drop outside the strip, `detail` includes `value`, `session`, and `from`. Call `detail.accept(destination)` once during the event to start a transfer.',
      'metro-before-tab-receive': 'Before transfer, the receiver reports `value`, `session`, `from`, `to`, and `index` in `detail`. Cancel to refuse the tab.',
      'metro-tab-transferred': 'After transfer, both views report `value`, `session`, `from`, `to`, and `index` in `detail`.',
    },
    slots: {
      default: 'Add direct `metro-tab-view-item` children. Each item supplies one tab and panel.',
      empty: 'Supply content for the view when it has no tabs.',
    },
    parts: ['tablist', 'tab', 'close', 'panel', 'empty'],
  },
  'tab-view-item': {
    html: `<metro-tab-view label="Editor">
  <metro-tab-view-item value="draft" label="Draft" closable>
    <label>Title <input data-metro-focus="title" value="Trip report"></label>
  </metro-tab-view-item>
  <p slot="empty">No draft open.</p>
</metro-tab-view>`,
    attributes: {
      value: ['string', 'Give the tab a unique, nonempty key in its tab view.'],
      label: ['string', 'Set the tab text. Defaults to `value`.'],
      disabled: ['boolean', 'When present, prevent selection, closing, and moving.'],
      closable: ['boolean', 'When present, show a close button and allow the parent to close this tab.'],
    },
    properties: {
      session: ['unknown', 'Store app data that should move with the tab, such as a draft.'],
      focusKey: ['string | undefined', 'Last `data-metro-focus` key recorded inside the panel, if any. Read only.'],
    },
    methods: {
      'restoreFocus(key?)': 'Focus the last active control or find a visible control by its `data-metro-focus` key. Returns true if focus succeeds.',
    },
    slots: { default: 'Supply the document or controls for this tab.' },
  },
  frame: {
    html: `<metro-frame>
  <metro-page value="trips" label="Trips">
    <button type="button" id="open">Show ticket</button>
  </metro-page>
  <metro-page value="ticket" label="Ticket">
    Seat 14A
    <button type="button" id="return">Back to trips</button>
  </metro-page>
</metro-frame>`,
    script: `const trips = document.querySelector('metro-frame');
document.querySelector('#open').onclick = () => trips.navigate('ticket');
document.querySelector('#return').onclick = () => trips.back();`,
    attributes: {
      value: ['string', 'Key of the current page. Defaults to the first available page. Changing it directly clears local history without navigation events.'],
    },
    properties: {
      visit: ['MetroFrameVisit | null', 'Current visit with `value`, optional `params`, and optional `state`. Read only.'],
      page: ['MetroPage | null', 'Current page element, if any. Read only.'],
      canGoBack: ['boolean', 'True if an earlier visit still has an available page. Read only.'],
    },
    methods: {
      'navigate(value, options?)': 'Open a page with optional `params` and `state`. Set `replace` to replace the current visit. Returns true on success.',
      'back()': 'Return to the latest available visit and restore focus. Returns true if navigation succeeds.',
      'saveState(state)': 'Save a snapshot on the current visit for use when the user returns.',
    },
    events: {
      'metro-before-navigate': 'Before navigation, `detail` contains the `from` and `to` visits and `direction`. Cancel to stay on the page.',
      'metro-navigate': 'After navigation, `detail` contains the `from` and `to` visits and the `direction` (`forward`, `replace`, or `back`).',
    },
    slots: { default: 'Add direct `metro-page` children. The frame displays only the current page.' },
  },
  page: {
    html: `<metro-frame>
  <metro-page value="welcome">
    <h2 slot="title">Welcome</h2>
    <p>Pick up your badge at reception.</p>
  </metro-page>
</metro-frame>`,
    attributes: {
      value: ['string', 'Give the page a unique, nonempty key in its frame.'],
      label: ['string', 'Supply a level-one heading when the `title` slot is empty.'],
    },
    methods: {
      'focus(options?)': 'Focus the heading area or the page itself if it has no title.',
    },
    slots: {
      default: 'Supply the page body.',
      title: 'Replace the label with a custom title. A heading keeps its level.',
      commands: 'Place a `metro-command-bar` here. With `profile="wp8"`, the page reserves space below the content or on the right for a vertical bar. Set the bar opacity below 1 to overlay the content.',
    },
    parts: ['page', 'heading', 'body'],
  },
} as const;
