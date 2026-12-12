const triggerLabel = ['string', 'Text for the built-in button. Omit it to use your own trigger.', 'triggerLabel'] as const;
const returnFocus = ['HTMLElement | null', 'Fallback focus target if the trigger cannot receive focus on close.'] as const;
const surfaceAttributes = {
  label: ['string', 'Accessible name for the surface. Defaults to `Options`.'],
  'trigger-label': triggerLabel,
  open: ['boolean', 'When present, shows the surface. Read or set `open` to control visibility.'],
  'pass-through': ['boolean', 'When present, an outside click also reaches the element underneath.', 'passThrough'],
} as const;
const surfaceMethods = {
  'show(anchor?)': 'Open beside the anchor. The anchor defaults to the focused element.',
  'showAt(anchor, point)': 'Open at viewport coordinates `{ x, y }`. Use the anchor as the trigger.',
  'close()': 'Hide the surface programmatically.',
  'focus(options?)': 'Focus the built-in button if present. Otherwise, try to focus the host.',
} as const;
const surfaceEvents = {
  'metro-close': 'Fires after closing. `detail.reason` is `action`, `dismiss`, `escape`, or `programmatic`.',
} as const;
const surfaceSlots = {
  default: 'Surface content. Add `data-metro-close` to a button to close the surface on click.',
} as const;
const surfaceParts = ['trigger', 'surface'] as const;
const popupAttributes = {
  ...surfaceAttributes,
  'pass-through': ['boolean', 'Outside clicks pass through even when this attribute is absent. They leave the surface open.', 'passThrough'],
} as const;
const popupMethods = {
  ...surfaceMethods,
  'focusContent(options?)': 'Move focus to the open surface.',
} as const;

const actionState = {
  pending: ['boolean', 'When present, blocks repeat requests and keeps the button focusable.'],
  disabled: ['boolean', 'When present, disables the action buttons.'],
} as const;
const openLabel = ['string', 'Text for the Open action. Defaults to `Open`.', 'openLabel'] as const;
const dismissLabel = ['string', 'Label for the dismiss button. Defaults to `Dismiss`.', 'dismissLabel'] as const;

