const label = ['string', 'Visible label when the `label` slot is empty.'] as const;
const labelSlot = { label: 'Content to show in place of the `label` attribute.' } as const;
const description = ['string', 'Help text below the field when the `description` slot is empty.'] as const;
const fieldSlots = {
  ...labelSlot,
  description: 'Help content to show in place of the `description` attribute.',
} as const;
const readOnly = ['boolean', 'When present, prevents edits but still allows form submission.', 'readOnly'] as const;
const field = {
  name: ['string', 'Key for this field in the submitted form data.'],
  form: ['form ID', 'Associate the control with a form by its `id`.', null],
  required: ['boolean', 'When present, requires a value before submission.'],
  disabled: ['boolean', 'When present, blocks interaction and excludes the field from submission.'],
} as const;
const formProperties = {
  form: ['HTMLFormElement | null', 'The associated form, if any. Read only.'],
  labels: ['NodeList', 'The label elements associated with the control. Read only.'],
  validity: ['ValidityState', 'Current validation flags. Read only.'],
  validationMessage: ['string', 'Current error message, or an empty string if valid. Read only.'],
  willValidate: ['boolean', 'True if the browser checks this field during form validation. Read only.'],
} as const;
const formMethods = {
  'focus(options?)': 'Move focus to the inner control.',
  'checkValidity()': 'Return `true` if the field is valid or exempt from validation.',
  'reportValidity()': 'Show any validation error. Return `false` if validation fails.',
  'setCustomValidity(message)': 'Set a validation error. Pass an empty string to clear it.',
} as const;
const defaultValue = ['string', 'Read or set the value to restore on form reset.'] as const;
const selectionEvents = {
  input: 'Fires when the user confirms a new selection. Read the current `value`.',
  change: 'Follows `input` for a changed selection. Read the confirmed `value`.',
} as const;

const textAttributes = {
  label,
  description,
  placeholder: ['string', 'Hint inside the empty field.'],
  readonly: readOnly,
  minlength: ['number', 'Minimum length of a nonempty entry in UTF-16 code units.', 'minLength'],
  maxlength: ['number', 'Maximum input length in UTF-16 code units.', 'maxLength'],
  pattern: ['string', 'Regular expression for the entire nonempty entry. Omit the slashes.'],
  inputmode: ['string', 'Hint for the on-screen keyboard, such as `numeric`.', 'inputMode'],
  enterkeyhint: ['string', 'Suggested Enter key label, such as `next` or `send`.', 'enterKeyHint'],
  ...field,
} as const;
const textProperties = {
  defaultValue,
  selectionStart: ['number | null', 'Start of the selection or caret position. Read only.'],
  selectionEnd: ['number | null', 'Position just after the selection or at the caret. Read only.'],
  selectionDirection: ['forward | backward | none | null', 'Direction of the selection. Read only.'],
  ...formProperties,
} as const;
const editorMethods = {
  ...formMethods,
  'blur()': 'Remove focus from the editor.',
} as const;
const textMethods = {
  ...editorMethods,
  'select()': 'Select all text in the field.',
  'setSelectionRange(start, end, direction?)': 'Select text from `start` up to but excluding `end`. Set the direction to `forward`, `backward` or `none`.',
} as const;
const textEvents = {
  beforeinput: 'Fires before an edit. Read `inputType` on the event to identify the edit.',
  input: 'Fires as the user edits the text. Read the current `value`.',
  change: 'Fires when the user commits an edit. Read the final `value`.',
} as const;
const textParts = ['label', 'control', 'input', 'description'] as const;

const pickerActions = {
  'apply-label': ['string', 'Button text to confirm the draft. Defaults to `Apply`.', 'applyLabel'],
  'cancel-label': ['string', 'Button text to discard the draft. Defaults to `Cancel`.', 'cancelLabel'],
} as const;
const clearLabel = ['string', 'Button text to remove an optional value. Defaults to `Clear`.', 'clearLabel'] as const;
const pickerProperties = {
  defaultValue,
  open: ['boolean', 'True while the picker is open. Read only.'],
  ...formProperties,
} as const;
const pickerMethods = {
  ...formMethods,
  'blur()': 'Remove focus from the picker button.',
  'showPicker()': 'Open the picker with the current selection.',
  'close()': 'Close the picker and discard the draft.',
} as const;
const dialogParts = ['label', 'trigger', 'value', 'dialog', 'dialog-heading', 'actions', 'apply', 'cancel'] as const;
const choiceAttributes = {
  ...pickerActions,
  'empty-label': ['string', 'Text when no choice is available. Defaults to `No options available`.', 'emptyLabel'],
  'unavailable-label': ['string', 'Message when a draft choice becomes unavailable.', 'unavailableLabel'],
  ...field,
} as const;
const choiceParts = [...dialogParts, 'list', 'option', 'mark', 'status'] as const;

