// Shiki sees the fence metadata but not the Markdown file path.
export function markFlowDiagram() {
  return (tree, file) => {
    if (!file.path?.endsWith('/docs/flows.md')) return;
    const fence = tree.children.find(node => node.type === 'code' && node.lang === 'mermaid');
    if (fence && !fence.meta) fence.meta = 'navigation-flow';
  };
}

export function flowDiagram(source, block, element) {
  // This layout fits one entry and two branches with return paths.
  // Leave the original code block visible if the diagram changes shape.
  const [heading, ...lines] = source.split('\n');
  if (heading !== 'flowchart LR' || lines.length !== 9) return block;
  const nodes = new Map();
  const edges = new Map();
  for (const line of lines) {
    const match = line.match(/^\s*(\w+)(?:\["([^"]+)"\])? -->(?:\|([^|]+)\|)? (\w+)(?:\["([^"]+)"\])?$/);
    if (!match) return block;
    const [, from, start, action, to, end] = match;
    if (start) nodes.set(from, start);
    if (end) nodes.set(to, end);
    const opensPage = from === 'Frame' && (to === 'Hub' || to === 'Details');
    if (!action && !opensPage) return block;
    edges.set(`${from}-${to}`, action ?? 'open page');
  }
  const transitions = [];
  function arrow(from, to, direction) {
    const action = edges.get(`${from}-${to}`);
    if (!action || !nodes.has(from) || !nodes.has(to)) return;
    transitions.push(element('li', {}, `${nodes.get(from)} to ${nodes.get(to)} (${action}).`));
    return element('span', {}, element('b', {}, direction), action);
  }
  const node = id => element('div', { className: 'flow-node' }, nodes.get(id));
  const arrows = (from, to) => element('div', { className: 'flow-actions' },
    arrow(from, to, '↓'),
    arrow(to, from, '↑'),
  );
  const chart = element('div', { className: 'flow-chart', ariaHidden: 'true' },
    node('Start'),
    element('div', { className: 'flow-actions' }, arrow('Start', 'Frame', '↓')),
    node('Frame'),
    arrows('Frame', 'Hub'), arrows('Frame', 'Details'),
    node('Hub'), node('Details'),
    arrows('Hub', 'Position'), arrows('Details', 'Overlay'),
    node('Position'), node('Overlay'),
  );
  if (transitions.length !== lines.length) return block;
  return element('figure', { className: 'flow-diagram' },
    element('figcaption', {}, 'Navigation and Back'),
    chart,
    element('ul', { className: 'sr-only', dataPagefindIgnore: '' }, ...transitions),
    element('details', { dataPagefindIgnore: '' }, element('summary', {}, 'Mermaid source'), block),
  );
}
