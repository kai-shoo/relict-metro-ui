const selection = {
  label: ['string', 'Name the collection for assistive technology.'],
  'selection-mode': ['none | single | multiple', 'Choose how many items the user can select. The default is `none`.', 'selectionMode'],
  value: ['string', 'Set one selected key. Read the property for the first selected key or an empty string.'],
  activatable: ['boolean', 'When present, let users activate an item with Enter. A click also activates it when selection is off.'],
  disabled: ['boolean', 'When present, prevent user interaction with the collection.'],
} as const;

const selectedValues = ['readonly string[]', 'Get or replace the selected keys in display order. Disabled items do not count.'] as const;

const selectionEvents = {
  'metro-selection-change': 'When the user changes the selection, `detail.selectedValues` lists the selected keys. `detail.value` is the first key or an empty string.',
  'metro-item-activate': 'When the user activates an item, `detail.value` gives its key.',
} as const;

const collectionItems = ['readonly MetroCollectionItem[] | null', 'Supply rows with a unique `value`, a `label` and an optional `disabled` flag. Set to `null` to use direct `metro-list-item` children.'] as const;

const unassignedEmpty = 'This slot stays unassigned. Show an empty message outside the component.';

const collection = {
  properties: {
    items: collectionItems,
    selectedValues,
  },
  methods: {
    'focus(options?)': 'Focus the active item or the collection when selection or activation is on.',
    'focusItem(value, options?)': 'Focus an enabled item by key. Returns true if it received focus.',
    'getAnchor()': 'Return the first visible item’s `key`, vertical `axis` and pixel `offset`, or `null` if no item is visible.',
    'restoreAnchor(anchor)': 'Scroll to a saved item and offset. Returns false if the anchor is invalid or the item is unavailable.',
  },
  events: selectionEvents,
  slots: {
    default: 'Add direct `metro-list-item` children in display order. Each item gets its own row or cell.',
    empty: unassignedEmpty,
  },
  parts: ['viewport', 'row', 'item', 'content', 'mark'],
} as const;

const columns = ['number', 'Set the number of grid columns. The default, 0, fits the available width.'] as const;

const renderItem = ['MetroItemRenderer | null', 'Set a function that fills `container` from `(item, container, index)`. It takes priority over a direct `template` child with `data-metro-field` bindings.'] as const;

const renderedElement = {
  'getElement(key)': 'Return the content container for a rendered data key, or `null` if none exists.',
} as const;

