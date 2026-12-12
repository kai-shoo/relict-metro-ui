const motionAttributes = {
  disabled: ['boolean', 'When present, stops the effect and prevents new animations.'],
  hidden: ['boolean', 'When present, hides the content and cancels the effect.'],
} as const;

const entranceAttributes = {
  ...motionAttributes,
  autoplay: ['boolean', 'When present, plays the effect on the first update. Setting it to true also starts playback.'],
  event: ['string', 'Name of a bubbling event that starts the effect. Leave unset for no event trigger.', 'eventName'],
} as const;

const cancel = 'Stops the current animation and removes its visual changes.';
const effectMethods = {
  'play()': 'Restarts the effect. The promise resolves to true on completion or false if skipped or canceled.',
  'cancel()': cancel,
} as const;

export default {
  'flip-view': {
    html: `<metro-flip-view label="Workshop schedule" value="morning">
  <p data-value="morning">10 am · Sketch the layout</p>
  <p data-value="afternoon">2 pm · Test the prototype</p>
</metro-flip-view>`,
    attributes: {
      value: ['string', 'Current slide key. Defaults to the first available slide. Set it to switch slides silently.'],
      label: ['string', 'Names the carousel. Defaults to `Items`.'],
      'previous-label': ['string', 'Names the back button. Defaults to `Previous item`.', 'previousLabel'],
      'next-label': ['string', 'Names the forward button. Defaults to `Next item`.', 'nextLabel'],
      'position-label': ['string', 'Template for slide names and the position message. Defaults to `{current} of {total}`.', 'positionLabel'],
      'carousel-description': ['string', 'Accessible role description for the set. Defaults to `carousel`.', 'carouselDescription'],
      'slide-description': ['string', 'Accessible role description for each item. Defaults to `slide`.', 'slideDescription'],
      'swipe-disabled': ['boolean', 'When present, disables swipes. Buttons and keyboard controls still work.', 'swipeDisabled'],
    },
    methods: { 'focus(options?)': 'Moves focus to the slide viewport.' },
    events: {
      'metro-change': 'After a user changes slides, `detail.value` contains the new slide key.',
    },
    slots: {
      default: 'Use one direct child per slide. Give each a unique, nonempty `data-value`. Hidden children are skipped.',
      empty: 'Content to show when no slides are available.',
    },
    parts: ['container', 'viewport', 'track', 'slide', 'controls', 'previous', 'next', 'status'],
  },
  'pips-pager': {
    html: `<output id="step">Choose a date</output>
<metro-pips-pager count="3" label="Booking steps"></metro-pips-pager>`,
    script: `const steps = ['Choose a date', 'Add guests', 'Review booking'];
document.querySelector('metro-pips-pager').addEventListener('metro-page-change', ({ detail }) => {
  document.querySelector('#step').value = steps[detail.page - 1];
});`,
    attributes: {
      count: ['number', 'Total number of pages. Defaults to 0.'],
      page: ['number', 'Current page, starting at 1. Defaults to 1 when pages exist. An empty set uses 0.'],
      'max-visible': ['number', 'Maximum number of page buttons. Defaults to 7. Values stay between 3 and 15.', 'maxVisible'],
      label: ['string', 'Names the navigation region. Defaults to `Pages`.'],
      'position-label': ['string', 'Template for button names and announcements. Defaults to `Page {current} of {total}`.', 'positionLabel'],
    },
    methods: { 'focus(options?)': 'Focuses the current page button or the navigation region if the set is empty.' },
    events: {
      'metro-page-change': 'When the user changes pages, `detail.page` contains the new page number, starting at 1.',
    },
    parts: ['navigation', 'nav', 'button', 'pip', 'overflow'],
  },
  'semantic-zoom': {
    html: `<metro-semantic-zoom overview-label="Choose a day">
  <div slot="detail" style="height: 5rem; overflow: auto">
    <div data-metro-key="sat" style="min-height: 5rem">Saturday · Pottery</div>
    <div data-metro-key="sun" style="min-height: 5rem">Sunday · Painting</div>
  </div>
</metro-semantic-zoom>`,
    script: `document.querySelector('metro-semantic-zoom').groups = [
  { value: 'sat', label: 'Saturday' },
  { value: 'sun', label: 'Sunday' }
];`,
    attributes: {
      view: ['detail | overview', 'Current view. Defaults to `detail`.'],
      value: ['string', 'Current group key. Starts empty. Use `zoomToGroup(value)` to move to a group.'],
      'overview-label': ['string', 'Names the overview and its opener. Defaults to `Groups`.', 'overviewLabel'],
      'detail-label': ['string', 'Text for the return button. Defaults to `Back to details`.', 'detailLabel'],
    },
    properties: {
      groups: ['readonly MetroZoomGroup[]', 'Give each group a unique `value` and a `label`. Set `anchor` if the row key differs from `value`. Set `disabled` to prevent selection.'],
    },
    methods: {
      'showOverview()': 'Saves the detail position. Returns true if the overview opens with an available group.',
      'showDetail()': 'Returns to the saved position when possible. The promise resolves to true if the view changed to detail.',
      'zoomToGroup(value)': 'Shows the group in detail. The promise resolves to false if the jump fails or is interrupted, otherwise true.',
    },
    events: {
      'metro-zoom-change': 'After a user switches views or selects a group, `detail.view` and `detail.value` report the view and group key.',
    },
    slots: {
      detail: 'Put the scroll region first. Mark group anchors with `data-metro-key`.',
      default: 'Fallback detail content when the `detail` slot is empty.',
      overview: 'Custom group controls. Set `data-metro-group` on each control to its group key.',
    },
    parts: ['toggle', 'detail', 'overview', 'groups', 'group'],
  },
  'annotated-scroll-bar': {
    html: `<div style="display: flex; gap: 1rem">
  <div id="hours" tabindex="0" style="height: 8rem; overflow: auto">
    <div data-metro-key="week" style="min-height: 8rem">Weekdays · 9 am to 6 pm</div>
    <div data-metro-key="weekend" style="min-height: 8rem">Weekends · 10 am to 4 pm</div>
  </div>
  <metro-annotated-scroll-bar for="hours" label="Opening hours"
    style="--metro-annotation-height: 8rem"></metro-annotated-scroll-bar>
</div>`,
    script: `document.querySelector('metro-annotated-scroll-bar').annotations = [
  { value: 'week', label: 'Weekdays' },
  { value: 'weekend', label: 'Weekends' }
];`,
    attributes: {
      for: ['string', 'ID of the scroll region in the same document or shadow root.', 'htmlFor'],
      label: ['string', 'Names the navigation region. Defaults to `Scroll annotations`.'],
      'scroll-label': ['string', 'Names the slider. Defaults to `Scroll position`.', 'scrollLabel'],
    },
    properties: {
      target: ['HTMLElement | null', 'Scroll region. Takes precedence over `for` until you set it to null.'],
      annotations: ['readonly MetroScrollAnnotation[]', 'Give each marker a unique `value` and a `label`. Set `anchor` if the row’s `data-metro-key` differs from `value`. Use `disabled` to block selection.'],
      value: ['string', 'Read-only. Current marker key or an empty string if no marker is current.'],
    },
    methods: {
      'scrollToAnnotation(value)': 'Returns true if the region scrolls to the marker. Returns false if the target, marker or anchor is unavailable.',
    },
    events: {
      'metro-annotation-change': 'After a user selects a marker, `detail.value` gives its key and `detail.anchor` gives the row key.',
    },
    parts: ['bar', 'rail', 'scrollbar', 'tick', 'annotations', 'annotation'],
  },
  'refresh-container': {
    html: `<metro-refresh-container label="Window size" style="--metro-refresh-height: 5rem">
  <p>Resize the window, then refresh.</p>
</metro-refresh-container>`,
    script: `const panel = document.querySelector('metro-refresh-container');
panel.addEventListener('metro-refresh', () => {
  panel.querySelector('p').textContent = window.innerWidth + ' × ' + window.innerHeight + ' px';
  panel.status = 'Size updated';
});`,
    attributes: {
      refreshing: ['boolean', 'When present, shows progress and blocks new requests. Set it while an update runs and clear it when done.'],
      disabled: ['boolean', 'When present, prevents all refresh requests.'],
      label: ['string', 'Gives the scroll region an accessible name.'],
      'refresh-label': ['string', 'Button text. Defaults to `Refresh`.', 'refreshLabel'],
      'refreshing-label': ['string', 'Progress message. Defaults to `Refreshing`.', 'refreshingLabel'],
      'pull-label': ['string', 'Hint before the pull reaches the threshold. Defaults to `Pull to refresh`.', 'pullLabel'],
      'release-label': ['string', 'Hint at the threshold. Defaults to `Release to refresh`.', 'releaseLabel'],
      status: ['string', 'Message to announce when no refresh is in progress. Starts empty.'],
      threshold: ['number', 'Pull distance in CSS pixels required to refresh on release. Defaults to 64.'],
    },
    properties: {
      scrollViewport: ['HTMLElement | null', 'Read-only. The internal scroll region, or null before it renders.'],
    },
    methods: {
      'requestRefresh()': 'Returns true if it emits a request. Returns false if disabled, refreshing or already processing a request.',
      'getAnchor()': 'Returns the first visible keyed row’s `key`, `offset` and vertical `axis` as a `MetroScrollAnchor`, or null if none is visible.',
      'restoreAnchor(anchor)': 'Restores the saved row offset. Returns false for an invalid anchor or unavailable row, otherwise true.',
    },
    events: {
      'metro-refresh': 'A refresh request sets `detail.source` to `pull`, `button` or `programmatic`. Handle the update in your app.',
    },
    slots: { default: 'Scrollable content. Give rows a stable `data-metro-key` to preserve their position.' },
    parts: ['controls', 'trigger', 'status', 'body', 'indicator', 'viewport'],
  },
  'swipe-control': {
    html: `<metro-swipe-control value="concert" actions-label="Ticket actions">
  Concert ticket · <output>Unused</output>
</metro-swipe-control>`,
    script: `const ticket = document.querySelector('metro-swipe-control');
ticket.actions = [
  { id: 'check-in', label: 'Check in', side: 'end' },
  { id: 'undo', label: 'Undo', side: 'start' }
];
ticket.addEventListener('metro-swipe-action', ({ detail }) => {
  ticket.querySelector('output').value = detail.id === 'check-in' ? 'Checked in' : 'Unused';
});`,
    attributes: {
      value: ['string', 'Row key to include with each action. Changing it closes the actions.'],
      mode: ['reveal | execute', 'Defaults to `reveal`. In `execute` mode, release past the threshold to run the first enabled action on that side.'],
      'open-side': ['start | end | ""', 'Side with visible actions. An empty string closes both sides and is the default.', 'openSide'],
      'actions-label': ['string', 'Names the menu and its button. Defaults to `Actions`.', 'actionsLabel'],
      busy: ['boolean', 'When present, marks the row as busy and blocks actions.'],
      disabled: ['boolean', 'When present, prevents swipes and action selection.'],
    },
    properties: {
      actions: ['readonly MetroSwipeAction[]', 'Set a unique `id` and a `label` per action. The `side` is `start` or `end` (default). Optional flags are `disabled` and `destructive`.'],
    },
    methods: {
      'showActions(side)': 'Reveals the requested side. Returns false if the row is disabled, busy or has no enabled action there, otherwise true.',
      'closeActions(restoreFocus?)': 'Hides both sides. By default, moves focus from a revealed action to the menu button. Pass false to skip this step.',
    },
    events: {
      'metro-swipe-action': 'When the user invokes an action, `detail.value` identifies the row, `detail.id` the action and `detail.side` its side.',
    },
    slots: { default: 'Row content that moves to reveal the actions.' },
    parts: ['viewport', 'start', 'end', 'action', 'content', 'trigger'],
  },
  'navigation-transition': {
    html: `<metro-navigation-transition transition="fade">
  <metro-frame value="question">
    <metro-page value="question" label="Question">
      <p>What is the capital of Finland?</p>
      <button type="button" id="reveal">Show answer</button>
    </metro-page>
    <metro-page value="answer" label="Answer">
      <p>Helsinki</p>
      <button type="button" id="retry">Try again</button>
    </metro-page>
  </metro-frame>
</metro-navigation-transition>`,
    script: `const quiz = document.querySelector('metro-frame');
quiz.querySelector('#reveal').onclick = () => quiz.navigate('answer');
quiz.querySelector('#retry').onclick = () => quiz.back();`,
    attributes: {
      transition: ['turnstile | turnstile-feather | slide | fade | connected | none', 'Selects the page effect. Defaults to `turnstile`.'],
      duration: ['number', 'Override the animation time in milliseconds. Defaults vary by effect and phase.'],
      'connected-key': ['string', 'For `connected`, match the `data-metro-connected` value on elements in both pages before navigation.', 'connectedKey'],
      ...motionAttributes,
    },
    methods: {
      'play(target, direction?, phase?)': 'Animates an element. Direction is `forward` (default), `back` or `replace`. Phase is `enter` (default) or `exit`. The promise resolves to true on completion or false if skipped or canceled.',
      'cancel()': cancel,
    },
    slots: { default: 'Wrap a `metro-frame` here to animate the incoming page after navigation.' },
  },
  'slide-in-effect': {
    html: `<metro-slide-in-effect from="bottom" distance="24" autoplay>
  <p>Your boarding pass is ready.</p>
</metro-slide-in-effect>`,
    attributes: {
      from: ['start | end | top | bottom', 'Edge to slide from. Defaults to `end`. The horizontal edges follow text direction.'],
      distance: ['number', 'Starting offset in CSS pixels. Defaults to 50.'],
      duration: ['number', 'Total time in milliseconds, including the initial pause. Defaults to 1050.'],
      ...entranceAttributes,
    },
    methods: effectMethods,
    slots: { default: 'Direct child elements slide into place together.' },
  },
  'turnstile-feather-effect': {
    html: `<metro-turnstile-feather-effect stagger="90" autoplay>
  <ol>
    <li data-metro-feather>Grind the beans</li>
    <li data-metro-feather>Add hot water</li>
    <li data-metro-feather>Steep for four minutes</li>
  </ol>
</metro-turnstile-feather-effect>`,
    attributes: {
      direction: ['forward | back', 'Sets the direction of rotation. Defaults to `forward`.'],
      phase: ['enter | exit', 'Rotates items into or out of view. Defaults to `enter`.'],
      stagger: ['number', 'Delay between item starts in milliseconds. Defaults to 40 for forward entry or back exit and 50 otherwise.'],
      duration: ['number', 'Time per item in milliseconds. Defaults to 350 for entry and 250 for exit.'],
      ...entranceAttributes,
    },
    methods: effectMethods,
    slots: { default: 'Mark items with `data-metro-feather`. Without markers, direct child elements rotate in sequence.' },
  },
  'tilt-effect': {
    html: `<metro-tilt-effect>
  <button type="button" popovertarget="hours">View hours</button>
</metro-tilt-effect>
<p id="hours" popover>Open daily from 9 am to 5 pm.</p>`,
    attributes: {
      duration: ['number', 'Return time in milliseconds after the release delay. Defaults to 100.'],
      ...motionAttributes,
    },
    properties: {
      pressed: ['boolean', 'Read-only. True while the effect tracks an active press.'],
    },
    methods: { 'cancel()': 'Clears the press and stops any return animation immediately.' },
    slots: { default: 'Wrap buttons or links. Add `data-metro-tilt` to include another target or `data-metro-no-tilt` to exclude an area.' },
  },
} as const;