const dateLimits = {
  min: ['YYYY-MM-DD', 'Earliest date the user can choose.'],
  max: ['YYYY-MM-DD', 'Latest date the user can choose.'],
} as const;
const timeFormat = 'HH:mm | HH:mm:ss | HH:mm:ss.SSS';
const dateValue = ['YYYY-MM-DD', 'Initial date. Read or set `value` for the current date. An empty string clears it.'] as const;
const weekAttributes = {
  locale: ['string', 'Locale for date labels and week order, such as `en-GB`.'],
  lang: ['string', 'Language to use when `locale` is absent.'],
  'first-day-of-week': ['0–6', 'First day to display, from Sunday (0) to Saturday (6). Defaults to the locale setting.', 'firstDayOfWeek'],
} as const;
const calendarAttributes = {
  ...dateLimits,
  ...weekAttributes,
  'previous-label': ['string', 'Accessible name for the previous month button. Defaults to `Previous month`.', 'previousLabel'],
  'next-label': ['string', 'Accessible name for the next month button. Defaults to `Next month`.', 'nextLabel'],
} as const;
const disabledDates = ['readonly string[]', 'Set unavailable dates as `YYYY-MM-DD` strings. Defaults to an empty list.'] as const;

const dateTimeAttributes = {
  label,
  description,
  presentation: ['native | phone', 'Use the browser picker (default) or a separate phone page with scrollable columns. Browser Back cancels the draft without changing the URL.'],
  locale: ['string', 'Locale for the phone display and column order, such as `en-GB`.'],
  lang: ['string', 'Language of the native field and fallback locale for the phone picker.'],
  'dialog-label': ['string', 'Picker page title. Defaults to the field label or placeholder.', 'dialogLabel'],
  'apply-label': ['string', 'Button text to confirm the phone selection. Defaults to `Done`.', 'applyLabel'],
  'cancel-label': pickerActions['cancel-label'],
  autocomplete: ['string', 'Autofill hint for the native field.'],
  readonly: readOnly,
  ...field,
} as const;
const dateTimeProperties = {
  defaultValue,
  pickerOpen: ['boolean', 'True while the picker page is open. Read only.'],
  ...formProperties,
} as const;
const dateTime = {
  methods: {
    ...formMethods,
    'blur()': 'Remove focus from the native field or phone picker button.',
    'showPicker()': 'Open the phone page or request the native picker from a user action.',
    'closePicker()': 'Discard the draft and return to the field. Return `true` if the picker page was open.',
  },
  events: {
    input: 'Fires on native input or when the user applies a changed phone value. Read `value`.',
    change: 'Fires when the user commits a change. Read the confirmed `value`.',
  },
  slots: fieldSlots,
  parts: [
    'control', 'label', 'input', 'description', 'trigger', 'display-value', 'picker-surface',
    'picker-heading', 'wheels', 'column', 'column-label', 'wheel', 'cell', 'selected-cell',
    'picker-status', 'picker-actions', 'apply', 'cancel',
  ],
} as const;