export default {
  'list-view': {
    html: `<metro-list-view label="Opening hours">
  <metro-list-item value="weekdays">Monday to Friday · 9 am to 6 pm</metro-list-item>
  <metro-list-item value="weekend">Saturday and Sunday · Closed</metro-list-item>
</metro-list-view>`,
    attributes: selection,
    ...collection,
  },
  'list-item': {
    html: `<metro-list-box label="Ticket type">
  <metro-list-item value="adult">Adult</metro-list-item>
  <metro-list-item value="student" disabled>Student · Sold out</metro-list-item>
</metro-list-box>`,
    attributes: {
      value: ['string', 'Give the item a nonempty key that is unique in the collection.'],
      label: ['string', 'Supply a text label. The item shows this label or its key when the slot is empty.'],
      disabled: ['boolean', 'When present, the parent skips this item for selection, activation and moves.'],
    },
    slots: {
      default: 'Supply the row content. In a `metro-list-group`, only the text is used if `label` is absent.',
    },
  },
  'list-box': {
    html: `<metro-list-box label="Paper size" value="a4">
  <metro-list-item value="a4">A4</metro-list-item>
  <metro-list-item value="letter">Letter</metro-list-item>
</metro-list-box>`,
    attributes: {
      ...selection,
      'selection-mode': ['none | single | multiple', 'Choose how many items the user can select. The default is `single`.', 'selectionMode'],
    },
    ...collection,
  },
  'list-details': {
    html: `<metro-list-details list-label="Workshops">
  <button type="button" slot="list">Bookbinding</button>
  <p slot="details">Saturday at 10 am in Studio 2.</p>
  <p slot="empty">Choose a workshop.</p>
</metro-list-details>`,
    script: `const view = document.querySelector('metro-list-details');
const workshop = view.querySelector('button');
workshop.onclick = () => view.showDetails('bookbinding', workshop);`,
    attributes: {
      value: ['string', 'Key of the open item. Set an empty string to close the details. Direct changes do not emit navigation events.'],
      'list-label': ['string', 'Name the list pane. The default is `List`.', 'listLabel'],
      'details-label': ['string', 'Name the details pane. The default is `Details`.', 'detailsLabel'],
      'back-label': ['string', 'Set the return button text. The default is `Back`.', 'backLabel'],
    },
    methods: {
      'showDetails(value, source?)': 'Open details for a key. Pass the list control as `source` to restore focus on return. Returns true if the key changed.',
      'back()': 'Close details and return focus to the list. Returns true if the pane closed.',
    },
    events: {
      'metro-before-details-change': 'Before navigation, `detail` gives `previousValue`, `value` and `reason` (`open` or `back`). Call `preventDefault()` to cancel.',
      'metro-details-change': 'After navigation, `detail` gives `previousValue`, `value` and `reason` (`open` or `back`).',
    },
    slots: {
      list: 'Supply controls that call `showDetails`.',
      details: 'Show the content for the current key. Update it when the key changes.',
      empty: 'Show a prompt in the details pane when no item is open.',
    },
    parts: ['list', 'details', 'back'],
  },
  'list-group': {
    html: `<metro-long-list-selector label="Groceries" selection-mode="multiple">
  <metro-list-group value="fruit" label="Fruit">
    <metro-list-item value="apple">Apples</metro-list-item>
    <metro-list-item value="pear">Pears</metro-list-item>
  </metro-list-group>
</metro-long-list-selector>`,
    attributes: {
      value: ['string', 'Give this direct child of `metro-long-list-selector` a unique, nonempty group key.'],
      label: ['string', 'Name the group in its heading and Quick Jump. Defaults to the group key.'],
    },
    properties: {
      items: ['readonly MetroCollectionItem[]', 'Read the row data from direct `metro-list-item` children. Hidden items are omitted. Use unique row keys across groups. Read only.'],
    },
  },
  'long-list-selector': {
    html: `<metro-long-list-selector label="Produce" selection-mode="single"></metro-long-list-selector>`,
    script: `document.querySelector('metro-long-list-selector').groups = [
  { value: 'a', label: 'A', items: [{ value: 'apricot', label: 'Apricot' }] },
  { value: 'p', label: 'P', items: [{ value: 'plum', label: 'Plum' }] }
];`,
    attributes: {
      ...selection,
      'jump-label': ['string', 'Name the Quick Jump button and dialog. The default is `Groups`.', 'jumpLabel'],
      'cancel-label': ['string', 'Set the text for closing Quick Jump. The default is `Cancel`.', 'cancelLabel'],
      'group-selection': ['boolean', 'When present in `multiple` mode, add a checkbox for each group.', 'groupSelection'],
      'item-height': ['number', 'Set the fixed row height in CSS pixels. The default is 56.', 'itemHeight'],
      'group-height': ['number', 'Set the heading height in CSS pixels. The default is 78. The current heading stays at the top if the list has room for it and one row.', 'groupHeight'],
      'current-item': ['string', 'Mark the row for the record on display. This key is independent of selection and focus.', 'currentItem'],
    },
    properties: {
      groups: ['readonly MetroListGroupData[] | null', 'Supply groups with `value`, `label` and `items`. Use unique row keys across groups. Set to `null` to read direct `metro-list-group` children.'],
      selectedValues,
    },
    methods: {
      'focus(options?)': 'Focus the current tab stop or the grid.',
      'focusItem(value)': 'Scroll to an enabled row and focus it. Returns false for a missing or disabled row or a disabled list.',
      'jumpToGroup(value)': 'Move to a group without emitting a jump event. Returns false if the group has no rows, is missing or the list is disabled.',
      'getAnchor()': 'Return the first visible row’s `key`, vertical `axis` and pixel `offset`, or `null`. A heading also has `group` set to true.',
      'restoreAnchor(anchor)': 'Scroll to a saved row or heading and offset. Returns false if the anchor is invalid or the row is missing.',
    },
    events: {
      ...selectionEvents,
      'metro-group-jump': 'After a Quick Jump choice, `detail.value` gives the group key. `detail.itemValue` gives the first enabled row key or `null`.',
    },
    slots: {
      header: 'Place content before the first group. It scrolls with the list.',
      footer: 'Place content after the last group. It scrolls with the list.',
      empty: 'Show a message between the header and footer when there are no rows.',
    },
    parts: ['viewport', 'header', 'footer', 'row', 'item', 'item-label', 'mark', 'group', 'group-button', 'group-select', 'overview', 'jump-dialog', 'jump-heading', 'jump-grid', 'jump-tile'],
  },
  'grid-view': {
    html: `<metro-grid-view label="Seat" columns="2" selection-mode="single">
  <metro-list-item value="1a">1A</metro-list-item>
  <metro-list-item value="1b">1B</metro-list-item>
  <metro-list-item value="2a">2A</metro-list-item>
  <metro-list-item value="2b">2B</metro-list-item>
</metro-grid-view>`,
    attributes: { ...selection, columns },
    ...collection,
  },
  'items-view': {
    html: `<metro-items-view label="Toppings" selection-mode="multiple"></metro-items-view>`,
    script: `document.querySelector('metro-items-view').items = [
  { value: 'olive', label: 'Olives' },
  { value: 'pepper', label: 'Peppers' }
];`,
    attributes: {
      ...selection,
      layout: ['list | grid', 'Arrange items in a list or grid. The default is `list`.', 'itemLayout'],
      columns,
    },
    ...collection,
    properties: { ...collection.properties, renderItem },
    methods: { ...collection.methods, ...renderedElement },
    parts: [...collection.parts, 'item-content'],
  },
  'items-repeater': {
    html: `<metro-items-repeater>
  <template><strong data-metro-field="name"></strong></template>
</metro-items-repeater>`,
    script: `document.querySelector('metro-items-repeater').items = [
  { value: 'mon', name: 'Monday' },
  { value: 'tue', name: 'Tuesday' }
];`,
    properties: {
      items: ['readonly T[]', 'Assign a new array to update the rows. The repeater skips empty and duplicate keys.'],
      keyFor: ['((item) => string) | null', 'Return a stable key. By default, the repeater uses a string or number item, or the string `value` of an object.'],
      renderItem,
    },
    methods: renderedElement,
    slots: { empty: 'Show a message when there are no rows to render.' },
    parts: ['items', 'item-content'],
  },
  'tree-view': {
    html: `<metro-tree-view label="Menu" value="soup">
  <metro-tree-item value="lunch" label="Lunch" expanded>
    <metro-tree-item value="soup" label="Soup"></metro-tree-item>
    <metro-tree-item value="salad" label="Salad"></metro-tree-item>
  </metro-tree-item>
</metro-tree-view>`,
    attributes: {
      ...selection,
      'selection-mode': ['none | single', 'Allow one selection by default. Use `none` to turn selection off.', 'selectionMode'],
      value: ['string', 'Set the selected node key. Read the property for the current key or an empty string.'],
    },
    properties: {
      expandedValues: ['readonly string[]', 'Get or replace the keys of expanded branches. Use an empty array to collapse all branches.'],
    },
    methods: {
      'focus(options?)': 'Focus the active node or the tree.',
      'focusItem(value, options?)': 'Focus a visible, enabled node by key. Returns true if it received focus.',
    },
    events: {
      ...selectionEvents,
      'metro-expand-change': 'When the user opens or closes a branch, `detail` gives its `value`, its `expanded` state and all `expandedValues`.',
    },
    slots: {
      default: 'Add root `metro-tree-item` elements. Nest more items inside each branch.',
      empty: unassignedEmpty,
    },
    parts: ['tree'],
  },
  'tree-item': {
    html: `<metro-tree-view label="Book outline">
  <metro-tree-item value="part-1" expanded>
    <strong slot="label">Part one</strong>
    <metro-tree-item value="chapter-1">The crossing</metro-tree-item>
  </metro-tree-item>
</metro-tree-view>`,
    attributes: {
      value: ['string', 'Give the node a nonempty key that is unique across the tree.'],
      label: ['string', 'Name the node. If omitted, the tree uses the label content or the key.'],
      expanded: ['boolean', 'When present, show the child nodes. The tree updates this flag as the branch opens or closes.'],
      disabled: ['boolean', 'When present, prevent interaction with this node and its controls.'],
    },
    slots: {
      default: 'Nest `metro-tree-item` children here. The node uses other text and elements as its label.',
      label: 'Supply formatted content for the node name.',
      actions: 'Add controls that work independently of node selection.',
    },
    parts: ['row', 'disclosure', 'label', 'group'],
  },
  'reorder-list': {
    html: `<metro-reorder-list label="Task priority">
  <metro-list-item value="pack">Pack the bags</metro-list-item>
  <metro-list-item value="call">Call a taxi</metro-list-item>
</metro-reorder-list>`,
    script: `const list = document.querySelector('metro-reorder-list');
list.addEventListener('metro-reorder', ({ detail }) => {
  const rows = Array.from(list.children);
  const find = key => rows.find(row => row.value === key);
  list.insertBefore(find(detail.value), find(detail.before) ?? null);
});`,
    attributes: {
      label: ['string', 'Name the list. The default is `Reorder items`.'],
      'handle-label': ['string', 'Set the text before each item name on its move handle. The default is `Move`.', 'handleLabel'],
      instructions: ['string', 'Set the keyboard instructions for the move handles.'],
      disabled: ['boolean', 'When present, prevent reordering and transfers.'],
      transfer: ['move | copy | move copy', 'Allow these operations inside `metro-collection-transfer`. Give the list a unique `id`. Transfers are off by default.'],
      'group-key': ['string', 'Identify the group for shared selection and batch transfers. Defaults to the list ID.', 'groupKey'],
    },
    properties: {
      items: collectionItems,
      values: ['readonly string[]', 'Item keys in the current order. Read only.'],
      proposal: ['MetroReorderDetail | null', 'Proposed order during a move, or `null` when idle. Read only.'],
      transferItems: ['readonly MetroCollectionItem[]', 'Current item records for the transfer controls. Read only.'],
      transferOperations: ['readonly MetroTransferOperation[]', 'Allowed transfer operations from `transfer`. Read only.'],
    },
    methods: {
      'focusItem(value, options?)': 'Focus the move handle for a key. Returns true if it received focus.',
      'showTransferInsertion(before?)': 'Show the insertion marker before a key. Pass `null` for the end or omit the key to hide the marker.',
      'cancel()': 'Cancel a move and restore focus to its handle. Returns false if no move was active.',
    },
    events: {
      'metro-reorder-preview': 'When the insertion point changes, `detail` gives the moved `value`, the next key `before` or `null`, proposed `values` and `source` (`keyboard` or `pointer`).',
      'metro-reorder': 'When the user confirms a new order, apply `detail.values` or cancel the event. The detail also gives `value`, `before` and `source`.',
      'metro-transfer-list-change': 'When the available rows change with transfers enabled, the list alerts its transfer controls. This event has no detail.',
    },
    slots: {
      default: 'Add direct `metro-list-item` children in the current order.',
      empty: unassignedEmpty,
    },
    parts: ['list', 'item', 'content', 'handle', 'marker', 'status'],
  },
  'table-view': {
    html: `<metro-table-view label="Stock"></metro-table-view>`,
    script: `const table = document.querySelector('metro-table-view');
table.columns = [
  { key: 'name', label: 'Item', rowHeader: true },
  { key: 'count', label: 'In stock', sortable: true }
];
table.rows = [
  { id: 'mug', cells: { name: 'Mugs', count: 12 } },
  { id: 'tray', cells: { name: 'Trays', count: 4 } }
];`,
    attributes: {
      label: ['string', 'Set the table caption. The default is `Data`.'],
      locale: ['string', 'Choose the locale for text sorting. Defaults to the browser locale.'],
      'empty-label': ['string', 'Show a message when there are no rows. The default is `No rows`.', 'emptyLabel'],
      'action-label': ['string', 'Set the action column heading and button text. Leave it empty to omit the column.', 'actionLabel'],
    },
    properties: {
      columns: ['readonly MetroTableColumn[]', 'Set a unique `key` and a `label` for each column. Use `sortable` for a sort button or `rowHeader` for row headings.'],
      rows: ['readonly MetroTableRow[]', 'Give each row a unique `id` and `cells` indexed by column key. Use `label` to name the row and `disabled` to block its action.'],
      sort: ['MetroTableSort | null', 'Set a sortable column `key` and a `direction` of `ascending` or `descending`. Set to `null` to restore input order.'],
    },
    events: {
      'metro-sort-change': 'When the user sorts a column, `detail.key` identifies the column and `detail.direction` gives the new order.',
      'metro-row-activate': 'When the user presses a row action, `detail` contains the row `id` and the full `row` record.',
    },
    parts: ['viewport', 'table', 'caption', 'header', 'sort', 'row', 'cell', 'action', 'empty'],
  },
  chart: {
    html: `<metro-chart label="Books read"></metro-chart>`,
    script: `const chart = document.querySelector('metro-chart');
chart.categories = [
  { id: 'jan', label: 'Jan' },
  { id: 'feb', label: 'Feb' }
];
chart.series = [
  { id: 'books', label: 'Books', values: { jan: 2, feb: 5 } }
];`,
    attributes: {
      type: ['bar | line', 'Choose a plot type. The default is `bar`.'],
      label: ['string', 'Set the chart title. The default is `Chart`.'],
      locale: ['string', 'Choose the locale for axis numbers. Defaults to the browser locale.'],
      'category-label': ['string', 'Name the first column of the data table. The default is `Category`.', 'categoryLabel'],
      'data-label': ['string', 'Name the control that opens the data table. The default is `Data`.', 'dataLabel'],
      'empty-label': ['string', 'Show a message when no values can be plotted. The default is `No data`.', 'emptyLabel'],
      'missing-label': ['string', 'Describe missing table values for assistive technology. The default is `No value`.', 'missingLabel'],
    },
    properties: {
      categories: ['readonly MetroChartCategory[]', 'Supply a unique `id` and a `label` for each category in display order.'],
      series: ['readonly MetroChartSeries[]', 'Give each series an `id`, a `label` and numeric `values` indexed by category ID. Omit a value or use `null` for a gap. Set `color` to override the series color.'],
    },
    parts: ['figure', 'title', 'plot', 'chart', 'axis', 'gridline', 'tick', 'category-label', 'bar', 'line', 'point', 'legend', 'data', 'data-toggle', 'table', 'empty'],
  },
  'collection-transfer': {
    html: `<metro-collection-transfer label="Move a task">
  <metro-reorder-list id="todo" label="To do" transfer="move">
    <metro-list-item value="water">Water the plants</metro-list-item>
  </metro-reorder-list>
  <metro-reorder-list id="done" label="Done" transfer="move"></metro-reorder-list>
</metro-collection-transfer>`,
    script: `const transfer = document.querySelector('metro-collection-transfer');
transfer.addEventListener('metro-before-transfer', ({ detail }) => detail.accept());
transfer.addEventListener('metro-transfer', ({ detail }) => {
  const task = detail.source.querySelector('metro-list-item');
  detail.target.append(task);
});`,
    attributes: {
      label: ['string', 'Set the form legend. The default is `Transfer between lists`.'],
      'controls-hidden': ['boolean', 'When present, hide the transfer form. A pending transfer still has a cancel button.', 'controlsHidden'],
      disabled: ['boolean', 'When present, block transfers between lists.'],
    },
    properties: {
      labels: ['Partial<MetroTransferLabels>', 'Override field names, button text and functions that build status messages.'],
      selection: ['MetroSelectionSet | null', 'Set a shared selection to transfer several items together. Match the group keys to the lists.'],
      pending: ['boolean', 'True while the transfer waits for approval. Read only.'],
      proposal: ['MetroTransferProposal | null', 'Current single-item proposal, or `null` if none exists. Read only.'],
      batchProposal: ['MetroTransferBatchProposal | null', 'Current proposal for the selected items, or `null` if none exists. Read only.'],
    },
    methods: {
      'begin(source, value, input?)': 'Start a transfer from a list and item key. Input defaults to `programmatic`. Returns true if the transfer started.',
      'beginBatch(source, value, input?)': 'Start a batch from a selected item and its list. Returns false if the selection is invalid or approval is pending.',
      'propose(target, before, operation)': 'Preview a `move` or `copy` before a target key or at the end with `null`. Returns true for a valid position.',
      'commit()': 'Request approval from the target list. Returns a promise that resolves to true when the component emits the approved transfer.',
      'cancel()': 'Stop the transfer and abort any pending approval. Returns false if no transfer was active.',
    },
    events: {
      'metro-transfer-preview': 'When the position changes, `detail` gives `source`, `target`, `value`, `before`, `operation` and `input`.',
      'metro-before-transfer': 'The target list requests approval. The event bubbles here. The proposal in `detail` adds an abort `signal` and `accept()`. Pass a new key or a promise to `accept` if needed.',
      'metro-transfer': 'After approval, `detail` adds `targetValue`, `sourceValues` and `targetValues` to the proposal. Apply both lists in one update.',
      'metro-transfer-batch-preview': 'When the batch position changes, `detail` gives `items`, `target`, `targetGroup`, `before`, `operation` and `input`.',
      'metro-before-transfer-batch': 'The target list requests approval. The event bubbles here. The batch proposal in `detail` adds an abort `signal` and `accept`. Call `accept()` to move or `accept(newKeys)` to copy in item order.',
      'metro-transfer-batch': 'After approval, `detail` adds `targetKeys` and `updates` to the batch proposal. Apply each update’s `values` to its `list`.',
    },
    slots: {
      default: 'Add `metro-reorder-list` elements. Give each a unique `id` and set `transfer` to allow the same operation on both lists.',
    },
    parts: ['controls', 'confirm', 'cancel', 'status'],
  },
  'cross-slide': {
    html: `<metro-cross-slide value="map" label="Trail map" selected>
  Trail map
</metro-cross-slide>`,
    attributes: {
      value: ['string', 'Set a nonempty row key to enable selection.'],
      label: ['string', 'Append the row name to the accessible name of the selection button.'],
      'select-label': ['string', 'Set the button text. The default is `Select`.', 'selectLabel'],
      selected: ['boolean', 'When present, mark the row as selected. The control updates this flag on each toggle.'],
      disabled: ['boolean', 'When present, disable the button and touch gestures.'],
      axis: ['horizontal | vertical', 'Choose the slide direction across the scroll axis. The default is `horizontal`.'],
      threshold: ['number', 'Set the minimum slide distance in CSS pixels. Use a value above 8. The default is 12.'],
      'max-distance': ['number', 'Set the distance that cancels selection in CSS pixels. Use a value above `threshold`. The default is 72.', 'maxDistance'],
      'transfer-gesture': ['boolean', 'When present, start a transfer gesture at `max-distance`.', 'transferGesture'],
    },
    events: {
      'metro-cross-slide-change': 'When the user toggles selection, `detail` gives the row `value`, the new `selected` state and the `source` (`slide` or `button`).',
      'metro-cross-slide-transfer': 'During a transfer gesture, `detail` gives the `phase` (`start`, `move`, `drop` or `cancel`), `value`, `pointerId`, `clientX` and `clientY`.',
    },
    slots: { default: 'Place the row content beside the selection button.' },
    parts: ['surface', 'row', 'content', 'select'],
  },
} as const;