export default {
  dialog: {
    html: `<metro-dialog trigger-label="View hours" label="Library hours">
  <p>Open Monday to Friday, 9 am to 6 pm.</p>
  <button type="button" slot="actions" data-metro-value="done">Done</button>
</metro-dialog>`,
    attributes: {
      label: ['string', 'Heading and accessible name. Without a heading, the accessible name is `Dialog`.'],
      'trigger-label': triggerLabel,
      open: ['boolean', 'When present, shows the modal dialog. Setting `open` to false skips `metro-before-close`.'],
    },
    properties: {
      returnValue: ['string', 'Result of the last close. Resets to an empty string on open. Read only.'],
      returnFocus,
    },
    methods: {
      'show(trigger?)': 'Open the modal dialog. Focus returns to the trigger or previously focused element on close.',
      'close(value?)': 'Request a close with a result string. Return `false` if canceled or already closed, otherwise `true`.',
    },
    events: {
      'metro-before-close': 'Fires on a close request. Read `detail.value` and `detail.reason` (`action`, `escape`, or `programmatic`). Cancel to keep the dialog open.',
      'metro-close': 'Fires after closing. Read the result in `detail.value` and the cause in `detail.reason`.',
    },
    slots: {
      default: 'Dialog body.',
      actions: 'Action buttons. Set `data-metro-value` on each button to close the dialog with that result.',
    },
    parts: ['trigger', 'surface', 'heading', 'body', 'actions'],
  },

  flyout: {
    html: `<metro-flyout trigger-label="Photo details" label="Photo details">
  <p>PNG image, 1280 × 720 pixels</p>
  <button type="button" data-metro-close>Close</button>
</metro-flyout>`,
    attributes: surfaceAttributes,
    properties: { returnFocus },
    methods: surfaceMethods,
    events: surfaceEvents,
    slots: surfaceSlots,
    parts: surfaceParts,
  },

  'menu-flyout': {
    html: `<metro-menu-flyout trigger-label="Choose view" label="View"></metro-menu-flyout>
<output id="view">List</output>`,
    script: `const menu = document.querySelector('metro-menu-flyout');
menu.commands = [
  { id: 'list', label: 'List' },
  { id: 'grid', label: 'Grid' },
];
menu.addEventListener('metro-command', ({ detail }) => {
  const view = menu.commands.find(item => item.id === detail.id);
  document.querySelector('#view').value = view.label;
});`,
    attributes: {
      ...surfaceAttributes,
      label: ['string', 'Accessible name for the menu. Defaults to `Commands`.'],
    },
    properties: {
      commands: ['readonly MetroMenuCommand[]', 'Give each command a unique `id` and a `label`. Optional fields are `icon`, `iconName`, `checked`, and `disabled`.'],
      returnFocus,
    },
    methods: surfaceMethods,
    events: {
      ...surfaceEvents,
      'metro-command': 'Fires after a selection closes the menu. Read `detail.id`. For a toggle, apply the requested `detail.checked` to your commands.',
    },
    parts: [...surfaceParts, 'item', 'icon', 'label'],
  },

  popup: {
    html: `<metro-popup trigger-label="Map key" label="Map key">
  Solid lines show paved roads. Dotted lines show trails.
</metro-popup>`,
    attributes: popupAttributes,
    properties: { returnFocus },
    methods: {
      ...popupMethods,
      'show(anchor?)': 'Open beside the anchor or focused element. Focus stays with the caller.',
    },
    events: surfaceEvents,
    slots: surfaceSlots,
    parts: surfaceParts,
  },

  tooltip: {
    html: `<label for="alias">Display name</label>
<metro-tooltip text="Use up to 24 characters">
  <input id="alias" maxlength="24">
</metro-tooltip>`,
    attributes: {
      text: ['string', 'Description to show on hover or focus. An empty string hides the tooltip.'],
    },
    slots: { default: 'One focusable trigger. Press Escape to hide its tooltip.' },
    parts: ['surface'],
  },

  'teaching-tip': {
    html: `<metro-teaching-tip trigger-label="Search tips" heading="Find a phrase">
  Put a phrase in quotes to match the words in order.
</metro-teaching-tip>`,
    attributes: {
      ...popupAttributes,
      label: ['string', 'Accessible name. Defaults to the heading or `Help` if the heading is empty.'],
      heading: ['string', 'Title above the tip.'],
      'dismiss-label': ['string', 'Text for the dismiss button. Defaults to `Got it`.', 'dismissLabel'],
    },
    properties: { returnFocus },
    methods: {
      ...popupMethods,
      'show(anchor?)': 'Open beside the anchor or focused element and move focus to the tip.',
    },
    events: surfaceEvents,
    slots: surfaceSlots,
    parts: [...surfaceParts, 'heading', 'body', 'dismiss'],
  },

  toast: {
    html: `<button type="button" id="preview">Preview notification</button>
<metro-toast></metro-toast>`,
    script: `const toast = document.querySelector('metro-toast');
document.querySelector('#preview').addEventListener('click', event => {
  toast.show({ id: 'book', title: 'Your book is ready for pickup' }, event.currentTarget);
});`,
    attributes: {
      duration: ['number', 'Time in milliseconds before dismissal. Defaults to 5500. Use 0 to keep the toast open.'],
      label: ['string', 'Accessible name for the toast. Defaults to `Notification`.'],
      'open-label': openLabel,
      'dismiss-label': ['string', 'Accessible name for the dismiss button. Defaults to `Dismiss notification`.', 'dismissLabel'],
    },
    properties: {
      notification: ['MetroNotification | null', 'Set a record with `id` and `title`. Add `href` or `destination` for an Open action. Set to `null` to hide the toast.'],
    },
    methods: {
      'show(notification, source?)': 'Display the record and restart the timer. Focus returns to `source` if the toast has focus when it closes.',
      'dismiss()': 'Close the toast. Return `true` if a notification was present, otherwise `false`.',
    },
    events: {
      'metro-notification-activate': 'Fires on Open. Read `detail.id`, `detail.notification`, and `detail.surface` (`toast`). Cancel to prevent navigation and dismissal.',
      'metro-notification-dismiss': 'Fires on dismissal. Read `detail.id`, `detail.notification`, `detail.surface` (`toast`), and `detail.reason` (`dismiss`, `timeout`, or `activate`).',
    },
    parts: ['surface', 'icon', 'body', 'title', 'message', 'activate', 'dismiss'],
  },

  reminder: {
    html: `<metro-reminder reminder-id="break" heading="Stretch your legs"
  hide-open hide-snooze></metro-reminder>`,
    script: `const reminder = document.querySelector('metro-reminder');
reminder.addEventListener('metro-reminder-action', ({ detail }) => {
  if (detail.action === 'dismiss') {
    reminder.state = 'dismissed';
    reminder.hideDismiss = true;
  }
});`,
    attributes: {
      'reminder-id': ['string', 'Stable ID for action requests. A blank ID disables the buttons.', 'reminderId'],
      heading: ['string', 'Title when the heading slot is empty. Defaults to `Reminder`.'],
      message: ['string', 'Reminder text when the default slot is empty.'],
      'scheduled-at': ['date and time string', 'Time to display and report with actions. Your app schedules the reminder.', 'scheduledAt'],
      'time-text': ['string', 'Text to show instead of the formatted time.', 'timeText'],
      locale: ['string', 'Locale for date and time formatting. Defaults to the nearest language setting.'],
      state: ['scheduled | due | snoozed | dismissed | missed | unavailable', 'Current reminder state. Defaults to `due`.'],
      'state-label': ['string', 'Text to show instead of the standard state name.', 'stateLabel'],
      ...actionState,
      'snooze-minutes': ['number', 'Positive delay in minutes to include in a snooze request.', 'snoozeMinutes'],
      'open-label': openLabel,
      'snooze-label': ['string', 'Text for the snooze button. Defaults to `Snooze`.', 'snoozeLabel'],
      'dismiss-label': dismissLabel,
      'hide-open': ['boolean', 'When present, hides the Open button.', 'hideOpen'],
      'hide-snooze': ['boolean', 'When present, hides the Snooze button.', 'hideSnooze'],
      'hide-dismiss': ['boolean', 'When present, hides the Dismiss button.', 'hideDismiss'],
    },
    events: {
      'metro-reminder-action': 'Fires on a request to open, snooze, or dismiss. Read `detail.id`, `detail.action`, and `detail.scheduledAt`. Snooze can also include `detail.snoozeMinutes`.',
    },
    slots: {
      heading: 'Title in place of the heading attribute.',
      default: 'Content in place of the message attribute.',
    },
    parts: ['surface', 'heading', 'time', 'status', 'message', 'actions', 'open', 'snooze', 'dismiss'],
  },

  'info-badge': {
    html: `<p>Tasks <metro-info-badge value="17" max="9" label="17 open tasks"></metro-info-badge></p>`,
    attributes: {
      value: ['number', 'Nonnegative count. Omit it to show an icon or a dot.'],
      max: ['number', 'Largest count to show in full. Defaults to 99. Higher counts show the limit followed by a plus sign.'],
      label: ['string', 'Accessible name. Defaults to the full count or `New activity` when there is no count.'],
    },
    slots: { icon: 'Icon to show in place of the dot when there is no count.' },
    parts: ['badge', 'value', 'dot'],
  },

  'info-bar': {
    html: `<metro-info-bar severity="success" heading="Signed in" dismissible>
  Your profile is up to date.
</metro-info-bar>`,
    attributes: {
      open: ['boolean', 'When present, shows the bar. The bar starts open by default. Set `open` to false to hide it.'],
      dismissible: ['boolean', 'When present, shows the dismiss button.'],
      severity: ['info | success | warning | error', 'Message type. Defaults to `info`. Use `error` for an urgent alert.'],
      heading: ['string', 'Title before the message.'],
      message: ['string', 'Text before the default slot.'],
      'dismiss-label': dismissLabel,
    },
    events: {
      'metro-dismiss': 'Fires when the user presses the dismiss button. `detail.reason` is `dismiss-button`. Cancel to keep the bar open.',
    },
    slots: {
      default: 'Additional content after the message.',
      action: 'Controls for actions related to the message.',
    },
    parts: ['surface', 'icon', 'content', 'heading', 'message', 'actions', 'dismiss'],
  },

  'progress-bar': {
    html: `<metro-progress-bar label="Photos imported" value="3" max="8"
  value-text="3 of 8 photos"></metro-progress-bar>`,
    attributes: {
      value: ['number', 'Current progress. Defaults to 0. The display stays within the range.'],
      min: ['number', 'Lower bound. Defaults to 0.'],
      max: ['number', 'Upper bound. Defaults to 100. Set it above `min`.'],
      indeterminate: ['boolean', 'When present, shows dots instead of a measured amount.'],
      state: ['normal | paused | error', 'Status of the operation. Defaults to `normal`.'],
      label: ['string', 'Accessible name for the operation. Defaults to `Progress`.'],
      'value-text': ['string', 'Description for screen readers to announce instead of the numeric value.', 'valueText'],
    },
    parts: ['track', 'fill', 'indicator'],
  },

  'progress-ring': {
    html: `<metro-progress-ring active size="small" label="Finding printers"></metro-progress-ring>
Finding printers`,
    attributes: {
      active: ['boolean', 'When present, shows the ring. Otherwise, the ring stays hidden.'],
      size: ['small | large', 'Ring size. Defaults to `large`.'],
      label: ['string', 'Accessible name for the operation. Defaults to `Loading`.'],
    },
    parts: ['ring'],
  },

  'notification-center': {
    html: `<metro-notification-center heading="Updates"></metro-notification-center>`,
    script: `const center = document.querySelector('metro-notification-center');
center.notifications = [
  { id: 'map', title: 'Map available offline' },
  { id: 'route', title: 'Route saved' },
];
center.addEventListener('metro-notification-dismiss', ({ detail }) => {
  center.notifications = center.notifications.filter(item => item.id !== detail.id);
});
center.addEventListener('metro-notifications-clear', () => {
  center.notifications = [];
});`,
    attributes: {
      heading: ['string', 'Title above the list. Defaults to `Notifications`.'],
      'empty-label': ['string', 'Text for an empty list. Defaults to `No notifications`.', 'emptyLabel'],
      'open-label': openLabel,
      'clear-label': ['string', 'Text for the button that clears the list. Defaults to `Clear all`.', 'clearLabel'],
      'dismiss-label': dismissLabel,
    },
    properties: {
      notifications: ['readonly MetroNotification[]', 'Set a new array to update the list. Each record needs a unique `id` and a `title`. Add `href` or `destination` for an Open action.'],
    },
    events: {
      'metro-notification-activate': 'Fires on Open. Read `detail.id`, `detail.notification`, and `detail.surface` (`center`). Cancel to prevent link navigation.',
      'metro-notification-dismiss': 'Requests removal of one record. Read `detail.id`, `detail.notification`, `detail.surface` (`center`), and `detail.reason` (`dismiss`).',
      'metro-notifications-clear': 'Requests removal of all listed records. `detail.ids` contains their IDs.',
    },
    slots: { empty: 'Content in place of the empty list text.' },
    parts: ['surface', 'header', 'heading', 'clear', 'list', 'item', 'icon', 'body', 'title', 'message', 'activate', 'dismiss', 'empty'],
  },

  'transfer-control': {
    html: `<metro-transfer-control transfer-id="album" label="Photo album"
  phase="waiting" waiting-reason="Connect to Wi-Fi"
  transferred="6" total="10" hide-cancel></metro-transfer-control>`,
    attributes: {
      'transfer-id': ['string', 'Stable ID for action requests. A blank ID disables the buttons.', 'transferId'],
      label: ['string', 'Transfer name when the default slot is empty. Defaults to `Transfer`.'],
      phase: ['queued | waiting | transferring | complete | error | cancelled', 'Current phase. Defaults to `queued`. Only `waiting` and `transferring` show progress.'],
      'phase-label': ['string', 'Text in place of the standard phase name.', 'phaseLabel'],
      'waiting-reason': ['string', 'Explanation to show during the `waiting` phase.', 'waitingReason'],
      transferred: ['number', 'Amount transferred in the same units as `total`. Defaults to 0.'],
      total: ['number', 'Positive total amount. Omit it for indeterminate progress.'],
      ...actionState,
      'hide-cancel': ['boolean', 'When present, hides Cancel during `queued`, `waiting`, and `transferring`.', 'hideCancel'],
      'hide-retry': ['boolean', 'When present, hides Retry after an error or cancellation.', 'hideRetry'],
      'progress-label': ['string', 'Accessible name for the bar. Defaults to `Transfer progress`.', 'progressLabel'],
      'cancel-label': ['string', 'Text for the cancel button. Defaults to `Cancel`.', 'cancelLabel'],
      'retry-label': ['string', 'Text for the retry button. Defaults to `Retry`.', 'retryLabel'],
    },
    events: {
      'metro-transfer-action': 'Fires on Cancel or Retry. Read `detail.id`, `detail.action` (`cancel` or `retry`), and `detail.phase`. Your app handles the request.',
    },
    slots: { default: 'Transfer name in place of the label attribute.' },
    parts: ['surface', 'label', 'status', 'reason', 'progress', 'track', 'fill', 'indicator', 'cancel', 'retry'],
  },

  'status-bar': {
    html: `<metro-status-bar time="14:30" datetime="14:30" battery="62" charging>
  <span slot="start">Offline</span>
</metro-status-bar>`,
    attributes: {
      label: ['string', 'Accessible name for the group. Defaults to `Status bar`.'],
      time: ['string', 'Clock text. Omit it to hide the clock.'],
      datetime: ['string', 'Machine-readable time for the displayed clock.', 'dateTime'],
      signal: ['number', 'Signal strength from 0 to 4. Omit it to hide the indicator.'],
      'network-label': ['string', 'Accessible label before the signal level. Defaults to `Signal`.', 'networkLabel'],
      battery: ['number', 'Charge percentage from 0 to 100. Omit it to hide the battery.'],
      'battery-label': ['string', 'Accessible label before the charge level. Defaults to `Battery`.', 'batteryLabel'],
      charging: ['boolean', 'When present, shows a plus sign on the battery.'],
      'charging-label': ['string', 'Accessible charging status. Defaults to `Charging`.', 'chargingLabel'],
      progress: ['number', 'Background progress from 0 to 100. A number takes priority over `busy`.'],
      busy: ['boolean', 'When present without a progress value, shows indeterminate progress.'],
      'progress-label': ['string', 'Accessible name for the progress bar. Defaults to `Background activity`.', 'progressLabel'],
    },
    slots: {
      start: 'Content before the signal and battery indicators.',
      end: 'Content after the indicators and before the clock.',
    },
    parts: ['status', 'signal', 'battery', 'time', 'progress'],
  },

  'title-bar': {
    html: `<metro-title-bar>Trip planner</metro-title-bar>`,
    attributes: {
      heading: ['string', 'Fallback title. Text in the default slot, including whitespace, replaces it.'],
      label: ['string', 'Accessible name for the controls. Defaults to `Window actions`.'],
      maximized: ['boolean', 'When present, selects Restore instead of Maximize. Keep this in sync with the window.'],
      overlay: ['boolean', 'When present, uses Window Controls Overlay geometry if available.'],
    },
    properties: {
      windowAdapter: ['MetroWindowAdapter | null', 'Supply callbacks for supported actions (`minimize`, `maximize`, `restore`, `close`). Only supported actions have buttons.'],
      actionLabels: ['Partial<Record<MetroWindowAction, string>>', 'Set accessible button names by action.'],
      overlayVisible: ['boolean', 'True when the overlay is enabled and visible. Read only.'],
    },
    methods: {
      'invoke(action)': 'Call the host action. The promise resolves to `true` on success or `false` if unavailable, pending, canceled, or failed.',
    },
    events: {
      'metro-window-action': 'Fires before the host action. Read `detail.action`. Cancel to stop the request.',
      'metro-window-action-error': 'Fires if the host action throws or rejects. Read `detail.action` and `detail.error`.',
    },
    slots: {
      start: 'Content before the title.',
      default: 'Window title in place of the heading attribute.',
      actions: 'Custom controls before the host action buttons.',
    },
    parts: ['bar', 'title', 'controls', 'action'],
  },
} as const;
