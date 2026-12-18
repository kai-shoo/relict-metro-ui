// The standalone catalog and guide previews use the same release stylesheet.
// Include just the relevant rules when a reader copies a complete example.
const space = 'var(--metro-space, .75rem)';
const rules = new Map([
  ['metro-tile-board', `#demo:has(> metro-tile-board) { width: min(100%, 45rem); container-type: inline-size; }
#demo > metro-tile-board { --metro-tile-gap: 8px; }
#demo > metro-tile-board metro-tile { --metro-icon-size: clamp(1.25rem, 6vw, 2rem); }
#demo .tile-actions { display: flex; align-items: center; justify-content: center; gap: .75rem; margin-inline: 24px; }
#demo .tile-scale { flex: 1; min-inline-size: 0; font-size: .9rem; }
#demo .tile-scale output { margin-inline-start: .75rem; }
@container (width < 27rem) { #demo .tile-scale { display: none; } }`],
  // Reserve space for the largest tile so the size selector stays in place.
  ['metro-selector-bar', `#demo:has(> metro-selector-bar + :is(metro-tile, metro-live-tile)) {
  grid-template-rows: auto minmax(10.5rem, auto);
  place-items: center;
}
#demo > metro-selector-bar:has(+ :is(metro-tile, metro-live-tile)) { --metro-space: .375rem; }`],
  // Inset the sample text, leaving photos, navigation and window buttons alone.
  ['metro-tab-view', `#demo metro-tab-view p { margin: 0; padding: ${space}; }`],
  ['metro-page', `#demo metro-page { box-sizing: border-box; padding: ${space}; }`],
  ['metro-title-bar', `#demo metro-title-bar > span[slot="actions"] { padding-inline-end: ${space}; }`],
  ['metro-list-details', `#demo metro-list-details::part(list),
#demo metro-list-details > p { margin: 0; padding: ${space}; }`],
  ['metro-two-pane-view', `#demo metro-two-pane-view > :is(h3, p) { padding-inline: ${space}; }`],
  ['metro-split-view', `#demo metro-split-view::part(toggle) { margin: ${space} ${space} 0; }
#demo metro-split-view > :is(nav, p) { margin: 0; padding: ${space}; }`],
  ['metro-flip-view', `#demo metro-flip-view > p { margin: 0; padding: ${space} ${space} .375rem; }`],
]);

export function exampleStyles(tags = [...rules.keys()]) {
  return tags.map(tag => rules.get(tag)).filter(Boolean).join('\n');
}
