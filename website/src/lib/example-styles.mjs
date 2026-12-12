// The standalone catalog and guide previews use the same release stylesheet.
// Include just the relevant rules when a reader copies a complete example.
const space = 'var(--metro-space, .75rem)';
const rules = new Map([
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
