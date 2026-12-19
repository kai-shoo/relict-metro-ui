# Component API reference

Open a [component guide](https://kai-shoo.github.io/relict-metro-ui/components/) to find **Basic example** and **API**.

Select a tag in the [catalog of 120 components](../examples/catalog/) to see its import and an example with markup.

Import `relict-metro-ui/<name>` to register one component. Replace `<name>` with the tag name without the `metro-` prefix. The root module and the standalone browser module register all components.

Use HTML attributes for simple values. Use DOM properties for command arrays, node references, and other objects.

## Buttons and forms

| Tag | Attributes and properties | Slots and parts |
| --- | --- | --- |
| `metro-button` | `type` (`button`, `submit`, `reset`), `name`, `value`, `disabled`, `form`, `formnovalidate` (`formNoValidate`), `label` | Text in the default slot. Part `button`. |
| `metro-toggle-button` | `checked`, `disabled`, `label`. A user toggle emits `input` and `change`. The accessible name stays the same. | Text in the default slot. Part `button`. |
| `metro-repeat-button` | `disabled`, `label`, `delay` (400 ms), `interval` (80 ms). Hold the mouse button, Space, or Enter to repeat `metro-activate` with `detail.repeat = true`. A short activation emits one event with `repeat = false`. | Text in the default slot. Part `button`. |
| `metro-hyperlink` | `href`, `target`, `rel`, `label`. The link supports standard browser actions, including opening in a new tab. | Link text in the default slot. Part `link`. |
| `metro-checkbox` | `name`, `value`, `label`, `checked`, `indeterminate`, `required`, `disabled`, `form` | Label in the default slot. Parts `control`, `input`, `indicator`, `check`, `mixed`, `label`. |
| `metro-toggle-switch` | `name`, `value`, `label`, `checked`, `on-label`, `off-label`, `required`, `disabled`, `form` | Label in the default slot. Parts `control`, `input`, `track`, `thumb`, `label`, `state`. |
| `metro-radio-group` | `name`, `value`, `label`, `required`, `disabled`, `form`. The arrow keys change the selection. | Direct `metro-radio` children. Use the `label` slot for the group label. Parts `group`, `legend`, `option`, `input`, `indicator`, `dot`, `label`. |
| `metro-radio` | `value` (stable key), `label`, `disabled` | The group uses `label`, then the text content, then `value` as the label. |
| `metro-combo-box` | `name`, `value`, `label`, `placeholder`, `empty-label`, `required`, `disabled`, `form`. The browser renders the menu. | Direct `metro-option` children and a `label` slot. Parts `label`, `control`, `select`, `indicator`. |
| `metro-option` | `value` (stable key), `label`, `disabled` | The picker uses `label`, then the text content, then `value` as the label. |
| `metro-text-box` | `name`, `value`, `label`, `description`, `placeholder`, `required`, `readonly`, `disabled`, `form`, `autocomplete`, `inputmode`, `minlength`, `maxlength`, `pattern`. `type` accepts `text`, `search`, `email`, `url`, or `tel`. Use `multiline` for multiple lines and `rows` for the number of visible lines. | Slots `label` and `description`. Parts `label`, `control`, `input`, `description`. |
| `metro-password-box` | Single-line TextBox attributes except `type`. Add `reveal` to show the password while the user holds the button. Set its accessible name with `reveal-label`. If you hide the focused button, PasswordBox masks the password and returns focus to the field if available. | TextBox slots and parts, plus the `reveal` part. |

**Form values and reset**

- For a checkbox or switch, set the initial state with the `checked` attribute. Use the `checked` property for the current state and `defaultChecked` for the reset state. A checked control submits its `value`, which defaults to `on`.
- For a radio group or ComboBox, use the `value` attribute for the initial selection, the `value` property for the current selection, and `defaultValue` for a reset.
- Without an initial value or `placeholder`, ComboBox selects the first available option. An unknown key or a removed or unavailable option leaves the selection empty.

Read the submitted values with `FormData`.

When the user changes a checkbox, switch, radio group, or ComboBox, the control emits `input` and `change`. Both events bubble and cross the Shadow DOM boundary. If you set the state in JavaScript, you can read it immediately. The control emits neither event.

If the app disables or removes the focused item in RadioGroup or SelectorBar, focus moves to an available item, if there is one. The browser scrolls it into view.

`metro-toggle-switch` commits a drag when the user releases the pointer. Setting `checked`, resetting the form, or disabling the control cancels the current gesture.

**Text fields**

Use the `value` attribute or the `defaultValue` property to set the initial text. The `value` property sets the current text. The browser handles editing, selection, undo, and IME input. Listen for `beforeinput`, `input`, and `change` to track user input.

Use `autocomplete="new-password"` for a field that creates a password. Do not write a password entered by the user to an HTML attribute.

**Rich text and clipboard**

`metro-rich-edit-box` accepts `name`, `value`, `defaultValue`, `required`, `readonly`, and `disabled`. Set the `label` attribute or use the `label` slot. The editor submits plain text with line breaks. To keep formatting, use the `runs` DOM property with an array of `{ text, bold?, italic?, underline? }` objects.

Call `format('bold')`, `format('italic')`, `format('underline')`, or `insertText(text)`. The editor pastes text and uses the browser's edit history. Style it with the `control`, `label`, `toolbar`, `format`, and `editor` parts.

Open the Copy, Cut, and Paste menu with the toolbar button, a right-click, or Shift+F10. Escape returns focus to the button or to the editor with its previous selection.

- Call `clipboardAction('copy' | 'cut' | 'paste')` to run a menu command. It returns `Promise<boolean>`.
- By default, the editor uses the browser Clipboard API in a secure context. The `clipboard` DOM property accepts `{ readText(signal)?, writeText(text, signal)? }`. Set it to `null` to turn off asynchronous access. Native clipboard events still work.
- Use `document-key` or `documentKey` to link the editor to a record. A change to the document, text, or selection cancels a pending command. A key change starts a separate undo history.
- Listen for `metro-clipboard-result` to read `action` and `status`. The event omits the clipboard content.

Use `clipboard-label`, `copy-label`, `cut-label`, and `paste-label` to localize the menu. Style it with the `clipboard-trigger`, `clipboard-menu`, and `clipboard-command` parts. [Two-document example](../examples/clipboard/index.html)

```html
<form id="preferences">
  <metro-checkbox name="digest" checked>Weekly digest</metro-checkbox>
  <metro-button type="submit">Save</metro-button>
</form>
```

```js
document.querySelector('#preferences').addEventListener('submit', (event) => {
  event.preventDefault();
  const preferences = new FormData(event.currentTarget);
  console.log(preferences.has('digest'));
});
```

On the host, use `aria-describedby` to associate external hint or error text with TextBox, PasswordBox, SpeechTextBox, ListPicker, or RecurringDaysPicker. The component reads the references from the host's tree and combines their text with its own accessible description. If the text changes or the element is replaced, the description updates.

## Numbers and ratings

| Tag | Attributes and properties | Slots and parts |
| --- | --- | --- |
| `metro-slider` | `min`, `max`, `step` (default range 0–10, step 1), `orientation` (`horizontal` or `vertical`), `show-bounds`, `value-text`. Use `step="any"` for continuous values. | `label` slot. Parts `label`, `control`, `input`, `track`, `fill`, `thumb`, `bounds`. |
| `metro-number-box` | `min`, `max`, `step` (positive number, default 1, or `any`), `required`, `readonly`, `placeholder`, `spin-buttons`, `increment-label`, `decrement-label`. Call `stepUp()` or `stepDown()` to adjust the number. For an empty field, `value` is `null`. Read `draft` for the text being edited. | `label` slot. Parts `label`, `control`, `input`, `increment`, `decrement`, `error`. |
| `metro-rating` | `max` stars (default 5), `step` (1 or 0.5), `required`, `readonly`, `show-value`, `value-text`, `unrated-label`. A value of 0 means no rating. | `label` slot. Parts `label`, `control`, `input`, `stars`, `star`, `fill`, `value`. |

All three controls accept `name`, `label`, `disabled`, and `value`. Read the current value from the `value` property. Use `defaultValue` to read or change the value for a form reset.

- **Slider and Rating** emit `input` as the user adjusts the value and `change` when the user commits it. Setting `value` or resetting the form stops the gesture. Disabling the control during a gesture restores the previous value.
- **NumberBox** accepts a period or comma as the decimal separator. Press Enter or leave the field to commit the number. A successful change emits `input` and `change`. Escape cancels the edit only if a draft exists. Built-in validation messages use English.

Style Slider with `--metro-slider-thickness`, `--metro-slider-track`, `--metro-slider-fill`, `--metro-slider-thumb`, and `--metro-slider-length`. Use `--metro-number-box-background` for the NumberBox background. Set the star colors with `--metro-rating-empty` and `--metro-rating-fill`.

```html
<metro-slider name="volume" label="Volume" max="100" value="40" show-bounds></metro-slider>
<metro-number-box name="limit" label="Limit" min="1" max="30" value="10" spin-buttons></metro-number-box>
<metro-rating name="rating" label="Rating" max="5" step="0.5"></metro-rating>
```

## Date and time selection

`metro-date-picker` and `metro-time-picker` accept `name`, `value`, `min`, `max`, `step`, `required`, `readonly`, `disabled`, `form`, and `autocomplete`. Set `label` and `description` with attributes or slots.

Style the `control`, `input`, `label`, and `description` parts. Use the `--metro-picker-height`, `--metro-picker-border`, `--metro-picker-bg`, and `--metro-picker-fg` tokens.

Forms and JavaScript use the same strings. An empty field returns an empty string. Use `defaultValue` for a reset. Setting `value` emits no event. User input emits `input` and `change`.

- Dates use `YYYY-MM-DD`. Set the step in days.
- Times use `HH:mm` and include seconds if present in the value. Set the step in seconds.

With the default `presentation="native"`, the browser controls the format, locale, and picker. Where supported, call `showPicker()` from a user action handler.

```html
<metro-date-picker name="day" label="Meeting date" required></metro-date-picker>
<metro-time-picker name="time" label="Meeting time" value="13:45" step="900"></metro-time-picker>
```

In 0.4.3, `presentation="phone"` opens a separate picker page in portrait and landscape. The page orders the scrollable columns by locale and focuses the first column. The Application Bar contains Done and Cancel.

- Done applies a valid draft and returns focus to the field. If the value changes, the control emits one `input` event and one `change` event.
- Cancel, browser Back, Escape, and `closePicker()` return to the field without changing its value.

Call `showPicker()` to open the page. Read `pickerOpen` to check its state.

- Set `locale` to select the column order and format. Use `pickerLabels` for the column labels, for example `{ day: 'Day', month: 'Month', year: 'Year' }`.
- Set `dialog-label` for the title and `apply-label`, `cancel-label`, and `placeholder` for the other text.
- Style the page with the `picker-surface`, `picker-heading`, `picker-status`, `picker-actions`, `column`, `wheel`, `selected-cell`, `apply`, and `cancel` parts. Use the `trigger` part for the field button.

The picker page adds a browser history entry with the same URL as the form. If the app handles `popstate`, keep the form in place when its route does not change.

```html
<metro-date-picker presentation="phone" name="day" locale="en-GB" label="Meeting date"
  value="2026-11-19" min="2026-01-01" max="2027-12-31"
  dialog-label="Select a date" apply-label="Done" cancel-label="Cancel"></metro-date-picker>
```

`metro-calendar-view` shows a Gregorian date grid. Use ISO date strings for `value`, `min`, and `max`. Assign an array of these strings to the `disabledDates` DOM property. Set `locale` and `first-day-of-week` to control the display. Days run from 0 (Sunday) to 6 (Saturday).

Call `showDate(date)` to change the visible month without changing the selection. If a day had focus, focus follows the new date. Focus outside the calendar stays in place. The arrow keys move between days. PageUp and PageDown move between months. In a narrow container, the grid can scroll horizontally to keep the focused day visible. A selection emits `input` and `change`.

`metro-calendar-date-picker` shows the same grid in a dialog. In a short window, the dialog scrolls vertically to keep the focused day visible. At window heights of 360 CSS pixels or more, the month heading stays above the grid as the user moves between days. In shorter windows, the heading scrolls with the grid.

In addition to the calendar attributes, the picker accepts `name`, `required`, `disabled`, `label` (attribute or `label` slot), and `placeholder`. Read `value` for the confirmed date. Use `defaultValue` for the reset value. Call `showPicker()` to open the calendar. Setting `value` while the dialog is open replaces the draft. Escape or `close()` cancels the draft.

To localize labels, set `apply-label`, `cancel-label`, `clear-label`, `previous-label`, `next-label`, and `dialog-label`. Style the `trigger`, `value`, `dialog`, `calendar-grid`, `calendar-day`, `calendar-selected`, `apply`, `cancel`, and `clear` parts.

```html
<metro-calendar-date-picker name="deadline" label="Due date" locale="en-GB"
  min="2026-01-01" max="2026-12-31" value="2026-11-19" required
  previous-label="Previous month" next-label="Next month"
  dialog-label="Select a date" apply-label="Apply" cancel-label="Cancel">
</metro-calendar-date-picker>
```

## List selection and recurring days

Add `metro-option` elements as direct children of `metro-list-picker`. A single-selection list with up to five options expands in the form. In 0.4.3, longer lists and pickers with `full-screen` or `multiple` open a separate page.

The picker brings the first selected option into view and focuses it. Opening the picker leaves browser history unchanged.

- In single-selection mode, choose an option to apply it and return to the form.
- In `multiple` mode, select Done to confirm the draft or Cancel to discard it.
- Select Back on the picker page or press Escape to return without applying the draft.

Read `selectedValues` for the confirmed keys. Set `selected` on options for the initial multiple selection. Set `value` or `selectedValues` while the picker is open to replace the draft.

Set `dialog-label` for the page heading. Use `apply-label`, `cancel-label`, and `back-label` for the actions.

`metro-recurring-days-picker` accepts `value="mon wed fri"` or the `selectedDays` DOM property. Set `locale` and `first-day-of-week` to change the display order. Confirmed keys always follow Monday-to-Sunday order.

For multiple selections, `FormData` contains a separate entry for each key under the same name.

Both pickers accept `name`, `required`, `disabled`, `placeholder`, `value`, and `defaultValue`. Use the `label` attribute or `label` slot. Call `showPicker()` to open the picker and `close()` to close it. When the user changes the confirmed selection, the picker emits `input` and `change`.

Both pickers expose the `label`, `trigger`, `value`, `list`, `option`, `mark`, `status`, `actions`, `apply`, and `cancel` parts. Use `inline`, `page`, `page-heading`, and `back` on `metro-list-picker`. Use `dialog` and `dialog-heading` on `metro-recurring-days-picker`.

```html
<metro-list-picker name="folder" label="Folder" value="inbox">
  <metro-option value="inbox">Inbox</metro-option>
  <metro-option value="archive">Archive</metro-option>
</metro-list-picker>
<metro-recurring-days-picker name="days" label="Repeat" locale="en-GB" value="mon wed fri">
</metro-recurring-days-picker>
```

## Color

`metro-color-picker` accepts a hexadecimal `value` and stores it as `#rrggbb`. Set the `palette` DOM property to an array of `{ value, label }` objects. Users can choose a swatch, enter a hexadecimal color, or edit the red, green, and blue channels.

Confirm the draft to update the form value. Escape cancels the draft. Use `defaultValue` to set the reset color. The picker accepts `name`, `required`, and `disabled`. Set the `label` attribute or use the `label` slot.

Style the `trigger`, `value`, `sample`, `preview`, `palette`, `swatch`, `hex`, `channel`, and `actions` parts.

```html
<metro-color-picker name="accent" value="#0050ef" label="Accent"
  dialog-label="Select a color" apply-label="Apply" cancel-label="Cancel">
</metro-color-picker>
```

## Search suggestions

`metro-auto-suggest-box` accepts `value`, `label` (or the `label` slot), `placeholder`, and `disabled`. User input emits `metro-query` with `detail.query` and `detail.queryId`. Pass results to `setSuggestions(queryId, items, options?)`. This method returns `false` if the request ID is out of date. In `options`, you can set `status` (`ready`, `loading`, or `error`) and `message`.

Use the arrow keys to highlight available suggestions. Press Enter to commit the selection or the text. `metro-submit` contains `detail.query`. If the user selects a suggestion, it also contains `detail.item`. Escape and `close()` close the list. Call `requestSuggestions()` to request suggestions for a `value` that you set in code.

```html
<metro-auto-suggest-box id="search" label="Search folders" clear-label="Clear"></metro-auto-suggest-box>
```

```js
const search = document.querySelector('#search');
const folders = [{ id: 'archive', label: 'Archive' }, { id: 'drafts', label: 'Drafts' }];
search.addEventListener('metro-query', ({ detail: { query, queryId } }) => {
  const items = folders.filter(({ label }) => label.toLowerCase().includes(query.toLowerCase()));
  search.setSuggestions(queryId, items);
});
```

The suggestion list opens below the field by default. If there is not enough room below and there is more room above, the list opens above the field.

When a container with `overflow: auto` scrolls, the open list adjusts its position to follow the field. The list uses the Popover API, so the container does not clip it.

Use `suggestions-label`, `clear-label`, `loading-label`, `empty-label`, and `error-label` to localize suggestions and states. To style the control, use the `label`, `control`, `input`, `clear`, `popup`, `list`, `option`, and `status` parts.

## Dialogs and flyout menus

| Tag | Attributes, properties and methods | Slots and parts |
| --- | --- | --- |
| `metro-dialog` | `label`, `trigger-label`, `open`, `show(trigger?)`, `close(value?)`, `returnValue`, `returnFocus` | Put content in the default slot and buttons in the `actions` slot. Set `data-metro-value` on each action button. Parts `trigger`, `surface`, `heading`, `body`, `actions`. |
| `metro-flyout` | `label`, `trigger-label`, `open`, `pass-through`, `show(anchor?)`, `showAt(anchor, { x, y })`, `close()`, `returnFocus` | The default slot accepts any content. Add `data-metro-close` to buttons that close the flyout. Parts `trigger`, `surface`. |
| `metro-menu-flyout` | Use the Flyout API to open the menu. Set the `commands` DOM property to an array of `{ id, label, icon?, disabled? }` objects. | Flyout parts plus `item`, `icon`, and `label`. |
| `metro-context-menu` | MenuFlyout API. Set `for` to the target ID in the same document or shadow root. Alternatively, assign the element to the `target` DOM property. | Right-click, press Shift+F10 or the context menu key, or touch and hold to open the same commands. |
| `metro-drop-down-button` | `label`, `menu-label`, `disabled`, `commands` array, `show()`, `close()`. Read `open` to check the menu state. Set `returnFocus` to a fallback element if the menu button becomes unavailable. | Button text in the default slot. Parts `trigger`, `indicator`, and the MenuFlyout parts. |
| `metro-split-button` | DropDownButton API plus `primary-command`, the primary action ID (default `primary`). If the menu button becomes unavailable and `returnFocus` is unset, focus returns to the primary action. | Primary action text in the default slot. Additional part `primary`. |
| `metro-tooltip` | Set `text` to a short description. Focus or hover over the trigger to show the tooltip. Escape hides it. | One focusable trigger in the default slot. Part `surface`. |

Set `trigger-label` to show a built-in button. When you open a dialog or flyout in code, pass the trigger to `show()` so focus can return to it. For a context menu, pass viewport coordinates such as `event.clientX` and `event.clientY` to `showAt`. By default, Flyout intercepts an outside click and closes. Add `pass-through` to let the underlying element receive the click.

**Focus and keyboard controls**

- Dialog first looks for an available `autofocus` target. Otherwise, a long dialog opens at the top. If the browser focuses the surface or an action below the visible area, focus moves to the heading or, if absent, the start of the content. Tab follows the normal focus order. [WAI-ARIA modal dialog guidance](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- Flyout focuses an available element with `autofocus` and scrolls it into view inside the flyout.
- In MenuFlyout, use the arrow keys, Home, and End to focus enabled commands. After a `commands` update, the menu keeps the command with the same `id` focused and visible. If that command disappears or becomes disabled, focus moves to the first enabled command or, if none remain, the menu surface.
- When ContextMenu closes, focus returns to the button or other focusable element that opened it within the target.
- In DropDownButton and SplitButton, Tab and Shift+Tab close the menu and continue through the page in the normal focus order.

**Opening and closing**

You can call `show()` on DropDownButton or SplitButton as soon as you add it to the DOM. The menu opens after rendering. Call `close()` before then to cancel the request.

- Dialog emits the cancelable `metro-before-close` event with `detail.reason` (`action`, `escape`, or `programmatic`) and `detail.value`. After closing, it emits `metro-close` with the same fields. Setting `open = false` directly closes the dialog without a cancellation step.
- Flyout and MenuFlyout emit `metro-close` with `detail.reason` (`action`, `dismiss`, `escape`, or `programmatic`). Choosing a MenuFlyout command also emits `metro-command` with `detail.id`. These events bubble and cross the Shadow DOM boundary.
- DropDownButton forwards `metro-command` from its menu. SplitButton emits the same event for its primary action.

Use `--metro-dialog-backdrop` for the modal backdrop. MenuFlyout and ContextMenu use an opaque black background in the light theme and white in the dark theme. Set menu colors with `--metro-menu-bg` and `--metro-menu-fg`. Use `--metro-context-menu-border` for the context menu border and `--metro-tooltip-bg` and `--metro-tooltip-fg` for tooltip colors.

**Context menu placement**

In portrait, `metro-context-menu` spans the nearest `metro-page`. If there is no page, it spans the visible viewport. In landscape, it opens at the opposite edge from the pointer or invoker.

These settings apply only in landscape.

- For a left-edge System Tray, set `system-tray-visible` or the `systemTrayVisible` DOM property.
- For a right-edge Application Bar, set `application-bar-visible` or the `applicationBarVisible` DOM property.

The menu expands horizontally first in portrait and vertically first in landscape. The first stage ends at 300 ms. The second ends at 420 ms. With reduced motion, the menu opens without animation. Press Escape to close the menu and return focus to the invoker.

## Command bar and overlays

Set `mode` on `metro-command-bar` to control how the bar looks when the menu is closed.

- `default` shows the full row of buttons.
- `compact` reduces the bar height. Set it with `--metro-command-bar-compact-height`.
- `minimal` shows only the menu button. Set the height with `--metro-command-bar-minimal-height`.

For a phone in landscape, set `orientation="vertical"` and place the bar at the end of the page. The bar keeps the standard button height and fits commands to the available height. Set the background with `--metro-command-bar-bg`. Use page CSS to overlay the bar on the content or reserve space for it. [Mail example](../examples/mail/index.html)

Call `closeMenu()` to close the menu. It returns `true` if the menu was open. [Command bar in the Phone Hub](../examples/phone-hub/)

**Commands and overflow**

Set the `commands` DOM property to an array, add direct children, or use both. The bar accepts `metro-app-bar-button`, `metro-app-bar-toggle-button`, and `metro-app-bar-separator`. For buttons, specify `command-id`, `label`, `icon-name`, `placement`, `priority`, and optionally `disabled`.

- The bar processes the array first. If a child has the same ID as an array entry, the array entry takes precedence.
- Available space and priority determine which commands stay on the bar. Higher priorities take precedence. Set `fixed-overflow` to keep the primary limit at four. Add `hide-secondary` to hide secondary commands. Changing `context` closes the menu.
- For a toggle, `metro-command` reports the requested state in `detail.checked`. A toggle button updates its own `checked` attribute. For an array entry, update the state in your app and assign the updated array.

Set `profile="wp8"` to use fixed primary icon buttons and a secondary text menu instead of adaptive overflow. See the [WP8 Application Bar profile](components.md#use-the-wp8-profile) for modes, orientation, and page layout.

```html
<metro-command-bar label="Record commands" more-label="More">
  <metro-app-bar-button command-id="save" label="Save" icon-name="save" priority="10"></metro-app-bar-button>
  <metro-app-bar-toggle-button command-id="pin" label="Pin" checked></metro-app-bar-toggle-button>
  <metro-app-bar-separator placement="secondary"></metro-app-bar-separator>
</metro-command-bar>
```

**Overlays**

- `metro-command-bar-flyout` supports the Flyout API plus `commands`, `more-label`, and `context`. Choosing a command closes the flyout and returns focus to the trigger.
- Open `metro-popup` with `show(anchor)` and close it with `close()`. Call `focusContent()` to move focus to the popup surface.
- `metro-teaching-tip` adds `heading`, `dismiss-label`, and a dismiss button. Put the content of Popup and TeachingTip in the default slot.

If the focused command disappears, CommandBar tries to focus an available control on the bar. To return focus to the source list item when you clear all commands, assign that element to the `returnFocus` DOM property. Dialog, Flyout, and MenuFlyout also use `returnFocus` when the trigger is hidden, disabled, or removed.

## Progress and status

Use `metro-transfer-control` to show a background transfer. Identify it with `transfer-id`. Set `phase` to `queued`, `waiting`, `transferring`, `complete`, `error`, or `cancelled`. Supply `waiting-reason`, `transferred`, and an optional `total`. If the total is unknown, the progress indicator stays indeterminate.

When the user requests a cancellation or retry, `metro-transfer-action` reports `{ id, action, phase }`. Your app performs the operation and updates the state. Set `pending` to block duplicate requests while keeping focus on the button. If the focused button disappears or gets the `disabled` HTML attribute, focus moves to the transfer status. Focus outside the control stays in place.

| Tag | Attributes and properties | Slots and parts |
| --- | --- | --- |
| `metro-progress-bar` | `min`, `max` (default range 0–100), `value`, `indeterminate`, `state` (`normal`, `paused`, `error`), `label`, `value-text` for the state description | Parts `track`, `fill`, `indicator`. |
| `metro-progress-ring` | `active`, `size` (`small`, `large`), `label` | Part `ring`. |
| `metro-info-bar` | `open` (open by default), `severity` (`info`, `success`, `warning`, `error`), `heading`, `message`, `dismissible`, `dismiss-label` | Default slot and `action` slot. Parts `surface`, `heading`, `message`, `icon`, `content`, `actions`, `dismiss`. |
| `metro-info-badge` | `value` sets the count. `max` sets the display limit (default 99). `label` sets the accessible name. | Without a value, the badge shows the `icon` slot content or a dot. Parts `badge`, `dot`, `value`. |

The InfoBar dismiss button emits the cancelable `metro-dismiss` event with `detail.reason: 'dismiss-button'`. If focus is inside the bar when it closes, focus returns to the previous available element. The same applies if you remove the focused button with `dismissible = false`. To show a new error or result, update the content and set `open = true`.

```html
<metro-progress-bar value="42" label="Loading attachments"></metro-progress-bar>
<metro-info-bar severity="warning" heading="Mail is unavailable" dismissible dismiss-label="Close">
  <button slot="action" type="button">Retry</button>
</metro-info-bar>
```

## Expansion and scrolling

`metro-expander` uses the `label` attribute or `label` slot for the header and the default slot for content. Set `open` to control expansion. When the user expands or collapses the content, `metro-toggle` reports `detail.open`. Style the `header`, `chevron`, and `content` parts.

If you collapse the content in code or remove the focused element inside it, focus returns to the header. If your app has already moved focus elsewhere, it stays there.

`metro-scroll-viewer` uses native scrolling. Limit its size in CSS. Set `label` to give the scroll region an accessible name. Set `orientation` to `vertical`, `horizontal`, or `both`. Add `data-metro-no-swipe` to a horizontal scroll region inside Pivot.

To restore the scroll position after a content update, follow these steps.

1. Give each row a stable key with `data-metro-key`.
2. Save the result of `getAnchor()` before updating the content.
3. Pass the saved value to `restoreAnchor(anchor)` after the update.

If the row is hidden or missing, the method returns `false`. Choose another anchor in your app. If the row is shorter than the saved offset, the viewer shows the start of the row.

In right-to-left layouts, horizontal anchors use `edge: "right"` to measure the offset from the right edge. Older anchors without `edge` still measure from the left edge.

```html
<metro-expander label="History">
  <metro-scroll-viewer label="Events" style="max-block-size: 12rem">
    <p data-metro-key="a17">Message sent</p>
    <p data-metro-key="b21">Message received</p>
  </metro-scroll-viewer>
</metro-expander>
```

## Collections

| Tag | Attributes and properties | Slots and parts |
| --- | --- | --- |
| `metro-list-box` | `label`, `value`, `selectedValues`, `selection-mode`, `activatable`, `disabled`. Defaults to single selection. | Direct `metro-list-item` children. Parts `viewport`, `item`, `content`, `mark`. The `row` part is available with `selection-mode="none"` and `activatable`. |
| `metro-list-view` | ListBox API. By default, rows support reading without selection or activation. Add `activatable` to let users activate rows. | ListBox parts. The `row` part is available when selection or activation is enabled. A row can contain a button or link. |
| `metro-grid-view` | ListView API. Set `columns` to the column count. Use `0` for automatic sizing. | ListView parts, including `row` in all modes. Style the grid with `--metro-grid-gap` and `--metro-grid-item-background`. |
| `metro-list-item` | Unique `value`, optional `label` and `disabled` | Put row content in the default slot. |

ListBox, ListView, and GridView leave the `empty` slot unassigned. Show the empty message outside the component.

Set `selection-mode` to `none`, `single`, or `multiple`. Read `value` for the first selected key and `selectedValues` for all selected keys. To supply data in code, set the `items` property to a new array of `{ value, label, disabled? }` objects. Set it to `null` to use the child elements again.

Listen for two separate events. Only confirmed user actions emit them.

- `metro-selection-change` reports the selection in `detail.selectedValues`.
- `metro-item-activate` reports the activated key in `detail.value`.

Use `getAnchor()`, `restoreAnchor(anchor)`, and `focusItem(value)` to restore the position and focus after an update. If a row shrinks and the saved offset would hide the whole row, the list shows its start. LongListSelector and RefreshContainer follow the same rule.

```html
<metro-list-view id="contacts" label="Contacts" activatable>
  <metro-list-item value="zoe">Zoe</metro-list-item>
  <metro-list-item value="mira">Mira</metro-list-item>
</metro-list-view>
```

```js
document.querySelector('#contacts').addEventListener('metro-item-activate', ({ detail }) => {
  console.log(detail.value);
});
```

**Grouped lists**

Add `metro-list-group` elements as direct children of `metro-long-list-selector`. Give each group a `value` and `label`. Nest `metro-list-item` elements inside it. For dynamic data, set `groups` to an array of `{ value, label, items }` objects. Use unique row keys across all groups.

Set fixed `item-height` and `group-height` values in CSS pixels. LongListSelector renders virtual rows from labels and selection data. ListView and GridView keep the original markup in each row.

The `header` and `footer` slots and parts scroll with the list. When the list is empty, both remain visible with the `empty` slot between them. Slotted elements keep their roles and do not count as grid rows.

- After scrolling with focus outside the list, press Tab to focus a visible row. If the viewport or row height changes, the list keeps a previously visible focused row in view.
- Type the start of a label to focus a matching enabled row. Repeat one letter to cycle through matches. Typing leaves the selection unchanged.
- Set the `current-item` attribute or `currentItem` property to mark the record the app displays. The `aria-current` marker stays on that record when focus moves.
- In `multiple` mode, use Shift to extend the range. Use Ctrl+Shift or, on macOS, Command+Shift to add a range to the selection.

When the list scrolls, the current group header stays at the top until the next header pushes it out. If the viewport cannot show both the header and one row, the header scrolls with the list. Pinning does not change the key or offset that the list uses to restore its position.

Open Quick Jump from a group header (including a pinned header) or the overview button. Quick Jump uses the same keys as the list. A user jump emits `metro-group-jump` with the group key and the first available row key.

- Call `jumpToGroup(value)` to scroll without an event.
- Call `focusItem(value)` to focus an available row and scroll it into view. You can call it immediately after opening a dialog that contains the list.
- Set `group-selection` to enable group selection in `multiple` mode.

Style the `viewport`, `row`, `item`, `mark`, `group`, `group-button`, `group-select`, `overview`, `jump-grid`, and `jump-tile` parts.

```html
<metro-long-list-selector label="Phone book" selection-mode="multiple" group-selection>
  <metro-list-group value="a" label="A">
    <metro-list-item value="alina">Alina</metro-list-item>
  </metro-list-group>
  <metro-list-group value="m" label="M">
    <metro-list-item value="mikhail">Mikhail</metro-list-item>
  </metro-list-group>
</metro-long-list-selector>
```

**Slides and pages**

Give each direct child of `metro-flip-view` a `data-value` key. Set `value` to choose the initial slide or to switch slides in code. Users can change slides with buttons, the keyboard, or a horizontal swipe. A completed change emits `metro-change`.

- A button or key interrupts a swipe and immediately shows the chosen slide. Setting `value` interrupts a swipe without an event.
- Removing the current slide selects the next slide, or the previous slide at the end. If a slide or navigation button disappears with focus, focus moves to the viewport.
- Set `swipe-disabled` to leave horizontal gestures to nested controls. Buttons and keyboard controls still work.

Set accessible names with `label`, `previous-label`, and `next-label`. Use the `empty` slot for the empty state. Style the `viewport`, `track`, `slide`, `controls`, `previous`, `next`, and `status` parts.

`metro-pips-pager` works independently of FlipView. Set `count`, `page`, `max-visible`, and `label`. Page numbers start at 1. An empty set has page 0. For a large set, the pager shows the first and last pages and pages near the current one.

If all pages disappear while the pager has focus, focus stays on the navigation container. It moves to the current page when pages return. User navigation emits `metro-page-change` with the page number in `detail.page`. Your app can map that number to the current slide key to keep PipsPager and FlipView in sync. Style the `navigation` (also `nav`), `button`, `pip`, and `overflow` parts.

Both components accept the `position-label` template, also available as the `positionLabel` DOM property. Use `{current}` for the one-based position and `{total}` for the total count.

- In FlipView, `{current} of {total}` changes the visible count and the slide's accessible name. Use `carousel-description` and `slide-description` to localize role descriptions for assistive technology.
- In PipsPager, `Page {current} of {total}` changes the accessible button names and the announcement for the current page.

**Trees**

Nest `metro-tree-item` elements inside `metro-tree-view`. Give each item a unique `value` and a `label`. Use `expanded` and `disabled` to set its state. Put a button or link in the `actions` slot. On the tree, `value` holds the selected key and `expandedValues` lists the expanded branch keys.

- In a left-to-right layout, Right Arrow expands a branch or moves focus to an enabled child. Left Arrow collapses it or moves focus to an enabled parent. In a right-to-left layout, these keys reverse.
- Up Arrow and Down Arrow move between visible, enabled nodes.
- Expanding or collapsing a branch emits `metro-expand-change`. Selection emits `metro-selection-change`. With `activatable`, activation emits `metro-item-activate`.

In a narrow tree, indentation uses only a fraction of the available width. Long controls in the `actions` slot can wrap to the next line.

```html
<metro-tree-view label="Directory" value="letters">
  <metro-tree-item value="archives" label="Archive" expanded>
    <metro-tree-item value="letters" label="Messages"></metro-tree-item>
  </metro-tree-item>
</metro-tree-view>
```

**Item templates**

Set the `items` array on `metro-items-repeater`. Supply a stable key with `keyFor(item)`. Add a direct `template` child with `data-metro-field` bindings or supply a `renderItem(item, container, index)` callback as a DOM property. Each key keeps its container when you reorder items. Call `getElement(key)` to retrieve it.

`metro-items-view` adds selection, activation, and two layouts, `layout="list"` and `layout="grid"`. It uses each item's `value` as the key. Both components expose the `item-content` part.

**Group overview and scroll markers**

Set the `groups: { value, label, anchor?, disabled? }[]` DOM property on `metro-semantic-zoom`. Put detailed content in the `detail` slot. Use the optional `overview` slot for a custom overview.

Call `showOverview()`, `showDetail()`, or `zoomToGroup(value)` to switch views. A user transition emits `metro-zoom-change` with `view` and `value`. The component scrolls to the saved anchor or the selected group. If the chosen anchor is hidden or missing, the overview stays open and no event fires.

On return, focus moves to the previous control in the detail view or, if unavailable, the toggle. Focus outside SemanticZoom stays in place.

Connect `metro-annotated-scroll-bar` to a scroll region with `for` or the `target` DOM property. Mark rows with `data-metro-key` and set `annotations: { value, label, anchor?, disabled? }[]`. Call `scrollToAnnotation(value)` to scroll to a marker. A user selection emits `metro-annotation-change`.

While a row is hidden, its marker is disabled, loses its current status, and has no tick on the scale. If you disable or remove the focused marker, focus moves to an available marker or the slider.

**Row actions**

Set `value` on `metro-swipe-control` to the row key. Supply an `actions: { id, label, side?, disabled?, destructive? }[]` array. Swipe horizontally to reveal the `start` or `end` actions. In `mode="execute"`, releasing beyond the threshold invokes the first available action on that side. The `metro-swipe-action` event reports the row key, action ID, and side.

Use the menu button or `showActions(side)` to access the same commands. Set `actions-label` to name the button and the open menu. Use `busy`, `disabled`, and `closeActions()` to manage execution.

- Replacing `actions` or changing `mode`, `openSide`, or the row key cancels the gesture. Releasing the pointer then does nothing.
- If an update or a disabled state makes the focused button unavailable, focus moves to an available action on the open side, the menu button, or the row. From the row, Tab follows the normal focus order.
- The menu closes when the key changes or no command remains available.

**Refresh**

Put content in the default slot of `metro-refresh-container`. Read `scrollViewport` to access the scroll region. Pulling down from the top, pressing the refresh button, or calling `requestRefresh()` emits `metro-refresh`. Set `refreshing` to confirm the request and `status` to report the result.

Use `getAnchor()` and `restoreAnchor(anchor)` to keep the previous row in view after an update. When the refresh ends, the component tries to focus the previous control, a replacement with the same `data-metro-focus`, then the list region. It preserves focus if your app moved it elsewhere.

**Reordering**

Supply `items` or direct `metro-list-item` children to `metro-reorder-list`. Move one item at a time within the list. Drag the handle with a mouse or use the keyboard.

1. Press Space or Enter to start a move.
2. Use the arrow keys to choose a position. The list scrolls to the insertion marker.
3. Press Space or Enter to confirm. Press Escape to cancel and reveal the original handle.

`metro-reorder-preview` reports the proposed order. On `metro-reorder`, use `{ value, before, values, source }` to apply the order to your data. If your handler moves focus, the list preserves it.

### Transfer and shared selection

Group `metro-reorder-list` elements inside `metro-collection-transfer`. Give each list a unique `id` and set `transfer="move copy"`. Use the drag handle or the accessible transfer form to choose a destination and insertion point. Set the `labels` property to localize fields, buttons, and messages.

1. Read `source`, `target`, `value`, `before`, `operation`, and `input` from `metro-transfer-preview`.
2. In the target list's `metro-before-transfer` handler, call `event.detail.accept()` to approve the transfer. Pass a string for a new key or a promise for an asynchronous decision. Cancellation aborts `event.detail.signal`.
3. After the component checks the keys again, `metro-transfer` supplies `sourceValues`, `targetValues`, and `targetValue`. Apply both collections in one update. To manage focus yourself, call `target.focusItem(targetValue)`.

While a request is pending, the form keeps focus on the confirmation button and blocks duplicate requests. Tab moves focus to the cancel button. After a successful form transfer, the component scrolls to the target row. After cancellation, it brings the source row into view and returns focus to it.

**Cross-slide gestures**

Wrap a collection row in `metro-cross-slide`. Set `value` to the row key and `selected` to its selection state. Set `select-label` to name the keyboard-accessible selection button.

A short slide across the scroll direction toggles selection. Use `axis="horizontal"` for a vertical list and `axis="vertical"` for a horizontal list. The `metro-cross-slide-change` event reports the key, `selected` state, and source (`slide` or `button`). Style the `surface`, `row`, `content`, and `select` parts and use the `--metro-cross-slide-background` token.

Set `threshold` and `max-distance` in CSS pixels. Releasing at or above the first threshold toggles selection if the gesture has stayed below the second threshold. Reaching the second threshold cancels the selection gesture. With `transfer-gesture`, it starts a transfer.

`metro-cross-slide-transfer` reports `phase` (`start`, `move`, `drop`, or `cancel`), `value`, `pointerId`, and the `clientX` and `clientY` coordinates. In a ReorderList configured for CollectionTransfer, dragging previews the insertion point. Release over a valid group to request the transfer. Release outside a valid group to clear the preview.

**Shared selection**

`MetroSelectionSet` tracks selected keys across groups. Read `values` and `selectedItems` and update your views on `change`.

- Call `toggle(key, selected?)` to change one key.
- Call `replaceScope(keys, selectedKeys)` to change selection in the visible group.
- Call `setCatalog(items)` to reconcile the selection with the full catalog. This removes deleted or disabled items from the selection.

[Move or copy items](../examples/collections/index.html) · [Select across groups](../examples/collections/selection.html)

**Batch transfers**

Set `group-key` on each ReorderList and assign `transfer.selection`. If you omit the group key, the component uses the list ID. Keyboard, drag handle, and cross-slide transfers use the same transaction.

Call `beginBatch(source, anchorValue)` to start. Call `propose(target, before, operation)` to preview a destination. Call `commit()` to request approval.

- Read `items`, `targetGroup`, and `before` from `metro-transfer-batch-preview`.
- In `metro-before-transfer-batch`, call `accept()` for a move or `accept(newKeys)` for a copy. Supply the new keys in `items` order.
- Use `targetKeys` and `updates` from `metro-transfer-batch` to update all lists together.

[Group transfer](../examples/collections/index.html)

## Tables and charts

Set these DOM properties on `metro-table-view`.

- `columns` takes an array of objects with `key`, `label`, `sortable?`, and `rowHeader?`.
- `rows` takes an array of objects with `id`, `cells`, `label?`, and `disabled?`.
- `sort` takes an object with `key` and `direction`, or `null` to clear sorting.

Listen for `metro-sort-change` to track sorting. Set `action-label` to enable row actions. The `metro-row-activate` event identifies the activated row.

The table uses native headers and cells. The caption wraps to the viewport width and stays in place during horizontal scrolling. The table tracks focus by row or column key. If you reorder columns, the table scrolls horizontally to keep a previously visible focused button in view.

`metro-chart` accepts `categories: { id, label }[]` and `series: { id, label, values, color? }[]`. Index `values` by category ID. Set `type` to `bar` or `line`. The chart plots positive and negative values relative to zero. Missing values leave gaps.

- Set `label`, `locale`, `category-label`, `data-label`, and `missing-label` to customize the legend and labels. Axis labels follow the locale and use scientific notation for very large or small values.
- Open the data table to read exact values. If the chart or open table is wider than the component, press Tab to focus the scroll region. Scroll with the arrow keys. If an update removes the focused region, focus moves to the chart heading.
- Legend samples match the line patterns in the chart. In forced colors mode, solid fills and hatching distinguish bars and their legend samples. Patterns repeat for additional series.

## Pages and history

Add `metro-page` elements as direct children of `metro-frame`. Frame shows one page at a time. Give each page a unique `value` and set `label` for its title. Use the `title` slot for a custom title, `commands` for commands, and the default slot for the body.

An HTML heading or element with `role="heading"` in the title slot keeps its level. The `heading` part then acts as a named group that can receive focus. With plain text or `label`, the part acts as a level-one heading. Style the `page`, `heading`, and `body` parts.

**Navigation and focus**

- Call `frame.navigate(value, { params, state, replace })` to open a page and `frame.back()` to go back.
- Read `frame.visit` for the current visit. Call `frame.saveState(snapshot)` to save page state. Each visit to the same route has its own parameters and state.
- On Back, Frame restores focus to the previous element or a replacement with the same `data-metro-focus`. If neither is available, Frame focuses the page title.
- To choose focus yourself, move it in the `metro-navigate` handler. For example, focus a field on the new page. Frame preserves that focus during forward and back navigation.

Both `metro-before-navigate` and `metro-navigate` include `from`, `to`, and `direction` in `detail`. Cancel the first event if you need to confirm that the user wants to leave.

Setting `frame.value = 'list'` switches pages and clears local history without an event. For an unknown value, Frame selects the first available page. Your app controls the URL, browser history, and the order in which open layers close.

```html
<metro-frame id="frame" value="list">
  <metro-page value="list" label="Notes">
    <button id="open-note" type="button" data-metro-focus="note-12">Open note</button>
  </metro-page>
  <metro-page value="note" label="Note">
    <button id="back" type="button">Back</button>
  </metro-page>
</metro-frame>
```

```js
const frame = document.querySelector('#frame');
document.querySelector('#open-note').onclick = () => frame.navigate('note', { params: { id: 'note-12' } });
document.querySelector('#back').onclick = () => frame.back();
```

## Sections and breadcrumbs

`metro-selector-bar` lets users switch between views at the same level. Add `metro-radio` elements as direct children. Use the RadioGroup properties `label`, `value`, and `defaultValue`. Arrow keys change the selection. In the `change` handler, read `event.currentTarget.value`. Set `--metro-selector-indicator` to change the underline color of the selected item.

Set the `items` DOM property of `metro-breadcrumb-bar` to an array of `{ id, label, href? }` objects. Order the items from the root to the current page. The last item has `aria-current="page"`. Ancestors with `href` remain links. Set `label` to name the navigation region. Style the `nav`, `list`, `item`, `link`, `text`, `current`, and `separator` parts.

Put the main content of `metro-navigation-view` in its default slot. Set the `items` DOM property to an array of `{ id, label, href, disabled? }` objects. Set `value` to the current section ID and `label` to the accessible name of the navigation region.

- At container widths of `40rem` or more, `placement="top"` puts links above the content. Use `placement="side"` for a sidebar. Set its width with `--metro-navigation-width`.
- In a narrower container, set `menu-label` to name the menu button. Use `open` to control the menu. Escape or `closeMenu()` closes it and returns focus to the button.
- Add `show-back` to display a Back button. Set its name with `back-label` and enable it with `canGoBack`. The button emits `metro-navigation-back`.

Style the `toggle`, `back`, `nav`, `list`, `item`, `link`, and `content` parts. [Top navigation with Frame](../examples/navigation/index.html)

BreadcrumbBar emits `metro-breadcrumb`. NavigationView emits `metro-navigation`. Both events carry `detail.id` and `detail.href`. In a single-page app, call `preventDefault()` to cancel standard navigation and pass the URL to your router. Ctrl+Click and Cmd+Click retain their normal browser behavior.

In compact mode, long lists scroll inside the NavigationView menu. Opening the menu brings the current section into view. If the `metro-navigation` handler moves focus to a new page, the menu closes and preserves that focus.

## Panorama and Hub

Add `metro-hub-section` elements as direct children of `metro-panorama` or `metro-hub`. Give each section a stable `value` and a visible `label`. Set `href` to make the section heading a link. Use `hero` to mark a featured section. On the container, set `heading` for the title and `label` for the accessible name. Put a decorative background in the `background` slot.

Read `sectionsInView` for the visible section keys in order and `firstVisible` for the first key. When visibility changes, `metro-sections-in-view-change` reports `{ values, first }`. Use the first visible section to choose Phone Hub commands. To save the current section in page state, use the confirmed `value` from `metro-change`. [Section commands](../examples/phone-hub/)

After a horizontal swipe or trackpad scroll, Panorama aligns a standard-width section with the viewport edge. The next section remains partially visible. If a section is wider than the viewport, a trackpad scroll can stop within it.

Hub accepts `profile="phone"` or `profile="desktop"`. In desktop mode, wide layouts show several sections side by side. Narrow layouts stack them vertically. Set `loop` to `auto`, `always`, or `never`. Automatic looping requires at least two sections in Panorama or three in Phone Hub.

- A swipe or keyboard change emits `metro-change` with `detail.value` when the transition ends. Setting `value` directly emits no event.
- Call `focusSection(value?)` to focus a section heading. A heading link emits the cancelable `metro-section-open` event with the section key, URL, and invoking element.
- Add `data-metro-no-swipe` to let a nested control handle its own gestures.

```html
<metro-panorama heading="Music" value="recent">
  <metro-hub-section value="recent" label="Recent" href="/music/recent" hero>
    <p>Recently added albums</p>
  </metro-hub-section>
  <metro-hub-section value="artists" label="Artists">
    <p>Find an artist in the collection</p>
  </metro-hub-section>
</metro-panorama>
```

`metro-lockable-pivot` uses the same `metro-pivot-item` panels as Pivot. Set the `locked` attribute or property to keep the current panel, hide adjacent tabs, and cancel a swipe in progress. The selected panel remains usable. Unlock the pivot to restore adjacent tabs. Start a new swipe with a new touch.

## Document tabs

Add `metro-tab-view-item` elements as direct children of `metro-tab-view`. Give each item a unique `value` and a `label` for its title. Put the document in the item's default slot. Use `closable` and `disabled` to control individual tabs. When the last tab closes, TabView shows the `empty` slot.

Arrow keys move focus between tabs. Enter or Space activates the focused document. User selection emits `metro-change`. Ctrl+Tab and Ctrl+F4 work when the browser passes them to the page.

If `value`, the tab strip width, or the writing direction changes, the strip scrolls to the focused tab. If focus is outside the strip, it stays there and the strip scrolls to the selected tab.

**Close or reorder a tab**

Call `closeTab(value)` to request closure. In the `metro-before-tab-close` handler, cancel the request or pass a save or confirmation result to `detail.waitUntil(promise)`. The promise must resolve to `true` to confirm closure. TabView emits `metro-tab-close` after it removes the tab.

Set `reorderable` to enable native drag and drop with an insertion marker. Call `moveTab(value, index)` to move a tab in code.

**Transfer a tab**

Call `transferTab(value, { target, item?, index? })` to move a session. The receiving TabView can reject the transfer if its handler cancels `metro-before-tab-receive`.

- Within the same document, TabView moves the existing markup.
- In another same-origin window, create a destination `item` with the same `value`. TabView transfers the original `session` object to it.
- Store the draft, URL, and history in `session`. Your app opens the window. After transfer, any pending close request follows the tab to its new owner.

Style the `tablist`, `tab`, `close`, `panel`, and `empty` parts. [Two-window workspace](../examples/workspace/index.html)

Set `detachable` to emit `metro-tab-detach-request` when the user drops a tab on the page outside the tab strip. In the handler, request a window immediately. Pass the destination or a promise for it to `event.detail.accept(destination)`.

A `null` destination keeps the tab with its current owner. Mark areas with `data-metro-no-detach` to exclude them from this gesture. Browser policy determines whether the window can open.

To accept a drop on another window's tab strip, set `reorderable` and the `dragAdapter` DOM property on the receiving TabView.

- `peers()` returns the allowed same-origin source TabViews.
- `canReceive?(detail)` controls whether the destination allows a preview and drop.
- `createItem(detail)` creates the tab in the receiving document.

Give corresponding elements in both views the same `data-metro-focus` to restore focus after the transfer. Style the insertion marker with `--metro-tab-drop-indicator`. [Window and transfer code](../examples/workspace/workspace.js)

## Adaptive panes

`metro-list-details` provides `list`, `details`, and `empty` slots. Select an item with `value` or `showDetails(value, source?)`. Call `back()` to close the details. Focus returns to the original list item, a replacement with the same `data-metro-focus`, or the list pane, in that order.

In compact mode, Escape returns to the list. If focus is inside a nested modal dialog, that dialog handles Escape. You can cancel `metro-before-details-change`. The `metro-details-change` event reports the new key and reason. Resizing preserves both panes' DOM nodes and emits no navigation event. Style the `list`, `details`, and `back` parts.

Put content in the `first` and `second` slots of `metro-two-pane-view`. Set `wide-mode` and `tall-mode` to `first-second`, `second-first`, or `single`. Set `min-wide-width` and `min-tall-height` in CSS pixels. Use `pane-priority` to choose which pane appears when only one fits. Read `mode` or listen for `metro-layout-change` to track the layout.

`metro-split-view` uses the `pane` and `compact` slots and the default slot for main content. Set `display-mode` to `inline`, `overlay`, `compact-inline`, or `compact-overlay`. Set `placement` to `start` or `end`. Use `open` to control the pane state and `--metro-split-pane-size` and `--metro-split-compact-size` to set widths.

- `showPane(source?)` and `closePane()` emit `metro-pane-change` with `detail.open`. In overlay mode, Escape closes the pane. Focus returns to `source` or, if unavailable, the pane button.
- If a mode change hides the focused compact rail, focus moves to the button. If the overlay blocks the focused content, focus moves into the open pane.

## Icons

`metro-icon` draws a monochrome icon in the current text color. `metroIconNames` lists the available names, including `add`, `check`, `close`, `search`, `delete`, `save`, `folder`, `mail`, `settings`, and `play`. Put a custom icon in the default slot. Set `label` when the icon conveys meaning on its own. Without a label, assistive technology ignores the icon.

Change `name` on `metro-animated-icon` to animate the switch between icons. Set `duration` in milliseconds. Reduced motion (`prefers-reduced-motion`), the `hidden` attribute, or removal from the DOM cancels the transition.

Both components expose the `glyph` and `icon` parts and the `--metro-icon-size` and `--metro-icon-stroke` tokens. In a command, use `iconName` for a built-in icon or `icon` for a character.

```html
<metro-button><metro-icon name="save"></metro-icon> Save</metro-button>
<metro-icon name="mail" label="Unread messages"></metro-icon>
```

## Typography and layout

| Tag | Contract |
| --- | --- |
| `metro-text-block` | Set `variant` to `body`, `subtle`, `small`, `title1`, `title2`, `title3`, `large`, `group-header`, `contrast`, `accent`, or `huge`. Set `level` for the semantic heading level. `trim` accepts `wrap`, `ellipsis`, or `balance`. The default slot uses `text` as a fallback. Part `text`. |
| `metro-rich-text-block` | Use the same text variants. Put paragraphs, headings, and links in the default slot. Set the maximum width with `--metro-prose-width`. Part `content`. |
| `metro-label` | Wrap a native `label` with its usual `for` attribute. Style it with `--metro-label-size` and `--metro-label-color`. |
| `metro-stack-panel`, `metro-wrap-panel` | Set `orientation` for horizontal or vertical layout. Horizontal WrapPanel wraps items onto new lines. For new columns, set `orientation="vertical"` and limit the height with `block-size` or `max-block-size`. Set spacing with `--metro-layout-gap`. Part `panel`. |
| `metro-grid` | Set `columns` and `rows` to a count of equal tracks or a CSS Grid track list. Set `--metro-grid-column` and `--metro-grid-row` on each child to position it. Part `grid`. |
| `metro-canvas` | Set `--metro-canvas-x` and `--metro-canvas-y` on each child to position it from the inline and block starts. Set `--metro-canvas-layer` to control stacking inside the canvas. Children of a nested Canvas default to its own origin and the `auto` layer. Set the height with `--metro-canvas-height`. Part `canvas`. |
| `metro-border` | Draw a border around slotted content. Set `--metro-border-width`, `--metro-border-color`, and `--metro-border-padding`. Part `surface`. |
| `metro-content-presenter`, `metro-content-control` | Use the default slot or assign a string, number, or DOM node to the `content` property. ContentControl adds `header` and `footer` slots and the `--metro-content-padding` token. |
| `metro-shape` | Set `kind` to `rectangle`, `ellipse`, `line`, or `polygon`. For a polygon, set the `points` property to an array of `{ x, y }` coordinates in the 0–100 view box. Set `label` for an accessible name. Without a label, the shape is decorative. Set dimensions with `--metro-shape-width` and `--metro-shape-height`. Style the shape with `--metro-shape-color`, `--metro-shape-fill`, `--metro-shape-stroke`, and `--metro-shape-stroke-width`. Part `shape`. |

```html
<metro-stack-panel style="--metro-layout-gap: 1rem">
  <metro-text-block variant="title2" level="2">Contacts</metro-text-block>
  <metro-label><label for="search">Contact name</label></metro-label>
  <input id="search" type="search">
</metro-stack-panel>
```

## Media, maps, and documents

**Playback**

`metro-media-player` exposes the native audio or video element through `media`. Set `kind="audio"` or `"video"`. Supply `src` or a `sources` array. Set `poster`, `muted`, `autoplay`, `loop`, and `preload` as needed. Assign text tracks to the `tracks` DOM property.

Keep the player in the DOM when switching panels. Use `play()`, `pause()`, `seek(seconds)`, and `state` to share one playback session across screens. The `metro-media-state` event reports position, playback, buffering, and buffered ranges separately.

- Set `native-controls` to use browser controls, including subtitle selection. Use `hide-controls` for a custom panel.
- In the built-in panel, focus moves to Play if the focused seek control becomes disabled or the focused fullscreen button disappears.
- After you change the source, `MediaPlayer.play()` uses the new source. The promise from an earlier call still reports its own result. Only the current source determines the player state.

Style the `player`, `media`, `controls`, `play`, `seek`, `time`, `mute`, `fullscreen`, and `status` parts. [Recording archive example](../examples/media/index.html)

**Images and portraits**

`metro-image` accepts `src`, `srcset`, `sizes`, `alt`, `width`, `height`, `loading`, and `fit`. On success, `metro-image-load` reports the original dimensions. A load failure emits `metro-image-error`. If the source is empty or fails to load, the component shows the `fallback` slot or, if the slot is empty, the `alt` text.

`metro-image-brush` places a decorative background image behind the default slot.

For a portrait, set `name`, `src`, and `initials` on `metro-person-picture`. The component shows initials or an icon until the current image loads. After a `src` change, it ignores results for the previous source.

Set the circle size with `--metro-person-size` and the maximum text size with `--metro-person-font-size`. Initials shrink to fit small circles. Content in the `badge` slot stays at the bottom of the circle on the inline end, even when the host stretches horizontally.

**Zoom and pan**

`metro-multi-scale-image` accepts `src`, `alt`, `zoom`, and `max-zoom`. Zoom with buttons, keys, a double-click, or a pinch. When zoomed in, use the arrow keys or drag to pan. The image handles swipe gestures while enlarged.

Save `view` with its `zoom`, `x`, and `y` fields to restore the position later. The `metro-image-view-change` event reports committed user changes.

- Setting `zoom` or `MultiScaleImage.view` interrupts a gesture without emitting `metro-image-view-change`. Buttons and keys zoom from the last confirmed position.
- Pointer cancellation, loss of pointer capture, resizing, or a source change cancels an unfinished gesture. The image returns to the last confirmed position without a change event.
- If the focused zoom button becomes unavailable, focus moves to the image. Keyboard zoom commands still work.

**Maps**

Set latitude, longitude, `zoom`, and `markers` on `metro-map-view`. Supply `userLocation` if available. Assign a `tileSource({ x, y, z })` function to provide XYZ tiles in Web Mercator coordinates. Without a provider, the map displays a coordinate grid. Credit the provider in the `attribution` slot.

- `metro-map-view-change` reports `view` and `bounds`.
- `metro-map-select` identifies the selected marker.
- `metro-map-locate` asks your app for the user's location.

If a focused pin leaves the map, focus moves to the same marker in the list. If the marker disappears, focus moves to the selected entry, the first available marker, or the map. If a focused zoom button becomes unavailable, focus moves to the map. The arrow and zoom keys still work.

**Embedded documents**

`metro-web-view` opens `src` in an iframe. Set `history-enabled` to track `navigate(url)` calls and ordinary links in documents the component can access. Moving to an anchor and back in the same document preserves its DOM. When `back()` returns `false`, let the host handle Back.

- The `sandbox` and `allow` attributes and embedding restrictions determine access. For a cross-origin document, the load event reports `documentAccessible: false`.
- With scripts disabled in WebKit, WebView tracks navigations in accessible iframe documents. The browser may also add them to its own history.
- If the host detects an error, call `reportError(message)`. Use `reload()` to retry. A timeout or load error removes the unfinished iframe. Retry loads the same URL without adding a history entry.
- If the focused Back or Forward button becomes unavailable, focus moves to the other available button or the document. If an error affects the focused document, focus moves to Retry. Reloading returns focus to the document.

## Files, speech, and ink

The [incoming files example](../examples/imports/index.html) uses `share_target` for incoming form data and `file_handlers` with `launchQueue` to launch the app with a file. The service worker stores incoming data in IndexedDB. Before confirmation, the page shows the action and destination section.

Local files from `metro-file-picker` go through the same checks. System integration depends on PWA support and installation.

`metro-file-picker` opens the system file picker through a native file input. Configure it for the form with `accept`, `multiple`, `capture`, `name`, and `required`. Read `files` for the current selection. Call `clear()` to clear it.

- `metro-file-select` reports the `files` array, request ID, and context key.
- `metro-file-cancel` reports cancellation of the current request.
- After a `context-key` change, the picker ignores earlier results and cancellations, even if a new picker is open.

**Speech**

`metro-speech-text-box` supports typing and speech recognition. Supply `speechAdapter` or use the Web Speech API where available. Call `startRecognition()` or `cancelRecognition()` to manage a request. Read `speechAvailable` and `speechStatus` to check availability and progress.

The user must confirm the recognized text. You can cancel `metro-speech-recognized` before insertion. If the focused command or option disappears, focus moves to the start button or, if unavailable, the input field. Focus outside the control stays in place.

**Ink**

`metro-ink-canvas` stores `strokes` with normalized coordinates, size, and tool. Use a pen or mouse directly. Set `draw-touch` to enable touch drawing. Save strokes with `serialize()` and load them with `restore(json)`. The `metro-ink-change` event reports the saved strokes and the reason for the change. Use the `description` slot for a text description of the annotation.

- Each stroke keeps the tool, color, and thickness in effect when it started. Resizing cancels an unfinished stroke and keeps completed annotations.
- The keyboard supports the pen, eraser, `undo()`, and `clear()`. With focus in the toolbar, Ctrl+Z or Cmd+Z undoes a stroke. Slotted elements keep normal browser undo behavior.
- When the history becomes empty and the focused Undo or Clear button becomes unavailable, focus moves to the current tool.

**Sharing**

Set `text`, `url`, and `share-title` on `metro-share-button` or assign text, a link, and files to the `data` DOM property. A user action invokes `shareAdapter` or Web Share. The `metro-share-result` event reports the method, status, and context key.

Set `copy-fallback` to display a separate copy command. If the focused command disappears, focus moves to the main button if available. Focus outside the component stays in place.

**Camera**

`metro-camera-capture` shows a viewfinder and lets the user preview, retake, and confirm a photo. Set `facing-mode` to `environment` or `user`. Set `file-name` for the captured photo. Identify its destination with `context-key` or `contextKey`.

- Use the camera button or call `start(event)` from a trusted user action. Read `cameraAvailable` and `cameraState` to check availability and state.
- Add `direct` to send the photo as soon as the user presses the shutter button. Add `file-fallback` to allow file selection. Files still open in the preview.
- On confirmation, `metro-camera-capture` reports `file`, `source`, `requestId`, and `contextKey`. On cancellation, `metro-camera-cancel` reports the request ID and context key.
- Call `cancel()` to release resources. Changing the context, disabling the component, or leaving the page ends the current request.

By default, the component uses `getUserMedia` in a secure context. Set `cameraAdapter` to let the host open the camera, capture photos, and close the camera.

Localize commands and states with `cameraLabels` and `cameraMessages`. Style the `viewfinder`, `preview`, `actions`, and `status` parts. Set `--metro-camera-height` and `--metro-camera-bg` for height and background. [Photo editing and storage](../examples/camera/README.md) · [Camera example](../examples/camera/index.html)

**Reminders**

`metro-reminder` displays `heading`, `message`, `scheduled-at`, and `state`. The `metro-reminder-action` event reports the action (`open`, `snooze`, or `dismiss`), stable `id`, and scheduled time. The host schedules reminders, manages recurrence, and selects the record to open on activation.

If the focused command disappears or gets the `disabled` HTML attribute, focus moves to the status. Focus outside the reminder stays in place.

## Tiles and notifications

**Tile board**

Use `metro-tile-board` to arrange tiles on a web page. The board keeps the original elements and their links. It does not change the operating system Start screen. [Try the Start screen](../examples/start/index.html)

```html
<metro-tile-board id="start" columns="auto" tile-size="80" editable folders>
  <metro-tile id="mail" href="/mail" label="Mail">
    <metro-icon name="mail"></metro-icon>
  </metro-tile>
  <metro-tile id="calendar" label="Calendar" sizes="small medium">18</metro-tile>
</metro-tile-board>
```

Give each direct child a unique, stable `id`. Use `metro-tile`, `metro-live-tile`, or `metro-hub-tile`. A small tile uses one cell. A medium tile uses two columns and two rows. A wide tile uses four columns and two rows.

| Layout | Settings | Result |
| --- | --- | --- |
| Fixed count | `columns="8"` | The cells fill the row. Use any even count from 4 up. The default is 4. The board rounds odd counts down and keeps at least 4 columns. |
| Fixed base size | `columns="8" tile-size="72"` | Each small tile measures 72 CSS pixels per side. The tiles shrink together if the container is too narrow. |
| Fit the container | `columns="auto" tile-size="72"` | The board fits as many pairs of columns as it can at the requested size. The cells share the remaining width. If four cells do not fit, they shrink to fit. |

Set `tile-size` or `tileSize` to a positive number of CSS pixels. To use a CSS length such as `5rem`, omit the attribute and set `--metro-tile-size`. The default in automatic mode is `5rem`. The board measures the space inside its padding and includes `--metro-tile-gap` in the calculation. With 632 pixels of space, a base size of 72 pixels and 8-pixel gaps, eight columns fit exactly. Read `board.resolvedColumns` to get the current count.

Automatic mode responds to changes in the container, including a split pane or sidebar. It repacks tiles and folder contents when the count changes. Return to the original count to recover your positions and gaps. Editing at a new width makes that layout the new starting point.

Add `editable` to enable editing. Hold a tile or press F2. The top button unpins it. The lower arrow cycles through medium, small, and wide. The optional `sizes` attribute on a child limits this sequence. A tile with one size has no resize button.

| Action | Pointer | Keyboard |
| --- | --- | --- |
| Move | Drag the tile. The surrounding tiles show the result before you release it. | Use the arrow keys. |
| Resize | Select the lower arrow. | Press R. |
| Unpin | Select the upper pin. | Press Delete. |
| Group | Enable `folders`. Hold one tile over another until the plus sign appears. Release it. | Press Shift and an arrow key toward a neighbor. |
| Move out of a folder | Open the folder. Edit the tile. Select the upper left arrow. | Press U while editing the child. |
| Finish | Select an empty space. | Press Escape to cancel a drag. Press Escape again to finish. |

**Resize on hover**

By default, the arrow appears only in edit mode (`resize-handle="edit"`). Set `resize-handle="hover"` or `board.resizeHandle = 'hover'` to resize without entering edit mode. Hover over a tile and click the arrow. With a keyboard, press Tab to focus the arrow. Press Enter or Space. The board sends `metro-layout-change` with `detail.action === 'resize'`.

This option works without `editable`. Add `editable` to support a long press on touchscreens. Keep the default 24-pixel padding around the board to fit the corner buttons.

**Board methods and events**

Use `edit(id?)` and `done()` to control editing. Read `selectedId` and `openFolder` for the current IDs. Both return `null` when inactive. The `metro-edit-change` event reports `detail.id`.

Call `moveTile(id, x, y)`, `resizeTile(id, size?)`, `unpin(id)`, or `pin(id)` for a direct action. An unpinned element remains a child. Pinning adds it near the bottom. Partial rows can have gaps. Use `group(id, into, title?)` to create or fill a folder. Use `toggleFolder(id)`, `renameFolder(id, title)`, and `moveOut(id)` to manage it. Folders open in the grid and cannot contain other folders.

Read `layout` for a copy of the pinned positions. Each record has `id`, `x`, `y`, and `size`. Coordinates count small cells from zero at the start of the row and the top of the grid. A folder adds `title` and `tiles` with local coordinates. The `metro-layout-change` event reports `detail.action`, `detail.id`, and `detail.layout` after a change. A column change uses an empty ID. Drag previews and restores do not emit this event.

Save `board.resolvedColumns` with the snapshot. Ignore `detail.action === 'columns'` if you want to save only user edits. To restore the layout, set `board.columns` to the saved number. Wait for `board.updateComplete`. Assign `board.layout = saved.layout`. Set `board.columns = 'auto'` to adapt the saved positions to the current container. The board skips missing children and rejects overlapping positions. Omitted children stay unpinned. Set `board.layout = null` to pack all children at their current sizes in markup order.

Set `wallpaper` to an image URL for a common background. Use `opaque` on a child to keep its own color. The `metro-tile-activate` event gives you `detail.id` for an ordinary activation. To animate navigation, call `event.preventDefault()`, await `board.playExit(id)`, then open the destination. Call `board.playEntrance(id)` on return. Modified link clicks keep their browser behavior.

**Live tiles**

Call `publish(content)` on `metro-live-tile` or `metro-hub-tile` with an increasing `version`. Use `front`, `back`, `frames`, `count`, `status`, and `sizes` to define the tile content. Omit a field to keep its value. Set it to `null` to clear it.

- Use `mode="flip"` for two faces. Set `label` on each face to change its caption. The count turns with the front. A small tile keeps its front visible.
- Use `mode="cycle"` to show the frames in order. Add `pan` to move each image slowly.
- Use `mode="mosaic"` for a grid of images. Each update changes one cell.
- Use `mode="iconic"` for a static icon and count.

Updating only the count or status preserves the current frame and timing. A new sequence starts at its first frame. Only visible tiles animate. Focus, `paused`, and reduced motion stop animation. Both components use `href`, `target`, and `rel` for a native link.

**Notifications**

Set `notification` on `metro-toast` or call `show(notification, source?)`. Set `duration` in milliseconds. Use zero to keep the toast open until dismissal. The timer pauses on hover, on focus, and when the browser tab is hidden.

If replacing a notification removes the focused command, focus moves to a new command or the dismiss button. The timer stays paused. Closing a focused toast returns focus to the `source` supplied for the current notification.

Set `notifications` on `metro-notification-center` to the array your app maintains. Your app owns the records and routes. [Recording archive example](../examples/media/index.html)

- Both components emit `metro-notification-activate` with the stable ID, notification object, and source component.
- `metro-notification-dismiss` reports the reason for dismissal.
- `metro-notifications-clear` requests that the app clear the list.

**Status and title bars**

Supply `time`, `signal`, `battery`, `charging`, `progress`, and `busy` to `metro-status-bar`. The bar hides missing values. Use `network-label`, `battery-label`, `charging-label`, and `progress-label` for accessible names. Style the `status`, `signal`, `battery`, `time`, and `progress` parts.

Set `heading` on `metro-title-bar` or put the title in the default slot. Use the `start` and `actions` slots for additional content. The optional `windowAdapter` adds buttons for the actions the host implements.

You can cancel `metro-window-action`. While the host handles a command, the button keeps focus and reports `aria-disabled`. Maximize and Restore block each other until the request finishes.

In a browser, buttons can wrap to a separate line when the heading and commands need more space. In an installed app, set `overlay` to use Window Controls Overlay geometry when the browser provides it.

**Shell integration**

The `relict-metro-ui/shell-host` module exports `requestMetroSecondaryTile`, `unpinMetroSecondaryTile`, and `publishMetroLockScreen`. These operations use a host capability adapter and return `applied`, `declined`, or `unsupported`.

### Application activation and system schedulers

**Activation**

Call `activate(entry)` on `MetroActivationScope` for a normal launch or activation from a file, link, protocol, tile, notification, or reminder. Supply three callbacks.

- `resolve(entry, signal)` uses current app data to return `{ identity, route, params?, state? }` or `null` if the destination is unavailable.
- `current()` returns the identity of the open destination, if any.
- `navigate(destination, entry)` opens the destination through Frame or your router.

A new activation or `cancel()` aborts the pending request. That request returns `superseded`. Use the other results (`opened`, `current`, `unavailable`, or `blocked`) to choose a message and decide where Back should go. [Direct launch and state restoration](../examples/launch/index.html)

**Reminder scheduling**

Create a scheduler with `new MetroReminderScheduler(host)`. Call `schedule({ id, scheduledAt, title, destination })` to add or replace a reminder. Set `scheduledAt` to Unix time in milliseconds.

The host implements `reminders.upsert(request)` to add a reminder or replace one with the same ID and `reminders.cancel(id)` to cancel it. Each scheduler processes requests for the same ID in order. Without a scheduling adapter, the operation returns `unsupported`.

Update the UI after the host confirms the result. Store the recurrence rule in your app. The host reports delivery.

**System notifications**

Pass an active service worker registration to `new MetroBrowserNotifications(registration)`.

1. Call `requestPermission()` from a button handler.
2. Call `publish({ id, title, destination, expiresAt? })` with a destination URL in the service worker's scope.
3. In the `notificationclick` handler, call `readMetroNotificationActivation(event.notification, registration.scope)` to read the destination.

Use `dismiss(id)` to close a notification and `pruneExpired()` to close expired notifications. Your app supplies the service worker handler, opens windows, and checks that the destination data is current. [Notification activation log](../examples/notifications/index.html)

Call `publishMetroAppBadge(unreadCount)` to update the installed web app's badge through the browser Badging API. Pass a positive integer from your app's data or zero to clear the badge. The operation returns `applied`, `declined`, or `unsupported`.

## Back and keyboard commands

Import `MetroBackScope` and `MetroKeyboardScope` from `relict-metro-ui/input-scope` or the browser module.

**Back**

Connect your Back button, system events, and router to `MetroBackScope`. Concurrent `requestBack()` calls share the result of one action.

- Register a layer with `enterLayer(dismiss, active?)`. Call the returned function to unregister it if it closes on its own.
- Back first asks the most recently registered active layer to close. Returning `false` from its dismiss handler keeps the layer open and blocks Back.
- If no layer is active, Back checks `keyboard`, `mode`, `navigation`, and `host` in order. Return `handled` or `blocked` to stop. Return `pass` to continue.

**Keyboard shortcuts**

`MetroKeyboardScope` listens for keyboard events within the element you supply. Return the current commands from `commands()`. Each command has an `id` and `run(event)`. Use `disabled`, `keys`, and `accessKey` to control availability, shortcuts, and access keys.

- Set `allowInEditable` to enable a command's shortcuts in editable fields.
- Use `active()` to control when a scope applies. Set `exclusive` to keep a nested scope's keyboard events from reaching outer MetroKeyboardScope handlers.
- Press and release left Alt alone to show access key hints. The `renderTips` callback receives the hints and then an empty array when they close.
- Call `dispose()` when you remove the scope.

[Editor commands, Back, and drafts](../examples/editor/index.html)

### On-screen keyboard and viewport

Import `MetroFormViewport` from `relict-metro-ui/form-viewport`. Read `snapshot` or listen for `change` to get the `layout`, `visible`, and `usable` rectangles and the `scale` factor. Rectangles use CSS pixels relative to the layout viewport.

- `visible` follows VisualViewport.
- `usable` excludes any overlap at the bottom that VirtualKeyboard reports.
- `keyboard` is `null` if the browser supplies no keyboard geometry.

Use `viewport.handleBack() ? 'handled' : 'pass'` in the `keyboard` step of MetroBackScope. Read `canHandleBack` to check whether the viewport can request that the keyboard close.

Native `hide()` depends on browser support, prior user interaction, and `virtualkeyboardpolicy="manual"` on the active field. A change in geometry confirms that the keyboard closed. Call `dispose()` when you stop tracking the viewport. [Editor with a visible save command](../examples/keyboard/index.html)

## Motion effects

```html
<metro-navigation-transition transition="turnstile-feather">
  <metro-frame value="list">
    <metro-page value="list" label="Records"><p data-metro-feather>Recent records</p></metro-page>
    <metro-page value="detail" label="Details"><p data-metro-feather>Record description</p></metro-page>
  </metro-frame>
</metro-navigation-transition>
```

- `metro-navigation-transition` runs when Frame accepts a navigation request. Set `transition="turnstile"`, `"turnstile-feather"`, `"slide"`, `"fade"`, `"connected"`, or `"none"`. Use `play(target, direction?, phase?)` and `cancel()` for manual control. If you use individual imports, import both Frame and the transition module.
- For `metro-slide-in-effect`, set `from="start|end|top|bottom"` and specify `distance` in CSS pixels.
- `metro-turnstile-feather-effect` animates direct children or elements marked with `data-metro-feather` in sequence. Set `direction`, `phase`, and `stagger` to control the sequence. Both effects support `play()`, `cancel()`, `duration`, and `autoplay`. Set `event` to the name of a bubbling event that starts the effect.
- `metro-tilt-effect` responds to pointer and keyboard presses on buttons and links. Mark other interactive targets with `data-metro-tilt`. Use `data-metro-no-tilt` to exclude an area.

All effects respect `prefers-reduced-motion`. The `hidden` attribute cancels a running effect. Tilt also resets if you remove, hide, or disable the target during a press.

[Imports, Pivot, CommandBar, and Tile](../README.md#public-api) · [Settings example](../examples/controls/index.html)

To animate a card into its detail view, give both elements the same key and pass it to the transition. You can update `connectedKey` before `frame.navigate()` or `frame.back()`. The component measures the source before the page changes and animates the matching target into view.

If the card is hidden, removed, or outside its scroll region, the page uses the standard entrance effect. With reduced motion, the transition finishes immediately. [Gallery example](../examples/photos/)

```html
<metro-navigation-transition transition="connected" connected-key="coast">
  <metro-frame id="gallery" value="list">
    <metro-page value="list"><button data-metro-connected="coast">Lighthouse</button></metro-page>
    <metro-page value="photo" label="Details"><h2 data-metro-connected="coast">Lighthouse</h2></metro-page>
  </metro-frame>
</metro-navigation-transition>
<script type="module">
  const frame = document.querySelector('#gallery');
  frame.querySelector('button').onclick = () => frame.navigate('photo');
</script>
```
