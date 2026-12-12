const form = ['form ID', 'Associate the control with a form by its `id`.', null] as const;
const formOwner = ['HTMLFormElement | null', 'The associated form, if any. Read only.'] as const;
const field = {
  name: ['string', 'Key for this field in the submitted form data.'],
  form,
  disabled: ['boolean', 'When present, blocks interaction and excludes the field from submission.'],
} as const;
const formProperties = {
  form: formOwner,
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

const choice = {
  attributes: {
    label: ['string', 'Label to use when the default slot is empty.'],
    checked: ['boolean', 'When present, starts checked. Read or set `checked` for the current state.'],
    value: ['string', 'Value to submit when checked. Defaults to `on`.'],
    required: ['boolean', 'When present, the user must check this control to submit the form.'],
    ...field,
  },
  properties: {
    defaultChecked: ['boolean', 'Read or set the checked state to restore on form reset.'],
    ...formProperties,
  },
  methods: formMethods,
  events: {
    input: 'Fires when the user toggles the control. Read `checked` on the control.',
    change: 'Follows `input` when the user commits the new state. Read `checked`.',
  },
  slots: { default: 'Visible label for the control.' },
} as const;

const label = ['string', 'Visible label when the `label` slot is empty.'] as const;
const labelSlot = { label: 'Content to show in place of the `label` attribute.' } as const;
const readOnly = ['boolean', 'When present, prevents edits but still allows form submission.', 'readOnly'] as const;
const range = {
  properties: {
    defaultValue: ['number', 'Read or set the value to restore on form reset.'],
    ...formProperties,
  },
  methods: formMethods,
  events: {
    input: 'Fires as the user adjusts the control. Read the current `value`.',
    change: 'Fires when the user commits a change. Read the final `value`.',
  },
  slots: labelSlot,
} as const;
const valueText = ['string', 'Text for screen readers to announce instead of the current number.', 'valueText'] as const;

export default {
  button: {
    html: `<metro-button id="add-guest">Add guest</metro-button>
<output id="guests" aria-label="Guest count">0</output>`,
    script: `const guests = document.querySelector('#guests');
document.querySelector('#add-guest').addEventListener('click', () => {
  guests.value = Number(guests.value) + 1;
});`,
    attributes: {
      type: ['button | submit | reset', 'Choose the form action. Defaults to `button` for a custom action.'],
      label: ['string', 'Accessible name for the button. Use this for an icon without text.'],
      disabled: ['boolean', 'When present, prevents activation.'],
      name: ['string', 'Form data key for this submit button.'],
      value: ['string', 'Value to send with `name` when this button submits the form.'],
      form,
      formnovalidate: ['boolean', 'When present, skips validation when this button submits the form.', 'formNoValidate'],
    },
    properties: { form: formOwner },
    methods: { 'click()': 'Activate the inner button if enabled.' },
    events: {
      click: 'Fires on activation. `detail` gives the click count. Call `preventDefault()` to cancel the form action.',
    },
    slots: { default: 'Visible button text or icon.' },
    parts: ['button'],
  },

  'toggle-switch': {
    html: `<metro-toggle-switch checked>Auto-save</metro-toggle-switch>`,
    ...choice,
    attributes: {
      ...choice.attributes,
      'on-label': ['string', 'State text when checked. Defaults to `On`.', 'onLabel'],
      'off-label': ['string', 'State text when unchecked. Defaults to `Off`.', 'offLabel'],
    },
    parts: ['control', 'input', 'track', 'thumb', 'label', 'state'],
  },

  checkbox: {
    html: `<metro-checkbox name="receipt" value="email">Email me a receipt</metro-checkbox>`,
    ...choice,
    attributes: {
      ...choice.attributes,
      indeterminate: ['boolean', 'When present, shows a mixed state. The form still uses `checked`.'],
    },
    parts: ['control', 'input', 'indicator', 'check', 'mixed', 'label'],
  },

  slider: {
    html: `<metro-slider label="Zoom (%)" min="50" max="200"
  step="10" value="100" show-bounds></metro-slider>`,
    ...range,
    attributes: {
      label,
      value: ['number', 'Initial position. Defaults to `min`. The `value` property tracks the current position.'],
      min: ['number', 'Lower bound. Defaults to 0.'],
      max: ['number', 'Upper bound. Defaults to 10.'],
      step: ['positive number | any', 'Step size from `min`. Defaults to 1. Use `any` for continuous values.'],
      orientation: ['horizontal | vertical', 'Direction of the track. Defaults to `horizontal`.'],
      'show-bounds': ['boolean', 'When present, shows the numbers at both ends of the track.', 'showBounds'],
      'value-text': valueText,
      ...field,
      readonly: ['boolean', 'When present, skips form validation. The slider still moves.', null],
      required: ['boolean', 'Has no effect when present. The slider always has a value.', null],
    },
    parts: ['label', 'control', 'input', 'track', 'fill', 'thumb', 'bounds'],
  },

  'text-box': {
    html: `<metro-text-box label="Delivery instructions" multiline
  placeholder="Where should we leave the parcel?"></metro-text-box>`,
    attributes: {
      label,
      description: ['string', 'Help text below the field when the `description` slot is empty.'],
      value: ['string', 'Initial text. Read or set `value` for the current text.'],
      placeholder: ['string', 'Hint inside the empty field.'],
      type: ['text | search | email | url | tel', 'Single-line input type. Defaults to `text`.'],
      multiline: ['boolean', 'When present, uses a text area that accepts line breaks.'],
      rows: ['number', 'Visible lines in a multiline field. Defaults to 3.'],
      required: ['boolean', 'When present, requires text before submission.'],
      readonly: readOnly,
      minlength: ['number', 'Minimum length of a nonempty entry in UTF-16 code units.', 'minLength'],
      maxlength: ['number', 'Maximum input length in UTF-16 code units.', 'maxLength'],
      pattern: ['string', 'Regular expression for the entire nonempty single-line entry. Omit the slashes.'],
      autocomplete: ['string', 'Browser autofill hint, such as `email` or `postal-code`.'],
      inputmode: ['string', 'Hint for the on-screen keyboard, such as `numeric`.', 'inputMode'],
      enterkeyhint: ['string', 'Suggested Enter key label, such as `next` or `send`.', 'enterKeyHint'],
      autocapitalize: ['string', 'Automatic capitalization mode, such as `sentences` or `none`.'],
      spellcheck: ['true | false', 'Tell the browser whether to check spelling.'],
      ...field,
    },
    properties: {
      defaultValue: ['string', 'Read or set the text to restore on form reset.'],
      selectionStart: ['number | null', 'Start of the selection or caret position. Read only.'],
      selectionEnd: ['number | null', 'Position just after the selection or at the caret. Read only.'],
      selectionDirection: ['forward | backward | none | null', 'Selection direction, or `null` if unsupported. Read only.'],
      ...formProperties,
    },
    methods: {
      ...formMethods,
      'blur()': 'Remove focus from the editor.',
      'select()': 'Select all text in the editor.',
      'setSelectionRange(start, end, direction?)': 'Select text from `start` up to but excluding `end`. The `email` type does not support this method.',
    },
    events: {
      beforeinput: 'Fires before an edit. Read `inputType` on the event to identify the edit.',
      input: 'Fires as the user edits the text. Read the current `value`.',
      change: 'Fires when the user commits an edit. Read the final `value`.',
    },
    slots: {
      ...labelSlot,
      description: 'Help content to show in place of the `description` attribute.',
    },
    parts: ['label', 'control', 'input', 'description'],
  },

  'combo-box': {
    html: `<metro-combo-box label="Paper size" value="a4">
  <metro-option value="a4">A4</metro-option>
  <metro-option value="letter">Letter</metro-option>
</metro-combo-box>`,
    attributes: {
      label,
      value: ['string', 'Initial key of a direct `metro-option` child. Read `value` for the current key.'],
      placeholder: ['string', 'Prompt before selection. Without this or `value`, the first enabled option is selected.'],
      'empty-label': ['string', 'Text when no option is available. Defaults to `No options available`.', 'emptyLabel'],
      required: ['boolean', 'When present, requires an enabled option before submission.'],
      ...field,
    },
    properties: {
      defaultValue: ['string', 'Read or set the option key to restore on form reset.'],
      ...formProperties,
    },
    methods: {
      ...formMethods,
      'blur()': 'Remove focus from the select menu.',
    },
    events: {
      input: 'Fires when the user selects an option. Read the current key from `value`.',
      change: 'Fires when the user commits the selection. Read the selected key from `value`.',
    },
    slots: labelSlot,
    parts: ['label', 'control', 'select', 'indicator'],
  },

  radio: {
    html: `<metro-radio-group label="Page orientation" value="portrait">
  <metro-radio value="portrait">Portrait</metro-radio>
  <metro-radio value="landscape">Landscape</metro-radio>
</metro-radio-group>`,
    attributes: {
      value: ['string', 'Unique, nonempty key for this choice. Read the selected key on the parent.'],
      label: ['string', 'Choice label. If omitted, the parent uses the text content, then `value`.'],
      disabled: ['boolean', 'When present, prevents the user from selecting this choice.'],
    },
  },

  rating: {
    html: `<metro-rating label="Rate this book" step="0.5"
  value="3.5" show-value></metro-rating>`,
    ...range,
    attributes: {
      label,
      value: ['number', 'Initial rating. The `value` property holds the current rating. The default 0 means unrated. The form omits it.'],
      min: ['number', 'The control ignores this attribute. The minimum stays at 0.', null],
      max: ['integer', 'Number of stars, from 1 to 20. Defaults to 5.'],
      step: ['1 | 0.5', 'Choose whole stars or half stars. Defaults to 1.'],
      'show-value': ['boolean', 'When present, shows the number while the user drags.', 'showValue'],
      'value-text': valueText,
      'unrated-label': ['string', 'Text to announce at zero. Defaults to `Not rated`.', 'unratedLabel'],
      required: ['boolean', 'When present, requires a rating above zero before submission.'],
      readonly: readOnly,
      ...field,
    },
    properties: {
      min: ['number', 'The lowest rating is 0. Read only.'],
      ...range.properties,
    },
    parts: ['label', 'control', 'input', 'stars', 'star', 'fill', 'value'],
  },
} as const;
