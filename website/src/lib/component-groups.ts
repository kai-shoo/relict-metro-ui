import { tags } from './content';

// Keep related controls next to one another, even when they have different API sections.
export const componentGroups = [
  {
    label: 'Controls', title: 'Common controls',
    names: [
      'button', 'toggle-switch', 'checkbox', 'slider', 'text-box', 'combo-box', 'radio', 'rating',
    ],
  },
  {
    label: 'Navigation', title: 'Tiles and navigation',
    names: [
      'tile', 'tile-board', 'live-tile', 'pivot', 'panorama', 'hub', 'hub-section', 'hub-tile', 'pivot-item',
      'lockable-pivot', 'selector-bar', 'navigation-view', 'breadcrumb-bar', 'tab-view', 'tab-view-item', 'frame', 'page',
    ],
  },
  {
    label: 'Forms', title: 'Forms and pickers',
    names: [
      'radio-group', 'auto-suggest-box', 'number-box', 'password-box', 'rich-edit-box', 'speech-text-box', 'list-picker', 'option',
      'date-picker', 'time-picker', 'calendar-date-picker', 'calendar-view', 'recurring-days-picker', 'color-picker', 'file-picker',
    ],
  },
  {
    label: 'Commands', title: 'Buttons and commands',
    names: [
      'toggle-button', 'repeat-button', 'drop-down-button', 'split-button', 'hyperlink', 'share-button', 'command-bar', 'command-bar-flyout',
      'app-bar-button', 'app-bar-toggle-button', 'app-bar-separator', 'context-menu',
    ],
  },
  {
    label: 'Feedback', title: 'Dialogs and feedback',
    names: [
      'dialog', 'flyout', 'menu-flyout', 'popup', 'tooltip', 'teaching-tip', 'toast', 'reminder',
      'info-badge', 'info-bar', 'progress-bar', 'progress-ring', 'notification-center', 'transfer-control', 'status-bar', 'title-bar',
    ],
  },
  {
    label: 'Data', title: 'Lists and data',
    names: [
      'list-view', 'list-item', 'list-box', 'list-details', 'list-group', 'long-list-selector', 'grid-view', 'items-view',
      'items-repeater', 'tree-view', 'tree-item', 'reorder-list', 'table-view', 'chart', 'collection-transfer', 'cross-slide',
    ],
  },
  {
    label: 'Layout', title: 'Layout and text',
    names: [
      'grid', 'stack-panel', 'wrap-panel', 'canvas', 'border', 'shape', 'content-control', 'content-presenter',
      'text-block', 'rich-text-block', 'label', 'expander', 'split-view', 'two-pane-view', 'scroll-viewer',
    ],
  },
  {
    label: 'Media', title: 'Media and graphics',
    names: [
      'icon', 'animated-icon', 'person-picture', 'media-player', 'image', 'image-brush', 'multi-scale-image', 'camera-capture',
      'ink-canvas', 'map-view', 'web-view',
    ],
  },
  {
    label: 'Motion', title: 'Gestures and motion',
    names: [
      'flip-view', 'pips-pager', 'semantic-zoom', 'annotated-scroll-bar', 'refresh-container', 'swipe-control',
      'navigation-transition', 'slide-in-effect', 'turnstile-feather-effect', 'tilt-effect',
    ],
  },
] as const;

export type ComponentName = typeof componentGroups[number]['names'][number];

const listed = componentGroups.flatMap(group => group.names.map(name => `metro-${name}`)).sort();
if (listed.length !== tags.length || listed.some((tag, index) => tag !== tags[index])) {
  throw new Error('The component directory must list each registered tag exactly once.');
}
