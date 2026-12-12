const icon = {
  attributes: {
    name: ['string', 'Built-in icon name from `metroIconNames`, such as `mail` or `check`.'],
    label: ['string', 'Accessible name. Omit it to hide a decorative icon from screen readers.'],
  },
  slots: { default: 'Custom glyph when `name` is empty or unknown.' },
  parts: ['glyph', 'icon'],
} as const;

const fit = 'contain | cover | fill | none | scale-down';
const zoomLabels = {
  'zoom-in-label': ['string', 'Accessible name for the plus button. Defaults to `Zoom in`.', 'zoomInLabel'],
  'zoom-out-label': ['string', 'Accessible name for the minus button. Defaults to `Zoom out`.', 'zoomOutLabel'],
} as const;

export default {
  icon: {
    html: `<metro-icon name="alarm" label="Alarm set"></metro-icon>`,
    ...icon,
  },

  'animated-icon': {
    html: `<button type="button" id="favorite" aria-pressed="false">
  <metro-animated-icon name="add-favorite"></metro-animated-icon>
  Favorite
</button>`,
    script: `const button = document.querySelector('#favorite');
const icon = button.querySelector('metro-animated-icon');
button.addEventListener('click', () => {
  const active = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(active));
  icon.name = active ? 'favorite' : 'add-favorite';
});`,
    ...icon,
    attributes: {
      ...icon.attributes,
      duration: ['number', 'Transition time in milliseconds when `name` changes. Defaults to 180. Set to 0 to skip the animation.'],
      hidden: ['boolean', 'When present, hides the icon and cancels the transition.'],
    },
  },

  'person-picture': {
    html: `<metro-person-picture name="Maya Chen">
  <metro-icon slot="badge" name="check" label="Verified"></metro-icon>
</metro-person-picture>`,
    attributes: {
      name: ['string', 'Full name. The first and last words supply the initials.'],
      label: ['string', 'Accessible name. Defaults to `name`. Omit both for a decorative picture.'],
      initials: ['string', 'Text to use instead of the initials from `name`.'],
      src: ['string', 'Portrait URL. Initials or a person icon appear until the image loads.'],
      locale: ['string', 'Language tag for extracting and capitalizing initials. Defaults to the browser locale.'],
    },
    slots: { badge: 'Status marker at the bottom of the circle on the inline end.' },
    parts: ['surface', 'image', 'initials', 'fallback'],
  },

  'media-player': {
    html: `<label>Choose a recording <input id="recording" type="file" accept="audio/*"></label>
<metro-media-player kind="audio" label="Local recording"></metro-media-player>`,
    script: `const player = document.querySelector('metro-media-player');
document.querySelector('#recording').addEventListener('change', event => {
  const file = event.target.files[0];
  if (player.src) URL.revokeObjectURL(player.src);
  player.src = file ? URL.createObjectURL(file) : '';
});`,
    attributes: {
      src: ['string', 'Media URL. Leave empty to use `sources`.'],
      kind: ['video | audio', 'Type of player. Defaults to `video`.'],
      label: ['string', 'Accessible name for the player. Defaults to `Media player`.'],
      poster: ['string', 'Image URL to show before video playback.'],
      autoplay: ['boolean', 'When present, requests automatic playback. The browser can block it.'],
      loop: ['boolean', 'When present, restarts playback at the end.'],
      muted: ['boolean', 'When present, silences playback. The property tracks the current mute state.'],
      preload: ['none | metadata | auto', 'Hint for how much to load before playback. Defaults to `metadata`.'],
      'native-controls': ['boolean', 'When present, uses the browser controls in place of the Metro controls.', 'nativeControls'],
      'hide-controls': ['boolean', 'When present, hides both sets of controls. Supply your own playback controls.', 'hideControls'],
    },
    properties: {
      sources: ['readonly MetroMediaSource[]', 'Alternative files in order of preference. Each has a `src` and an optional MIME `type`.'],
      tracks: ['readonly MetroMediaTrack[]', 'Text tracks with `src` and `kind`. Optional fields are `language`, `label`, and `default`.'],
      labels: ['Partial<MetroMediaLabels>', 'Override control and status text, such as `play`, `pause`, `buffering`, and `error`.'],
      media: ['HTMLMediaElement | null', 'Native audio or video element after rendering. Read only.'],
      state: ['MetroMediaState', 'Read-only snapshot of `phase`, `playing`, `buffering`, `seeking`, `ended`, `muted`, `position`, `duration`, and `buffered` ranges. Times use seconds.'],
    },
    methods: {
      'play()': 'Start or resume playback. Return a promise that rejects if playback fails.',
      'pause()': 'Pause playback at the current position.',
      'seek(seconds)': 'Move to the nearest available time. Return `false` if the time is invalid or the media cannot seek.',
      'toggleFullscreen()': 'Enter or exit full screen. Return a promise that resolves to `true` on success or `false` if unavailable or blocked.',
    },
    events: {
      'metro-media-state': 'Fires on playback, loading, and position updates. Read the current `MetroMediaState` in `detail`.',
      'metro-media-error': 'Fires on failure. Read `detail.stage` (`source`, `play`, or `fullscreen`), `detail.message`, and the optional `detail.code`.',
    },
    parts: ['player', 'media', 'controls', 'play', 'seek', 'time', 'mute', 'fullscreen', 'status'],
  },

  image: {
    html: `<metro-image width="120" height="80" alt="Blue triangle"
  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 80'%3E%3Cpath fill='royalblue' d='M60 0L120 80H0Z'/%3E%3C/svg%3E">
  <span slot="fallback">Shape unavailable</span>
</metro-image>`,
    attributes: {
      src: ['string', 'Image URL. Supply `src`, `srcset`, or both.'],
      srcset: ['string', 'Comma-separated image URLs with width or pixel density descriptors.'],
      sizes: ['string', 'Display widths for the browser to use with width descriptors in `srcset`.'],
      alt: ['string', 'Text alternative and default fallback. Leave empty for a decorative image.'],
      width: ['number', 'Positive width in pixels for the image and fallback. Defaults to automatic sizing.'],
      height: ['number', 'Positive height in pixels for the image and fallback. Defaults to automatic sizing.'],
      loading: ['eager | lazy', 'When to load the image. Defaults to `eager`.'],
      fit: [fit, 'How the image fits its box. Defaults to `contain`.'],
    },
    properties: {
      image: ['HTMLImageElement | null', 'Native image element, or `null` when no image is rendered. Read only.'],
    },
    events: {
      'metro-image-load': 'Fires when the image loads. Read the chosen URL in `detail.src` and the natural dimensions in `detail.width` and `detail.height`.',
      'metro-image-error': 'Fires when loading fails. Read the failed URL in `detail.src`.',
    },
    slots: { fallback: 'Content to show instead of the alternative text when the source is missing or fails to load.' },
    parts: ['image', 'fallback'],
  },

  'image-brush': {
    html: `<metro-image-brush fit="fill"
  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='60'%3E%3Cpath fill='teal' d='M150 60L200 0V60Z'/%3E%3C/svg%3E">
  <div style="padding: 1rem">Design notes</div>
</metro-image-brush>`,
    attributes: {
      src: ['string', 'URL of the decorative background image.'],
      fit: [fit, 'How the background fits the surface. Defaults to `cover`.'],
    },
    slots: { default: 'Foreground content. Its height determines the default height of the surface.' },
    parts: ['surface', 'brush', 'content'],
  },

  'multi-scale-image': {
    html: `<label>Inspect a photo <input type="file" id="photo" accept="image/*"></label>
<metro-multi-scale-image alt="Selected photo" max-zoom="8"></metro-multi-scale-image>`,
    script: `const viewer = document.querySelector('metro-multi-scale-image');
document.querySelector('#photo').addEventListener('change', event => {
  const file = event.target.files[0];
  if (viewer.src) URL.revokeObjectURL(viewer.src);
  viewer.src = file ? URL.createObjectURL(file) : '';
  viewer.zoom = 1;
});`,
    attributes: {
      src: ['string', 'URL of the image to inspect.'],
      alt: ['string', 'Text alternative for the image.'],
      label: ['string', 'Accessible name for the viewing area. Defaults to `Image viewer`.'],
      zoom: ['number', 'Current magnification. Starts at 1. The displayed scale stays between 1 and `maxZoom`.'],
      'max-zoom': ['number', 'Maximum magnification. Defaults to 4. The minimum is 1.', 'maxZoom'],
      ...zoomLabels,
      'reset-label': ['string', 'Accessible name for the reset button. Defaults to `Reset zoom`.', 'resetLabel'],
    },
    properties: {
      view: ['MetroImageView', 'Read or set `{ zoom, x, y }`. Pan offsets range from -1 to 1, with 0 at the center. Setting the view cancels any gesture.'],
    },
    events: {
      'metro-image-view-change': 'Fires when the user commits a zoom or pan. Read `detail.zoom`, `detail.x`, and `detail.y`. Setting `view` or `zoom` does not fire it.',
    },
    parts: ['viewport', 'surface', 'image', 'fallback', 'controls', 'zoom-out', 'position', 'zoom-in', 'reset'],
  },

  'camera-capture': {
    html: `<metro-person-picture name="Alex Lee"></metro-person-picture>
<metro-camera-capture label="Profile photo" facing-mode="user"
  file-fallback></metro-camera-capture>`,
    script: `const portrait = document.querySelector('metro-person-picture');
document.querySelector('metro-camera-capture').addEventListener('metro-camera-capture', ({ detail }) => {
  if (portrait.src) URL.revokeObjectURL(portrait.src);
  portrait.src = URL.createObjectURL(detail.file);
});`,
    attributes: {
      label: ['string', 'Accessible name for the camera section. Defaults to `Camera`.'],
      'facing-mode': ['environment | user', 'Preferred camera direction. Defaults to `environment` for the rear camera.', 'facingMode'],
      'file-name': ['string', 'Output file name. By default, keeps an existing file name or uses `photo` with the image extension.', 'fileName'],
      'context-key': ['string', 'Identifies the destination in events. Changing it ends the current request.', 'contextKey'],
      direct: ['boolean', 'When present, accepts a camera photo immediately. Selected files still open in preview.'],
      'file-fallback': ['boolean', 'When present, lets the user choose an image file even if the camera is unavailable.', 'fileFallback'],
      disabled: ['boolean', 'When present, ends the current request and blocks new input.'],
    },
    properties: {
      cameraAdapter: ['MetroCameraAdapter | null | undefined', 'Supply `open({ facingMode, signal })` to return a promise for a camera session. Use `undefined` for browser capture or `null` to disable it.'],
      cameraAvailable: ['boolean', 'Read only. Indicates whether an adapter or secure browser camera API is available. Permission can still be denied.'],
      cameraState: ['idle | unavailable | starting | viewfinder | capturing | preview | error', 'Current camera phase. Read only.'],
      cameraLabels: ['object', 'Override labels by key, such as `start`, `capture`, `use`, `retake`, `cancel`, `file`, `preview`, and `viewfinder`.'],
      cameraMessages: ['object', 'Override status text by camera state, such as `unavailable` or `error`.'],
    },
    methods: {
      'start(event)': 'Pass a trusted user event to request camera access. Return `true` if the request starts. Check `cameraState` for the result.',
      'cancel()': 'Stop the active request, discard the preview, and release camera resources.',
    },
    events: {
      'metro-camera-capture': 'Fires on confirmation or direct capture. Read `detail.file`, `detail.source` (`camera` or `file`), `detail.requestId`, and `detail.contextKey`.',
      'metro-camera-cancel': 'Fires when the user or `cancel()` cancels a request or preview. Read `detail.requestId` and `detail.contextKey`.',
    },
    parts: ['surface', 'media', 'viewfinder', 'preview', 'status', 'actions', 'start', 'file', 'capture', 'use', 'retake', 'cancel'],
  },

  'ink-canvas': {
    html: `<metro-ink-canvas label="Signature" color="#174e92" stroke-width="2" draw-touch>
  <span slot="description">Sign with a pen, a mouse, or your finger.</span>
</metro-ink-canvas>`,
    attributes: {
      label: ['string', 'Accessible name for the drawing. Defaults to `Ink canvas`.'],
      tool: ['pen | eraser', 'Current tool. Starts with `pen`.'],
      color: ['string', 'Three-digit or six-digit hex color for new strokes. Defaults to `#0050ef`.'],
      'stroke-width': ['number', 'Pen width in pixels from 0.5 to 96. Defaults to 3.', 'strokeWidth'],
      'eraser-width': ['number', 'Eraser width in pixels from 0.5 to 96. Defaults to 24.', 'eraserWidth'],
      'draw-touch': ['boolean', 'When present, enables finger drawing. Pen and mouse input work by default.', 'drawTouch'],
      disabled: ['boolean', 'When present, disables the toolbar and prevents drawing, undo, clear, and removal.'],
      'tools-label': ['string', 'Accessible name for the tool group. Defaults to `Ink tools`.', 'toolsLabel'],
      'pen-label': ['string', 'Pen button text. Defaults to `Pen`.', 'penLabel'],
      'eraser-label': ['string', 'Eraser button text. Defaults to `Eraser`.', 'eraserLabel'],
      'touch-label': ['string', 'Touch toggle text. Defaults to `Draw with touch`.', 'touchLabel'],
      'undo-label': ['string', 'Undo button text. Defaults to `Undo`.', 'undoLabel'],
      'clear-label': ['string', 'Clear button text. Defaults to `Clear`.', 'clearLabel'],
    },
    properties: {
      strokes: ['readonly MetroInkStroke[]', 'Read a copy or replace the drawing. Each stroke has `tool`, `color`, `width`, and `points`. Each point has `x`, `y`, and optional `pressure` from 0 to 1.'],
    },
    methods: {
      'serialize()': 'Return a JSON string with `version` 1 and the completed strokes.',
      'restore(json)': 'Replace the drawing from saved JSON. Return `true` on success or `false` for invalid data.',
      'undo()': 'Remove the last stroke. Return `false` if disabled or empty.',
      'clear()': 'Remove all strokes. Return `false` if disabled or empty.',
      'removeStroke(index)': 'Remove one stroke by zero-based index. Return `false` if disabled or the index is invalid.',
    },
    events: {
      'metro-ink-change': 'Fires after an edit. Read `detail.strokes` and `detail.reason` (`draw`, `erase`, `undo`, `clear`, or `remove`). Restoring or assigning strokes does not fire it.',
    },
    slots: { description: 'Text description of the drawing or instructions for the user.' },
    parts: ['tools', 'pen', 'eraser', 'touch', 'undo', 'clear', 'surface', 'canvas', 'description', 'status'],
  },

  'map-view': {
    html: `<metro-map-view label="Meeting point" latitude="48.8584" longitude="2.2945"
  zoom="15" selected="tower"></metro-map-view>`,
    script: `document.querySelector('metro-map-view').markers = [{
  id: 'tower', label: 'Eiffel Tower', latitude: 48.8584, longitude: 2.2945,
  description: 'Meet at the south entrance at noon.',
}];`,
    attributes: {
      latitude: ['number', 'Center latitude in degrees. Starts at 0. The view limits it to about 85.05 degrees north or south.'],
      longitude: ['number', 'Center longitude in degrees. Starts at 0. The view wraps at 180 degrees.'],
      zoom: ['number', 'Zoom level. Starts at 2. The view rounds to an integer from 0 to 19.'],
      selected: ['string', 'Current marker ID. Starts empty. Select a marker to show its description.'],
      locatable: ['boolean', 'When present, shows a button that requests a location from your app.'],
      label: ['string', 'Accessible name for the map and tools. Defaults to `Map`.'],
      'places-label': ['string', 'Accessible name for the list of markers. Defaults to `Places`.', 'placesLabel'],
      ...zoomLabels,
      'locate-label': ['string', 'Location button text and default location label. Defaults to `My location`.', 'locateLabel'],
    },
    properties: {
      view: ['MetroMapViewport', 'Read or set the current `{ latitude, longitude, zoom }` together.'],
      bounds: ['MetroMapBounds', 'Visible limits in degrees as `north`, `south`, `west`, and `east`. Read only.'],
      markers: ['readonly MetroMapMarker[]', 'Give each place a unique `id`, a `label`, `latitude`, and `longitude`. Add an optional `description`.'],
      userLocation: ['MetroMapLocation | null', 'Supply `latitude` and `longitude` with an optional `label` and `accuracy` in meters. Set to `null` to hide.'],
      tileSource: ['MetroMapTileSource | undefined', 'Return a tile URL for each Web Mercator `{ x, y, z }`. Omit the function to show a coordinate grid.'],
    },
    methods: {
      'focus(options?)': 'Move focus to the map for keyboard navigation.',
      'focusSelectedMarker()': 'Focus the selected list entry. Fall back to the first entry or the map.',
    },
    events: {
      'metro-map-view-change': 'Fires after a user changes the view. Read `detail.view`, `detail.bounds`, and `detail.reason` (`pan` or `zoom`).',
      'metro-map-select': 'Fires when the user selects a different marker. Read `detail.id` and the marker copy in `detail.marker`.',
      'metro-map-locate': 'Fires when the user requests their location. No detail. Set `userLocation` to show the result.',
    },
    slots: {
      attribution: 'Credits for the map tile provider.',
      details: 'Content in place of the selected marker description.',
    },
    parts: ['tools', 'zoom-in', 'zoom-out', 'locate', 'viewport', 'tile', 'accuracy', 'location', 'pin', 'pin-mark', 'attribution', 'location-label', 'places', 'place', 'details'],
  },

  'web-view': {
    html: `<metro-web-view label="Opening hours"></metro-web-view>`,
    script: `const hours = new Blob(['Open every day from 9 am to 5 pm.'], { type: 'text/plain' });
document.querySelector('metro-web-view').src = URL.createObjectURL(hours);`,
    attributes: {
      src: ['string', 'Starting URL. Use HTTP, HTTPS, a blob URL, or `about:blank`. Changing it resets history.'],
      label: ['string', 'Frame title and navigation label. Defaults to `Document viewer`.'],
      sandbox: ['string', 'Space-separated iframe sandbox permissions. Defaults to `allow-same-origin`. An empty value applies all restrictions.'],
      allow: ['string', 'Permissions policy for the iframe. Omit to use the browser defaults.'],
      'history-enabled': ['boolean', 'When present, shows navigation buttons and tracks `navigate()` calls and links in accessible documents.', 'historyEnabled'],
      'load-timeout': ['number', 'Time in milliseconds before a load reports an error. Defaults to 15000. Set to 0 to disable the timer.', 'loadTimeout'],
      'back-label': ['string', 'Back button text. Defaults to `Back`.', 'backLabel'],
      'forward-label': ['string', 'Forward button text. Defaults to `Forward`.', 'forwardLabel'],
      'retry-label': ['string', 'Retry button text. Defaults to `Retry`.', 'retryLabel'],
      'error-label': ['string', 'Default error message. Defaults to `Document could not be opened`.', 'errorLabel'],
    },
    properties: {
      url: ['string', 'Current URL, or an empty string when no document is selected. Read only.'],
      state: ['empty | loading | ready | error', 'Current document state. Read only.'],
      canGoBack: ['boolean', 'True when history is enabled and a previous entry exists. Read only.'],
      canGoForward: ['boolean', 'True when history is enabled and a later entry exists. Read only.'],
      frame: ['HTMLIFrameElement | null', 'Current iframe, or `null` when no frame is rendered. Read only.'],
    },
    methods: {
      'navigate(address)': 'Open an address relative to the current URL or the host page. Return `true` for an accepted address, even before loading completes.',
      'back()': 'Go to the previous history entry. Return `false` if unavailable.',
      'forward()': 'Go to the next history entry. Return `false` if unavailable.',
      'reload()': 'Load the current URL again without adding a history entry. Return `false` if the URL is empty.',
      'reportError(message?)': 'Show an error and a retry button for the current URL. Omit the message to use `errorLabel`.',
    },
    events: {
      'metro-web-load': 'Fires when the frame loads. Read `detail.url` and `detail.documentAccessible` to check document access.',
      'metro-web-error': 'Fires on a timeout, frame error, or `reportError()`. Read `detail.url` and `detail.message`.',
    },
    slots: { empty: 'Content to show when the viewer has no URL.' },
    parts: ['navigation', 'back', 'forward', 'frame', 'status', 'retry'],
  },
} as const;