export default {
  'radio-group': {
    html: `<metro-radio-group name="delivery" label="Delivery method" value="pickup">
  <metro-radio value="pickup">Store pickup</metro-radio>
  <metro-radio value="post">Postal delivery</metro-radio>
</metro-radio-group>`,
    attributes: {
      label,
      value: ['string', 'Initial key of a direct `metro-radio` child. Read `value` for the selected key or an empty string.'],
      ...field,
    },
    properties: { defaultValue, ...formProperties },
    methods: {
      ...formMethods,
      'focus(options?)': 'Focus the selected radio or the first enabled radio.',
    },
    events: selectionEvents,
    slots: labelSlot,
    parts: ['group', 'legend', 'option', 'input', 'indicator', 'dot', 'label'],
  },

  'auto-suggest-box': {
    html: `<metro-auto-suggest-box id="fruit" label="Find a fruit"></metro-auto-suggest-box>`,
    script: `const search = document.querySelector('#fruit');
const fruits = ['Apple', 'Apricot', 'Pear'];
search.addEventListener('metro-query', ({ detail: { query, queryId } }) => {
  const matches = fruits.filter(fruit =>
    fruit.toLowerCase().startsWith(query.toLowerCase())
  );
  search.setSuggestions(queryId, matches.map(label => ({ id: label, label })));
});`,
    attributes: {
      label,
      value: ['string', 'Query text. After setting `value` in code, call `requestSuggestions()` to refresh results.'],
      placeholder: ['string', 'Hint inside the empty search field.'],
      disabled: ['boolean', 'When present, blocks edits and closes the suggestion list.'],
      'clear-label': ['string', 'Accessible name of the clear button. Defaults to `Clear search`.', 'clearLabel'],
      'suggestions-label': ['string', 'Accessible name of the list. Defaults to `Suggestions`.', 'suggestionsLabel'],
      'loading-label': ['string', 'Message while waiting for results. Defaults to `Searching…`.', 'loadingLabel'],
      'empty-label': ['string', 'Message for an empty result. Defaults to `No suggestions found`.', 'emptyLabel'],
      'error-label': ['string', 'Message if the query fails. Defaults to `Suggestions are unavailable`.', 'errorLabel'],
    },
    properties: {
      open: ['boolean', 'True while the focused field shows the suggestion popup. Read only.'],
    },
    methods: {
      'focus(options?)': 'Focus the search field.',
      'blur()': 'Remove focus from the search field.',
      'close()': 'Hide the list and clear the highlight. Keep the query text.',
      'requestSuggestions()': 'Request results for `value` and return the numeric query ID. When disabled or composing text, return the last ID.',
      'setSuggestions(queryId, items, options?)': 'Pass `{ id, label, value?, disabled? }` items. Options accept `status` (ready, loading or error) and `message`. Return `false` for a stale, empty or disabled query.',
    },
    events: {
      input: 'Fires when the user edits or clears the field, or a suggestion changes the text. Read `value`.',
      'metro-query': 'Fires on a query request. Use `detail.query` to find items and `detail.queryId` to return them.',
      'metro-submit': 'Fires on Enter or a suggestion choice. Read `detail.query` and, for a choice, `detail.item`.',
    },
    slots: labelSlot,
    parts: ['label', 'control', 'input', 'clear', 'popup', 'list', 'option', 'status'],
  },

  'number-box': {
    html: `<metro-number-box label="Parcel weight (kg)" name="weight"
  min="0.5" step="0.5" value="1.5" spin-buttons></metro-number-box>`,
    attributes: {
      label,
      value: ['number', 'Initial number. The current `value` is a number or `null` for an empty field.'],
      min: ['number', 'Lowest valid number. Defaults to no lower limit.'],
      max: ['number', 'Highest valid number. Defaults to no upper limit.'],
      step: ['positive number | any', 'Increment from `min` or zero. Defaults to 1. Use `any` to allow any decimal.'],
      placeholder: ['string', 'Hint inside the empty field.'],
      'spin-buttons': ['boolean', 'When present, shows buttons to adjust the number by one step.', 'spinButtons'],
      'increment-label': ['string', 'Accessible name of the plus button. Defaults to `Increase`.', 'incrementLabel'],
      'decrement-label': ['string', 'Accessible name of the minus button. Defaults to `Decrease`.', 'decrementLabel'],
      readonly: readOnly,
      ...field,
    },
    properties: {
      draft: ['string', 'Text in the editor before validation and commit. Read only.'],
      defaultValue: ['number | null', 'Number to restore on form reset, or `null` to clear the field.'],
      ...formProperties,
    },
    methods: {
      ...formMethods,
      'stepUp(amount?)': 'Increase the current number by the specified steps within the limits. Defaults to one step.',
      'stepDown(amount?)': 'Decrease the current number by the specified steps within the limits. Defaults to one step.',
    },
    events: {
      input: 'Fires when a step or valid edit changes the committed number. Read `value`.',
      change: 'Follows `input` on a step or a changed edit confirmed with Enter or loss of focus.',
    },
    slots: labelSlot,
    parts: ['label', 'control', 'input', 'increment', 'decrement', 'error'],
  },

  'password-box': {
    html: `<metro-password-box label="Create a password" name="password"
  autocomplete="new-password" minlength="12"
  description="Use at least 12 characters."></metro-password-box>`,
    attributes: {
      value: ['string', 'Initial text. Read the current password from `value`. Keep secrets out of HTML.'],
      autocomplete: ['string', 'Defaults to `current-password`. Use `new-password` to create a password.'],
      reveal: ['boolean', 'When present, lets the user hold a button to show the password.'],
      'reveal-label': ['string', 'Accessible button name. Defaults to `Show password while held`.', 'revealLabel'],
      autocapitalize: ['string', 'The password field always turns off automatic capitalization.'],
      spellcheck: ['true | false', 'The password field always turns off spell checking.'],
      ...textAttributes,
    },
    properties: textProperties,
    methods: textMethods,
    events: textEvents,
    slots: fieldSlots,
    parts: [...textParts, 'reveal'],
  },

  'rich-edit-box': {
    html: `<metro-rich-edit-box id="notice" name="notice" label="Notice"></metro-rich-edit-box>`,
    script: `document.querySelector('#notice').runs = [
  { text: 'Bring your ' },
  { text: 'library card', bold: true },
  { text: ' to borrow books.' }
];`,
    attributes: {
      label,
      value: ['string', 'Initial plain text. The current `value` includes line breaks. Setting it removes formatting.'],
      'document-key': ['string', 'Record ID. Change it to cancel pending clipboard work and start a new undo history.', 'documentKey'],
      'toolbar-label': ['string', 'Accessible name of the toolbar. Defaults to `Text formatting`.', 'toolbarLabel'],
      'bold-label': ['string', 'Bold button name. Defaults to `Bold`.', 'boldLabel'],
      'italic-label': ['string', 'Italic button name. Defaults to `Italic`.', 'italicLabel'],
      'underline-label': ['string', 'Underline button name. Defaults to `Underline`.', 'underlineLabel'],
      'clipboard-label': ['string', 'Name for the clipboard menu. Defaults to `Text actions`.', 'clipboardLabel'],
      'copy-label': ['string', 'Copy command label. Defaults to `Copy`.', 'copyLabel'],
      'cut-label': ['string', 'Cut command label. Defaults to `Cut`.', 'cutLabel'],
      'paste-label': ['string', 'Paste command label. Defaults to `Paste`.', 'pasteLabel'],
      readonly: readOnly,
      ...field,
    },
    properties: {
      runs: ['readonly MetroRichTextRun[]', 'Read or set formatted text as `{ text, bold?, italic?, underline? }` records. The form submits plain text.'],
      clipboard: ['MetroRichClipboardAdapter | null | undefined', 'Provide `readText(signal)` or `writeText(text, signal)`. Use `undefined` for browser access or `null` to disable asynchronous access.'],
      defaultValue,
      ...formProperties,
    },
    methods: {
      ...editorMethods,
      'format(command)': 'Toggle `bold`, `italic` or `underline` at the selection. Return `true` on success.',
      'insertText(text)': 'Insert plain text at the caret or replace the selection. Return `true` on success.',
      'clipboardAction(action)': 'Run `copy`, `cut` or `paste`. Return a promise that resolves to `true` on success.',
    },
    events: {
      input: 'Fires when an edit changes the document. Read `value` for text or `runs` for formatting.',
      'metro-clipboard-result': 'Fires after a clipboard action. Read `detail.action` and `detail.status` (complete, unavailable, empty, stale or error).',
    },
    slots: labelSlot,
    parts: [
      'control', 'label', 'toolbar', 'format', 'editor', 'clipboard-trigger', 'clipboard-menu', 'clipboard-command',
    ],
  },

  'speech-text-box': {
    html: `<metro-speech-text-box label="Shopping list item" name="item"
  language="en-US" start-label="Dictate"
  placeholder="Type or dictate an item"></metro-speech-text-box>`,
    attributes: {
      value: ['string', 'Initial text. Read or set `value` for the current text.'],
      language: ['string', 'Recognition language. Defaults to the element, document or browser language, in that order.'],
      'start-label': ['string', 'Button text to start recognition. Defaults to `Speak`.', 'startLabel'],
      'cancel-label': ['string', 'Button text to stop recognition or discard results. Defaults to `Cancel`.', 'cancelLabel'],
      'use-label': ['string', 'Button text to insert a result. Defaults to `Use text`.', 'useLabel'],
      'results-label': ['string', 'Heading for the alternatives. Defaults to `Speech results`.', 'resultsLabel'],
      autocomplete: ['string', 'Browser autofill hint for typed text.'],
      autocapitalize: ['string', 'Automatic capitalization mode, such as `sentences` or `none`.'],
      spellcheck: ['true | false', 'Tell the browser whether to check spelling.'],
      ...textAttributes,
    },
    properties: {
      speechAdapter: ['MetroSpeechAdapter | null | undefined', 'Supply an async function that takes `{ language, signal, onProcessing }` and returns `{ text, confidence? }` items. Use `null` to disable speech. The default uses Web Speech when available.'],
      speechAvailable: ['boolean', 'True if an adapter is set or the browser supports recognition in this secure context. Read only.'],
      speechStatus: ['MetroSpeechStatus', 'Current state (idle, listening, processing, results, error, cancelled, inserted or unavailable). Read only.'],
      speechMessages: ['Partial<Record<MetroSpeechStatus, string>>', 'Set status text by state, such as `{ listening: "Speak now" }`.'],
      ...textProperties,
    },
    methods: {
      ...textMethods,
      'startRecognition()': 'Start recognition from a user action. Return `false` if the field is busy, unavailable or cannot accept edits.',
      'cancelRecognition()': 'Cancel the current request and discard its results. Keep the text.',
    },
    events: {
      ...textEvents,
      'metro-speech-recognized': 'Fires before insertion of a confirmed result. Read `detail.text`, `detail.requestId` and optional `detail.confidence`. Call `preventDefault()` to block insertion.',
    },
    slots: fieldSlots,
    parts: [...textParts, 'start', 'status', 'results', 'result', 'actions', 'cancel', 'use'],
  },

  'list-picker': {
    html: `<metro-list-picker label="Report sections" name="sections" multiple>
  <metro-option value="sales" selected>Sales</metro-option>
  <metro-option value="costs">Costs</metro-option>
  <metro-option value="tax">Tax</metro-option>
</metro-list-picker>`,
    attributes: {
      label,
      value: ['string', 'Initial key of a direct `metro-option` child. With `multiple`, options marked `selected` take priority. Read `value` for the first selected key or an empty string.'],
      multiple: ['boolean', 'When present, lets the user confirm several choices. The form sends one entry per key.'],
      'full-screen': ['boolean', 'Open a separate page even for a short list. By default, only single-selection lists with up to five options expand inline.', 'fullScreen'],
      placeholder: ['string', 'Prompt before selection. Defaults to `Choose an option`.'],
      'dialog-label': ['string', 'Picker page heading. Defaults to the field label or `Choose an option`.', 'dialogLabel'],
      lang: ['string', 'Language of the picker text. Supply translated labels separately.'],
      ...choiceAttributes,
      'apply-label': ['string', 'Button text to confirm multiple selections. Defaults to `Done`.', 'applyLabel'],
      'back-label': ['string', 'Button text to leave the picker page without applying changes. Defaults to `Back`.', 'backLabel'],
    },
    properties: {
      selectedValues: ['readonly string[]', 'Read all confirmed keys in option order. Set the keys to replace both the selection and any open draft.'],
      ...pickerProperties,
      defaultValue: ['string', 'Read or set the `value` attribute. On form reset, a `multiple` picker uses options marked `selected` first. Otherwise, a nonempty `defaultValue` takes priority.'],
    },
    methods: pickerMethods,
    events: {
      input: 'Fires when the user chooses a new option or applies a changed list. Read `selectedValues`.',
      change: 'Follows `input`. Read `value` for one key or `selectedValues` for all keys.',
    },
    slots: labelSlot,
    parts: ['label', 'trigger', 'value', 'inline', 'page', 'page-heading', 'back', 'list', 'option', 'mark', 'status', 'actions', 'apply', 'cancel'],
  },

  option: {
    html: `<metro-combo-box label="Export format" name="format" value="pdf">
  <metro-option value="pdf">PDF document</metro-option>
  <metro-option value="csv">CSV spreadsheet</metro-option>
</metro-combo-box>`,
    attributes: {
      value: ['string', 'Unique, nonempty key. Put the option directly inside a `metro-combo-box` or `metro-list-picker`.'],
      label: ['string', 'Choice label. If omitted, the parent uses the text content, then `value`.'],
      disabled: ['boolean', 'When present, prevents selection of this choice.'],
      selected: ['boolean', 'When present, sets an initial choice for `metro-list-picker`. In multiple mode, selected options take priority over the parent value.', null],
    },
  },

  'date-picker': {
    html: `<metro-date-picker name="birthday" label="Date of birth"
  autocomplete="bday"></metro-date-picker>`,
    attributes: {
      value: dateValue,
      ...dateLimits,
      step: ['positive number | any', 'Interval in days. Defaults to 1. Use `any` to skip step validation.'],
      placeholder: ['string', 'Prompt in an empty phone field. Defaults to `Choose a date`.'],
      ...dateTimeAttributes,
    },
    properties: {
      pickerLabels: ['MetroDateTimePickerLabels', 'Set phone column names with the keys `day`, `month` and `year`.'],
      ...dateTimeProperties,
    },
    ...dateTime,
  },

  'time-picker': {
    html: `<metro-time-picker name="pickup" label="Pickup time"
  min="10:00" max="17:00" step="1800" value="12:30"></metro-time-picker>`,
    attributes: {
      value: [timeFormat, 'Initial time. Fractional seconds accept one to three digits. Read or set `value` for the current time. An empty string clears it.'],
      min: [timeFormat, 'Start of the allowed time range.'],
      max: [timeFormat, 'End of the allowed time range.'],
      step: ['positive number | any', 'Interval in seconds. Defaults to 60. Use `0.001` for milliseconds or `any` to skip step validation.'],
      placeholder: ['string', 'Prompt in an empty phone field. Defaults to `Choose a time`.'],
      ...dateTimeAttributes,
    },
    properties: {
      pickerLabels: ['MetroDateTimePickerLabels', 'Set phone column names with the keys `hour`, `minute`, `second`, `fraction` and `period`.'],
      ...dateTimeProperties,
    },
    ...dateTime,
  },

  'calendar-date-picker': {
    html: `<metro-calendar-date-picker id="tour" name="tour" label="Tour date"
  value="2027-05-10"></metro-calendar-date-picker>`,
    script: `document.querySelector('#tour').disabledDates = ['2027-05-11', '2027-05-12'];`,
    attributes: {
      label,
      value: dateValue,
      ...calendarAttributes,
      placeholder: ['string', 'Prompt before selection. Defaults to `Choose a date`.'],
      'dialog-label': ['string', 'Dialog heading. Defaults to `Choose a date`.', 'dialogLabel'],
      'clear-label': clearLabel,
      ...pickerActions,
      ...field,
    },
    properties: { disabledDates, ...pickerProperties },
    methods: pickerMethods,
    events: selectionEvents,
    slots: labelSlot,
    parts: [...dialogParts, 'clear', 'calendar-month', 'calendar-grid', 'calendar-day', 'calendar-selected'],
  },

  'calendar-view': {
    html: `<metro-calendar-view id="schedule" value="2027-03-15"
  first-day-of-week="1"></metro-calendar-view>
<output id="day" aria-live="polite">2027-03-15</output>`,
    script: `const schedule = document.querySelector('#schedule');
schedule.addEventListener('change', () => {
  document.querySelector('#day').value = schedule.value;
});`,
    attributes: {
      value: ['YYYY-MM-DD', 'Selected date. Set `value` to an empty string to clear the selection.'],
      ...calendarAttributes,
      disabled: ['boolean', 'When present, blocks date selection and month navigation.'],
    },
    properties: { disabledDates },
    methods: {
      'showDate(date)': 'Show the month of a `YYYY-MM-DD` date without changing the selection. Focus follows if it was on a day.',
      'focus(options?)': 'Move focus to the active day in the grid.',
    },
    events: selectionEvents,
    parts: ['header', 'previous', 'month', 'next', 'grid', 'weekday', 'day', 'selected'],
  },

  'recurring-days-picker': {
    html: `<metro-recurring-days-picker label="Training days" name="training"
  value="tue thu" apply-label="Save days"></metro-recurring-days-picker>`,
    attributes: {
      label,
      value: ['string', 'Initial weekday keys separated by spaces. Use `mon tue wed thu fri sat sun`. Read `value` for the confirmed keys.'],
      ...weekAttributes,
      placeholder: ['string', 'Text when no day is selected. Defaults to `Does not repeat`.'],
      'dialog-label': ['string', 'Dialog heading. Defaults to `Repeat on`.', 'dialogLabel'],
      'every-day-label': ['string', 'Summary for all seven days. Defaults to `Every day`.', 'everyDayLabel'],
      ...choiceAttributes,
    },
    properties: {
      selectedDays: ['readonly MetroWeekday[]', 'Set the weekday keys in any order. Read them in Monday-to-Sunday order. The form sends one entry per day.'],
      ...pickerProperties,
    },
    methods: pickerMethods,
    events: selectionEvents,
    slots: labelSlot,
    parts: choiceParts,
  },

  'color-picker': {
    html: `<metro-color-picker id="ink" name="ink" label="Ink color"
  value="#243b75"></metro-color-picker>`,
    script: `document.querySelector('#ink').palette = [
  { value: '#243b75', label: 'Navy' },
  { value: '#83304b', label: 'Burgundy' }
];`,
    attributes: {
      label,
      value: ['#rgb | #rrggbb', 'Initial hex color. Read `value` for the confirmed lowercase `#rrggbb` color or an empty string.'],
      placeholder: ['string', 'Prompt before selection. Defaults to `Choose a color`.'],
      'dialog-label': ['string', 'Dialog heading. Defaults to `Choose a color`.', 'dialogLabel'],
      'palette-label': ['string', 'Accessible name for the swatches. Defaults to `Accent colors`.', 'paletteLabel'],
      'preview-label': ['string', 'Accessible name for the draft color. Defaults to `Color preview`.', 'previewLabel'],
      'hex-label': ['string', 'Label for the hexadecimal field. Defaults to `HEX`.', 'hexLabel'],
      'red-label': ['string', 'Red channel label. Defaults to `Red`.', 'redLabel'],
      'green-label': ['string', 'Green channel label. Defaults to `Green`.', 'greenLabel'],
      'blue-label': ['string', 'Blue channel label. Defaults to `Blue`.', 'blueLabel'],
      'invalid-label': ['string', 'Error text for an invalid hex color or a channel outside 0–255.', 'invalidLabel'],
      'clear-label': clearLabel,
      ...pickerActions,
      ...field,
    },
    properties: {
      palette: ['readonly MetroColorSwatch[]', 'Replace the default colors with `{ value, label }` records. Use a hex color for each value.'],
      ...pickerProperties,
    },
    methods: pickerMethods,
    events: selectionEvents,
    slots: labelSlot,
    parts: [...dialogParts, 'sample', 'preview', 'palette', 'swatch', 'hex', 'channel', 'status', 'clear'],
  },

  'file-picker': {
    html: `<metro-file-picker name="receipts" label="Receipt files" accept=".pdf"
  choose-label="Add PDFs" multiple></metro-file-picker>`,
    attributes: {
      label,
      accept: ['string', 'Comma-separated extensions or MIME types to suggest in the system picker.'],
      multiple: ['boolean', 'When present, allows several files. The form sends one entry per file.'],
      capture: ['user | environment', 'Request the front or rear capture device for a supported media type.'],
      'context-key': ['string', 'Record ID. Change it to ignore pending results and cancellations from the previous record.', 'contextKey'],
      'choose-label': ['string', 'Button text. Defaults to `Choose files`.', 'chooseLabel'],
      'empty-label': ['string', 'Text before selection. Defaults to `No files selected`.', 'emptyLabel'],
      ...field,
    },
    properties: {
      files: ['readonly File[]', 'Snapshot of the selected files. Empty before selection. Read only.'],
      pickerAvailable: ['boolean', 'True when the browser supports the native file input. Read only.'],
      ...formProperties,
    },
    methods: {
      ...formMethods,
      'blur()': 'Remove focus from the file input.',
      'showPicker()': 'Request the system picker from a user action. Return `true` if the request starts.',
      'clear()': 'Remove selected files and ignore pending results.',
    },
    events: {
      input: 'Fires when the file selection changes. Read `files` on the picker.',
      change: 'Follows `input` when the user confirms files. Read `files` on the picker.',
      'metro-file-select': 'Fires after `change`. Read `detail.files`, `detail.requestId` and `detail.contextKey`.',
      'metro-file-cancel': 'Fires when the user cancels the current request. Read `detail.requestId` and `detail.contextKey`.',
    },
    slots: labelSlot,
    parts: ['control', 'label', 'pick', 'input', 'button', 'summary'],
  },
} as const;
