// The standalone catalog and guide previews use the same release stylesheet.
// Include just the relevant rules when a reader copies a complete example.
const space = 'var(--metro-space, .75rem)';
const rules = new Map([
  // The pinned release sizes the menu to its longest command.
  ['metro-context-menu', `#demo metro-context-menu::part(item) { padding-inline: min(1.5625rem, 5.25vi); }`],
  ['metro-cross-slide', `#demo metro-cross-slide::part(content) {
  padding-inline: ${space};
  align-content: center;
  overflow-wrap: anywhere;
}`],
  ['metro-swipe-control', `#demo metro-swipe-control::part(content) { padding-inline-start: ${space}; }`],
  // Keep the sticky caption at the width of the scroll viewport.
  ['metro-table-view', `#demo metro-table-view::part(caption) {
  padding-block-start: ${space};
  text-indent: ${space};
}`],
  ['metro-chart', `#demo metro-chart::part(title) { padding: ${space} ${space} 0; }
#demo metro-chart::part(data-toggle) { padding-inline: ${space}; }`],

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
