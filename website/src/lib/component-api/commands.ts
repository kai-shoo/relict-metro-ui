const disabled = ['boolean', 'When present, prevents activation.'] as const;
const buttonLabel = ['string', 'Sets the accessible name and supplies text when the slot is empty.'] as const;
const checked = ['boolean', 'When present, the button is pressed. Read `checked` for the current state after each toggle.'] as const;

const menuCommands = [
  'readonly MetroMenuCommand[]',
  'Set a unique `id` and a `label` for each item. Optional fields are `iconName`, `icon`, `disabled` and `checked`.',
] as const;
const commandEvent = 'Choosing a command reports `detail.id`. For toggles, assign a new `commands` array with the requested `detail.checked` state.';
const closeEvent = 'When the menu closes, `detail.reason` is `action`, `dismiss`, `escape` or `programmatic`.';
const returnFocus = ['HTMLElement | null', 'Fallback focus target if the opener is unavailable.'] as const;
const menuProperties = {
  commands: menuCommands,
  open: ['boolean', 'Read-only. True while the menu is open.'],
  returnFocus,
} as const;
const menuMethods = {
  'show()': 'Opens the menu if the button is enabled and has commands.',
  'close()': 'Closes the menu or cancels a pending request to open it.',
} as const;
const menuParts = ['trigger', 'surface', 'item', 'icon', 'label'] as const;

const flyoutAttributes = {
  label: ['string', 'Sets the accessible name. Defaults to `Commands`.'],
  'trigger-label': ['string', 'Set the button text to show a built-in opener.', 'triggerLabel'],
  open: ['boolean', 'When present, the flyout is open. The property tracks the current state.'],
  'pass-through': ['boolean', 'When present, an outside click also reaches the underlying element.', 'passThrough'],
} as const;
const flyoutMethods = {
  'show(anchor?)': 'Opens beside the specified element or the focused element.',
  'showAt(anchor, { x, y })': 'Opens at viewport coordinates. Focus returns to the anchor on close.',
  'close()': 'Closes the flyout and restores focus to the opener when possible.',
  'focus(options?)': 'Focuses the built-in opener if present, or the host if focusable.',
} as const;

const moreLabel = ['string', 'Names the overflow button. Defaults to `More commands`.', 'moreLabel'] as const;
const barCommands = 'Set a unique `id` and a `label` for each command. Optional fields are `iconName`, `icon`, `placement`, `priority`, `disabled` and `checked`.';
const barParts = ['bar', 'primary', 'command', 'icon', 'overflow-toggle', 'overflow', 'separator'] as const;
const appButton = {
  attributes: {
    'command-id': ['string', 'Use a unique ID. Without one, the button is disabled.', 'commandId'],
    label: ['string', 'Sets the command text. Defaults to the command ID.'],
    'icon-name': ['MetroIconName', 'Selects a built-in icon. Takes precedence over `icon`.', 'iconName'],
    icon: ['string', 'Displays a text symbol as the icon.'],
    disabled,
    placement: ['primary | secondary', 'Defaults to `primary`. Use `secondary` for the overflow menu.'],
    priority: ['number', 'Higher values keep primary commands on the bar when space is limited. Defaults to 0.'],
  },
  properties: {
    command: ['MetroCommand', 'Read-only. Returns a snapshot of the command that the parent bar renders.'],
  },
  methods: {
    'click()': 'Activates the button if it is enabled.',
    'focus(options?)': 'Focuses the inner button when used on its own.',
  },
  parts: ['button', 'icon', 'label'],
} as const;

export default {
  'toggle-button': {
    html: `<metro-toggle-button checked>Show notes</metro-toggle-button>
<p id="notes">Meet at the north entrance.</p>`,
    script: `const toggle = document.querySelector('metro-toggle-button');
toggle.addEventListener('change', () => {
  document.querySelector('#notes').hidden = !toggle.checked;
});`,
    attributes: { checked, disabled, label: buttonLabel },
    methods: { 'click()': 'Toggles the button if it is enabled.' },
    events: {
      input: 'Fires when activation changes `checked`. Read the property on the button.',
      change: 'Follows `input` for the same toggle. Read `checked` for the new state.',
    },
    slots: { default: 'Button text. Keep the label the same in both states.' },
    parts: ['button'],
  },
  'repeat-button': {
    html: `<metro-repeat-button interval="150">Remove one</metro-repeat-button>
Items left: <output id="remaining">20</output>`,
    script: `const remove = document.querySelector('metro-repeat-button');
const remaining = document.querySelector('#remaining');
remove.addEventListener('metro-activate', () => {
  remaining.value = Number(remaining.value) - 1;
  remove.disabled = remaining.value === '0';
});`,
    attributes: {
      disabled,
      label: buttonLabel,
      delay: ['number', 'Time before the first repeat in milliseconds. Defaults to 400.'],
      interval: ['number', 'Time between repeats in milliseconds. Defaults to 80. The minimum is 16.'],
    },
    methods: { 'click()': 'Activates the enabled button once without starting a repeat.' },
    events: {
      'metro-activate': 'A short press sets `detail.repeat` to false. Each activation during a hold sets it to true.',
    },
    slots: { default: 'Button text. Use a label that describes one step.' },
    parts: ['button'],
  },
  'drop-down-button': {
    html: `<metro-drop-down-button label="Align text"></metro-drop-down-button>
<p id="caption">Evening light</p>`,
    script: `const align = document.querySelector('metro-drop-down-button');
align.commands = [
  { id: 'start', label: 'Start' },
  { id: 'center', label: 'Center' },
  { id: 'end', label: 'End' }
];
align.addEventListener('metro-command', ({ detail }) => {
  document.querySelector('#caption').style.textAlign = detail.id;
});`,
    attributes: {
      label: buttonLabel,
      'menu-label': ['string', 'Names the menu. Defaults to `label`, then `Commands`.', 'menuLabel'],
      disabled,
    },
    properties: menuProperties,
    methods: {
      ...menuMethods,
      'click()': 'Opens or closes the menu through the trigger.',
      'focus(options?)': 'Focuses the menu trigger.',
    },
    events: { 'metro-command': commandEvent, 'metro-close': closeEvent },
    slots: { default: 'Trigger text. Defaults to `label`, then `Options`.' },
    parts: [...menuParts, 'indicator'],
  },
  'split-button': {
    html: `<metro-split-button label="Add 1 minute" primary-command="1"
  menu-label="Add more time"></metro-split-button>
Minutes: <output id="minutes">0</output>`,
    script: `const add = document.querySelector('metro-split-button');
const minutes = document.querySelector('#minutes');
add.commands = [{ id: '5', label: 'Add 5 minutes' }];
add.addEventListener('metro-command', ({ detail }) => {
  minutes.value = Number(minutes.value) + Number(detail.id);
});`,
    attributes: {
      label: ['string', 'Names the primary button and supplies text when the slot is empty.'],
      'primary-command': ['string', 'Sets the primary action ID. Defaults to `primary`.', 'primaryCommand'],
      'menu-label': ['string', 'Names the menu and its trigger. Uses the primary label followed by “options”, or `More options` without a label.', 'menuLabel'],
      disabled: ['boolean', 'When present, both buttons are disabled.'],
    },
    properties: {
      ...menuProperties,
      returnFocus: ['HTMLElement | null', 'Fallback when the menu trigger is unavailable. Leave unset to use the primary button.'],
    },
    methods: {
      ...menuMethods,
      'click()': 'Runs the primary action if enabled.',
      'focus(options?)': 'Focuses the primary button.',
    },
    events: {
      'metro-command': 'The primary action and menu choices report `detail.id`. Menu toggles also request a new state in `detail.checked`.',
      'metro-close': closeEvent,
    },
    slots: { default: 'Primary button text. Defaults to `label`, then `Action`.' },
    parts: ['primary', ...menuParts, 'indicator'],
  },
  hyperlink: {
    html: `<metro-hyperlink href="#hours">Opening hours</metro-hyperlink>
<h2 id="hours">Opening hours</h2>
<p>Monday to Friday, 9 am to 5 pm.</p>`,
    attributes: {
      href: ['string | null', 'Sets the destination URL or fragment. Without it, the link has no destination.'],
      target: ['string', 'Selects where to open the link. Use `_blank` for a new tab or window.'],
      rel: ['string', 'Sets space-separated link relationships, such as `noopener`.'],
      label: ['string', 'Overrides the accessible name. Supply visible text in the slot.'],
    },
    methods: { 'click()': 'Activates the inner link.' },
    slots: { default: 'Link text and optional icon.' },
    parts: ['link'],
  },
  'share-button': {
    html: `<metro-share-button text="Book club meets at 6 pm in Room 3." copy-fallback>
  Share meeting details
</metro-share-button>`,
    attributes: {
      label: buttonLabel,
      'share-title': ['string', 'Sets the title to share.', 'shareTitle'],
      text: ['string', 'Sets the message to share. Copy uses this text when no URL is set.'],
      url: ['string', 'Sets the link to share or copy.'],
      'context-key': ['string', 'Identifies the current item. Changing it resets the status and discards pending results.', 'contextKey'],
      'copy-fallback': ['boolean', 'When present, shows a separate copy button if copying is available.', 'copyFallback'],
      'copy-label': ['string', 'Sets the copy button text. Defaults to `Copy link` or `Copy text`.', 'copyLabel'],
      disabled: ['boolean', 'When present, prevents sharing and copying.'],
    },
    properties: {
      data: ['MetroShareData | undefined', 'Overrides `share-title`, `text` and `url`. Supply `title`, `text`, `url` or a `files` array of File objects.'],
      shareAdapter: ['MetroShareAdapter | null | undefined', 'Provide `share(data)` and optional `canShare(data)`. Use `undefined` for Web Share or `null` to disable sharing.'],
      copyAdapter: ['MetroCopyAdapter | null | undefined', 'Provide an async function that copies its text argument. Use `undefined` for the Clipboard API or `null` to disable copying.'],
      shareMessages: ['Partial<Record<MetroShareStatus, string>>', 'Override status messages by key, such as `pending` or `copied`.'],
      shareStatus: ['MetroShareStatus', 'Read-only. Starts at `idle`, changes to `pending` during a request, then shows the result status.'],
      shareAvailable: ['boolean', 'Read-only. True if the current data can be shared.'],
      copyAvailable: ['boolean', 'Read-only. True when the copy button can appear for this content.'],
    },
    methods: { 'focus(options?)': 'Focuses the share button.' },
    events: {
      'metro-share-result': 'Reports a completed request. Read `detail.method` (share or copy), `detail.requestId`, `detail.contextKey` and `detail.status` (shared, copied, cancelled, unsupported or error).',
    },
    slots: { default: 'Share button text. Defaults to `label`, then `Share`.' },
    parts: ['actions', 'button', 'copy', 'status'],
  },
  'command-bar': {
    html: `<metro-command-bar label="Draft tools"></metro-command-bar>
<label>Draft <input id="draft" value="Morning light"></label>`,
    script: `const bar = document.querySelector('metro-command-bar');
const draft = document.querySelector('#draft');
bar.commands = [
  { id: 'select', label: 'Select all' },
  { id: 'clear', label: 'Clear', placement: 'secondary' }
];
bar.addEventListener('metro-command', ({ detail }) => {
  if (detail.id === 'select') draft.select();
  if (detail.id === 'clear') draft.value = '';
});`,
    attributes: {
      label: ['string', 'Names the command group. Defaults to `Commands`.'],
      'more-label': moreLabel,
      open: ['boolean', 'When present, the bar is expanded. Read `open` for the current state.'],
      profile: ['standard | wp8', 'The default `standard` profile adapts to the available space. Use `wp8` for up to four primary commands with icons. Set `placement: "secondary"` for menu items.'],
      mode: ['default | compact | minimal | minimized', 'Controls the closed horizontal bar. The standard profile supports `default`, `compact` and `minimal`. Use `minimized` to show only the menu button in the WP8 profile.'],
      opacity: ['number', 'WP8 background opacity from 0 to 1. The default is 1. Below 1, the bar overlays the content of its parent `metro-page`.'],
      orientation: ['horizontal | vertical', 'Arranges commands in a row by default. Use `vertical` for a column.'],
      'hide-secondary': ['boolean', 'When present, omits commands with secondary placement.', 'hideSecondary'],
      'fixed-overflow': ['boolean', 'When present, keeps the primary limit at four regardless of available space.', 'fixedOverflow'],
      context: ['string', 'Change the key when the active item changes to close the menu.'],
    },
    properties: {
      commands: ['readonly MetroCommand[]', barCommands + ' Array entries take precedence over direct child buttons with the same ID.'],
      returnFocus: ['HTMLElement | null', 'Fallback when neither the menu button nor a primary command can receive focus.'],
    },
    methods: {
      'closeMenu()': 'Closes the menu and restores focus. Returns true if the menu was open, otherwise false.',
      'focus(options?)': 'Focuses the first enabled primary command or the menu button.',
    },
    events: {
      'metro-command': 'Read `detail.id` on activation. Child toggles update `checked` and bubble the event with `detail.checked`. For array toggles, apply `detail.checked` to a new array.',
    },
    parts: barParts,
  },
  'command-bar-flyout': {
    html: `<metro-command-bar-flyout trigger-label="Letter case"></metro-command-bar-flyout>
<p id="heading">Northern lights</p>`,
    script: `const tools = document.querySelector('metro-command-bar-flyout');
tools.commands = [
  { id: 'uppercase', label: 'Uppercase' },
  { id: 'lowercase', label: 'Lowercase' }
];
tools.addEventListener('metro-command', ({ detail }) => {
  document.querySelector('#heading').style.textTransform = detail.id;
});`,
    attributes: {
      ...flyoutAttributes,
      'more-label': moreLabel,
      context: ['string', 'Change this key to dismiss an open flyout when the active item changes.'],
    },
    properties: { commands: ['readonly MetroCommand[]', barCommands], returnFocus },
    methods: flyoutMethods,
    events: {
      'metro-command': 'Choosing a command closes the flyout. ' + commandEvent,
      'metro-close': 'When the flyout closes, `detail.reason` is `action`, `dismiss`, `escape` or `programmatic`.',
    },
    parts: ['trigger', 'surface', ...barParts],
  },
  'app-bar-button': {
    ...appButton,
    html: `<metro-command-bar label="Clock">
  <metro-app-bar-button
    command-id="now" icon-name="clock" label="Check time"></metro-app-bar-button>
</metro-command-bar>
<output id="time"></output>`,
    script: `const bar = document.querySelector('metro-command-bar');
bar.addEventListener('metro-command', ({ detail }) => {
  if (detail.id === 'now') {
    document.querySelector('#time').value = new Date().toLocaleTimeString();
  }
});`,
    events: {
      'metro-command': 'Activation reports the command ID in `detail.id`. The event bubbles to the parent bar.',
    },
  },
  'app-bar-toggle-button': {
    ...appButton,
    html: `<metro-command-bar label="Message actions">
  <metro-app-bar-toggle-button
    command-id="flag" label="Flag" icon-name="flag"></metro-app-bar-toggle-button>
</metro-command-bar>
<output id="flag">Unflagged</output>`,
    script: `const bar = document.querySelector('metro-command-bar');
bar.addEventListener('metro-command', ({ detail }) => {
  document.querySelector('#flag').value = detail.checked ? 'Flagged' : 'Unflagged';
});`,
    attributes: { ...appButton.attributes, checked },
    events: {
      'metro-command': 'After the button toggles, the event bubbles to the bar with `detail.id` and the new `detail.checked` state.',
    },
  },
  'app-bar-separator': {
    html: `<metro-command-bar label="Text size">
  <metro-app-bar-button command-id="larger" label="Larger"></metro-app-bar-button>
  <metro-app-bar-separator></metro-app-bar-separator>
  <metro-app-bar-button command-id="reset" label="Reset"></metro-app-bar-button>
</metro-command-bar>
<p id="sample">Chapter one</p>`,
    script: `const bar = document.querySelector('metro-command-bar');
bar.addEventListener('metro-command', ({ detail }) => {
  document.querySelector('#sample').style.fontSize = detail.id === 'larger' ? '1.5em' : '';
});`,
    attributes: {
      placement: ['primary | secondary', 'Separates commands in the primary row by default. Use `secondary` between two overflow commands.'],
    },
    parts: ['line'],
  },
  'context-menu': {
    html: `<p id="note" tabindex="0">
  Choose Text style, right-click here, or press Shift+F10.
</p>
<metro-context-menu for="note" label="Text style"
  trigger-label="Text style"></metro-context-menu>`,
    script: `const menu = document.querySelector('metro-context-menu');
menu.commands = [
  { id: 'italic', label: 'Italic' },
  { id: 'normal', label: 'Normal' }
];
menu.addEventListener('metro-command', ({ detail }) => {
  document.querySelector('#note').style.fontStyle = detail.id;
});`,
    attributes: {
      for: ['string', 'Sets the target ID in the same document or shadow root.', 'htmlFor'],
      'system-tray-visible': ['boolean', 'In landscape, reserve the left edge for the System Tray.', 'systemTrayVisible'],
      'application-bar-visible': ['boolean', 'In landscape, reserve the right edge for the Application Bar.', 'applicationBarVisible'],
      ...flyoutAttributes,
    },
    properties: {
      target: ['HTMLElement | null', 'Assign an element to override `for`. Set it to `null` to use the ID again.'],
      commands: menuCommands,
      returnFocus,
    },
    methods: {
      ...flyoutMethods,
      'show(anchor?)': 'Open across the page in portrait or opposite the anchor in landscape. The anchor defaults to the menu target or the focused element.',
      'showAt(anchor, { x, y })': 'Use the pointer position to place the menu. Focus returns to the anchor on close.',
    },
    events: { 'metro-command': commandEvent, 'metro-close': closeEvent },
    parts: menuParts,
  },
} as const;
