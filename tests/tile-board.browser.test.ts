import { afterEach, expect, it } from 'vitest';
import { commands, page, userEvent } from 'vitest/browser';
import '../src/tile-board.js';
import { arrangeTiles, height, packTiles, sizes, width, type MetroTileLayout } from '../src/tile-layout.js';

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const link = (name: string) => page.getByRole('link', { name, exact: true });
const button = (name: string) => page.getByRole('button', { name, exact: true });
const markup = `
  <metro-tile id="mail" label="Mail" href="#inbox">M</metro-tile>
  <metro-live-tile id="photos" label="Photos" href="#photos" sizes="small medium"></metro-live-tile>
  <metro-tile id="weather" size="wide" label="Weather" href="#today">Rain</metro-tile>`;

async function fixture(content = markup) {
  const board = document.createElement('metro-tile-board');
  board.style.width = '320px';
  board.style.setProperty('--metro-tile-gap', '8px');
  board.editable = true;
  board.folders = true;
  board.innerHTML = content;
  document.body.append(board);
  await board.updateComplete;
  await board.querySelector('metro-live-tile')?.updateComplete;
  return board;
}

afterEach(() => document.querySelectorAll('metro-tile-board').forEach(board => board.remove()));

it('keeps links until a hold, centers the two controls and cycles only supported sizes', async () => {
  const board = await fixture();
  const user = userEvent.setup();
  const activations: string[] = [];
  board.addEventListener('metro-tile-activate', e => {
    e.preventDefault();
    activations.push((e as CustomEvent).detail.id);
  });
  await expect.element(link('Mail')).toHaveAttribute('href', '#inbox');
  await link('Mail').click();
  expect(activations).toEqual(['mail']);
  await user.pointer({ target: link('Photos'), keys: '[MouseLeft>]' });
  try {
    await expect.poll(() => board.selectedId).toBe('photos');
    await expect.element(button('Unpin Photos')).toBeVisible();
  } finally {
    await user.pointer({ target: button('Move Photos'), keys: '[/MouseLeft]' });
  }
  expect(activations).toEqual(['mail']);
  await wait(240);
  const rect = board.querySelector('#photos')!.getBoundingClientRect();
  for (const [label, y] of [['Unpin Photos', rect.top], ['Resize Photos to small', rect.bottom]] as const) {
    const control = button(label).element().getBoundingClientRect();
    expect(control.left + control.width / 2).toBeCloseTo(rect.right, 0);
    expect(control.top + control.height / 2).toBeCloseTo(y, 0);
  }
  await button('Resize Photos to small').click();
  await expect.element(button('Resize Photos to medium')).toBeVisible();
  expect(board.resizeTile('photos', 'wide')).toBe(false);
  await button('Resize Photos to medium').click();
  await user.keyboard('{Escape}');
  await expect.element(link('Photos')).toBeVisible();
  expect(board.selectedId).toBeNull();
  await user.pointer({ target: link('Mail'), keys: '[MouseLeft>]' });
  try {
    await expect.poll(() => board.selectedId).toBe('mail');
  } finally {
    await user.pointer({ target: button('Move Mail'), keys: '[/MouseLeft]' });
  }
  await user.click(board, { position: { x: 8, y: 80 } });
  expect(board.selectedId).toBeNull();
});

it('offers just the corner arrow on hover and protects the link underneath after a resize', async () => {
  const board = await fixture();
  const user = userEvent.setup();
  const events: unknown[] = [];
  for (const type of ['metro-tile-activate', 'metro-edit-change', 'metro-layout-change']) {
    board.addEventListener(type, event => {
      event.preventDefault();
      events.push((event as CustomEvent).detail);
    });
  }
  expect(board.resizeHandle).toBe('edit');
  await user.hover(link('Mail'));
  expect(board.shadowRoot!.querySelector('.handle')).toBeNull();

  board.editable = false;
  board.setAttribute('resize-handle', 'hover');
  await board.updateComplete;
  expect(board.resizeHandle).toBe('hover');
  const arrow = button('Resize Mail to small').element();
  const visible = () => [...board.shadowRoot!.querySelectorAll('.handle')]
    .filter(node => getComputedStyle(node).pointerEvents !== 'none');
  expect(visible()).toEqual([arrow]);
  const tile = board.querySelector('#mail')!.getBoundingClientRect();
  const rect = arrow.getBoundingClientRect();
  expect(rect.left + rect.width / 2).toBeCloseTo(tile.right, 0);
  expect(rect.top + rect.height / 2).toBeCloseTo(tile.bottom, 0);
  // This part of the arrow covers the next link across the 8px gap.
  const coords = { x: tile.right + 12, y: tile.bottom - 6 };
  await user.pointer({ coords });
  await user.pointer({ keys: '[MouseLeft][MouseLeft]' });
  expect(board.selectedId).toBeNull();
  expect(board.layout[0].size).toBe('small');
  expect(events).toEqual([{ action: 'resize', id: 'mail', layout: board.layout }]);
  await user.hover(link('Photos'));
  expect(visible()).toEqual([button('Resize Photos to small').element()]);
  await link('Photos').click();
  expect(events[1]).toEqual({ id: 'photos' });
  await user.pointer({ coords: { x: 1, y: 1 } });
  expect(visible()).toEqual([]);
});

it('allows a new click at the same corner after a separate reset command', async () => {
  const board = await fixture();
  board.resizeHandle = 'hover';
  const initial = board.layout;
  const reset = document.createElement('button');
  reset.textContent = 'Reset';
  reset.onclick = () => { board.layout = initial; };
  board.after(reset);
  const resize = async () => {
    await link('Mail').hover();
    await button('Resize Mail to small').click();
    expect(board.layout[0].size).toBe('small');
  };
  try {
    await commands.setMetroMedia({ reducedMotion: 'reduce' });
    await resize();
    await button('Reset').click();
    expect(board.layout[0].size).toBe('medium');
    await resize();
  } finally {
    reset.remove();
    await commands.setMetroMedia({ reducedMotion: null });
  }
});

it('keeps quick resize separate from activation and full editing, and skips fixed sizes', async () => {
  const board = await fixture(`
    <metro-tile id="clock" label="Clock" sizes="medium small">9:41</metro-tile>
    <metro-tile id="lock" label="Locked" sizes="medium">L</metro-tile>`);
  const user = userEvent.setup();
  board.resizeHandle = 'hover';
  await board.updateComplete;
  expect(board.getAttribute('resize-handle')).toBe('hover');
  expect(board.shadowRoot!.querySelectorAll('.handle')).toHaveLength(1);
  const primary = button('Clock').element() as HTMLElement;
  let activations = 0;
  board.addEventListener('metro-tile-activate', () => activations++);
  primary.focus();
  await user.keyboard('{Enter} ');
  expect(activations).toBe(2);
  await user.keyboard('{Tab}');
  const arrow = button('Resize Clock to small').element();
  expect(board.shadowRoot!.activeElement).toBe(arrow);
  expect(getComputedStyle(arrow).opacity).toBe('1');
  await user.keyboard(' ');
  expect(board.layout[0].size).toBe('small');
  expect(board.shadowRoot!.activeElement).toBe(button('Resize Clock to medium').element());
  await user.keyboard('{Enter}');
  expect(board.layout[0].size).toBe('medium');
  expect(activations).toBe(2);
  expect(board.selectedId).toBeNull();
  await user.keyboard('{F2}');
  expect(board.selectedId).toBe('clock');
  expect(board.shadowRoot!.querySelectorAll('.resize')).toHaveLength(1);
  await expect.element(button('Unpin Clock')).toBeVisible();
  await user.keyboard('{Escape}');
  await expect.poll(() => board.shadowRoot!.activeElement).toBe(primary);
  board.removeAttribute('resize-handle');
  await board.updateComplete;
  expect(board.resizeHandle).toBe('edit');
  expect(board.shadowRoot!.querySelector('.handle')).toBeNull();
});

it('previews a swap before release, hides the handles and rolls back a cancelled gesture', async () => {
  const board = await fixture();
  const original = board.layout;
  const cell = (id: string) => board.shadowRoot!.querySelector<HTMLElement>(`.cell[data-id="${id}"]`)!;
  const first = cell('mail').getBoundingClientRect();
  const second = cell('photos').getBoundingClientRect();
  const user = userEvent.setup();
  let changes = 0;
  board.addEventListener('metro-layout-change', () => changes++);
  for (const cancel of [true, false]) {
    board.edit('mail');
    await user.pointer({ target: button('Move Mail'), keys: '[MouseLeft>]' });
    try {
      await user.pointer({ coords: { x: second.left + second.width / 2, y: second.top + second.height / 2 } });
      await expect.poll(() => cell('photos').getBoundingClientRect().left).toBeLessThan(first.left + 10);
      expect(board.layout).toEqual(original);
      expect(board.shadowRoot!.querySelector('.handle')).toBeNull();
      if (cancel) await user.keyboard('{Escape}');
    } finally {
      await user.pointer({ keys: '[/MouseLeft]' });
    }
    await wait(250);
    expect(board.layout[0].id).toBe(cancel ? 'mail' : 'photos');
    expect(changes).toBe(cancel ? 0 : 1);
  }
});

it('edits with the keyboard, restores detached snapshots and preserves the same node when repinned', async () => {
  const board = await fixture();
  const user = userEvent.setup();
  const mail = board.querySelector('#mail');
  const saved = board.layout;
  (link('Mail').element() as HTMLElement).focus();
  await user.keyboard('{F2}');
  await expect.poll(() => board.shadowRoot!.activeElement).toBe(button('Move Mail').element());
  await user.keyboard('r');
  expect(board.layout[0].size).toBe('small');
  await user.keyboard('{ArrowRight}');
  expect(board.layout[0].x).toBe(1);
  await user.keyboard('{ArrowDown}');
  expect(board.layout[0].id).toBe('photos');
  expect(board.shadowRoot!.activeElement).toBe(button('Move Mail').element());
  await user.keyboard('{Delete}');
  expect(board.layout.some(t => t.id === 'mail')).toBe(false);
  expect(board.querySelector('#mail')).toBe(mail);
  expect(board.pin('mail')).toBe(true);
  expect(board.pin('mail')).toBe(false);
  expect(board.layout.at(-1)?.id).toBe('mail');
  board.layout = saved;
  board.layout = [saved[0], saved[0]];
  expect(board.layout).toEqual(saved);
  await expect.element(link('Mail')).toBeVisible();
  board.columns = 6;
  await board.updateComplete;
  expect(board.layout[0].size).toBe('medium');
  expect(board.shadowRoot!.querySelector('.grid')!.getBoundingClientRect().width).toBe(272);
});

it('groups, renames, restores and extracts tiles without cloning their content', async () => {
  const board = await fixture();
  board.edit('mail');
  await board.updateComplete;
  await expect.poll(() => board.shadowRoot!.activeElement).toBe(button('Move Mail').element());
  await userEvent.keyboard('{Shift>}{ArrowRight}{/Shift}');
  const id = board.openFolder!;
  expect(id).toBeTruthy();
  expect(board.renameFolder(id, 'Daily')).toBe(true);
  await expect.element(button('Daily')).toHaveAttribute('aria-expanded', 'true');
  await expect.element(link('Photos')).toBeVisible();
  const saved = board.layout;
  board.layout = null;
  board.layout = saved;
  await expect.element(button('Daily')).toHaveAttribute('aria-expanded', 'false');
  await button('Daily').click();
  expect(board.resizeTile('mail', 'small')).toBe(true);
  expect(board.moveOut('mail')).toBe(true);
  expect(board.layout.at(-1)).toMatchObject({ id: 'mail', size: 'small' });
  expect(board.moveOut('photos')).toBe(true);
  expect(board.layout.some(t => t.id === id)).toBe(false);
  await expect.element(link('Photos')).toBeVisible();
});

it('matches children, accepts a saved layout before connection, and respects reduced motion', async () => {
  const board = document.createElement('metro-tile-board');
  board.layout = [{ id: 'mail', size: 'small', x: 2, y: 1 }];
  board.innerHTML = markup;
  document.body.append(board);
  await board.updateComplete;
  expect(board.layout).toEqual([{ id: 'mail', size: 'small', x: 2, y: 1 }]);
  expect(board.edit()).toBe(false);
  board.insertAdjacentHTML('beforeend', '<metro-tile id="new" label="New"></metro-tile>');
  await expect.poll(() => board.layout.length).toBe(2);
  board.querySelector('#new')!.remove();
  await expect.poll(() => board.layout.length).toBe(1);
  try {
    await commands.setMetroMedia({ reducedMotion: 'reduce' });
    expect(await board.playExit('mail')).toBe(false);
    expect(board.unpin('mail')).toBe(true);
    await board.updateComplete;
    expect(board.shadowRoot!.querySelector('.cell')).toBeNull();
  } finally {
    await commands.setMetroMedia({ reducedMotion: null });
  }
});

it('leaves the activated tile until last, reverses the order on return and restores focus', async () => {
  const board = await fixture();
  const delay = (id: string) => {
    const node = board.shadowRoot!.querySelector<HTMLElement>(`.cell[data-id="${id}"]`)!;
    return node.getAnimations()[0]?.effect?.getTiming().delay;
  };
  const leave = board.playExit('photos');
  await board.updateComplete;
  expect(delay('weather')).toBe(0);
  expect(delay('photos')).toBeGreaterThan(delay('mail')!);
  expect(await leave).toBe(true);
  const enter = board.playEntrance('photos');
  await board.updateComplete;
  expect(delay('photos')).toBe(0);
  expect(delay('weather')).toBeGreaterThan(delay('mail')!);
  expect(await enter).toBe(true);
  expect(document.activeElement).toBe(board.querySelector('#photos'));
});

it('accepts even column counts, limits a fixed grid to its base size and shrinks it in a narrow parent', async () => {
  const board = await fixture();
  const grid = board.shadowRoot!.querySelector<HTMLElement>('.grid')!;
  board.style.width = '920px';
  board.setAttribute('columns', '12');
  board.setAttribute('tile-size', '60');
  await board.updateComplete;
  expect(board.columns).toBe(12);
  expect(board.tileSize).toBe(60);
  expect(board.resolvedColumns).toBe(12);
  expect(grid.getBoundingClientRect().width).toBe(12 * 60 + 11 * 8);
  expect(getComputedStyle(grid).gridAutoRows).toBe('60px');
  expect(board.moveTile('weather', 100, 0)).toBe(true);
  expect(board.layout.find(t => t.id === 'weather')!.x).toBe(8);
  board.style.width = '440px';
  expect(grid.getBoundingClientRect().width).toBe(392);
  // The previous move can still be settling at the original width.
  await expect.poll(() => grid.scrollWidth).toBe(grid.clientWidth);
  for (const [input, expected] of [[11, 10], [8, 8], [5, 4], [2, 4], [NaN, 4], [Infinity, 4], [24, 24]]) {
    board.columns = input;
    await board.updateComplete;
    expect(board.resolvedColumns).toBe(expected);
    expect(getComputedStyle(grid).gridTemplateColumns.split(' ')).toHaveLength(expected);
  }
  board.removeAttribute('columns');
  board.removeAttribute('tile-size');
  await board.updateComplete;
  expect(board.resolvedColumns).toBe(4);
  expect(board.tileSize).toBeNull();
  expect(grid.getBoundingClientRect().width).toBe(392);
});

it('fits pairs of columns to the container, including gaps, tile size changes and reconnects', async () => {
  const board = document.createElement('metro-tile-board');
  board.innerHTML = markup;
  board.style.cssText = 'width: 696px; --metro-tile-gap: 8px; --metro-tile-size: 80px';
  board.setAttribute('columns', 'auto');
  document.body.append(board);
  await board.updateComplete;
  expect(board.columns).toBe('auto');
  expect(board.resolvedColumns).toBe(8);
  const grid = board.shadowRoot!.querySelector<HTMLElement>('.grid')!;
  await expect.poll(() => getComputedStyle(grid).gridAutoRows).toBe('80px');
  const changes: string[] = [];
  board.addEventListener('metro-layout-change', e => changes.push((e as CustomEvent).detail.action));
  board.style.width = '695px';
  await expect.poll(() => board.resolvedColumns).toBe(6);
  board.style.width = '600px';
  board.style.setProperty('--metro-tile-size', '68px');
  await expect.poll(() => board.resolvedColumns).toBe(8);
  board.style.setProperty('--metro-tile-gap', '9px');
  await expect.poll(() => board.resolvedColumns).toBe(6);
  board.tileSize = 50;
  await expect.poll(() => board.resolvedColumns).toBe(10);
  board.style.width = '208px';
  await expect.poll(() => board.resolvedColumns).toBe(4);
  expect(grid.getBoundingClientRect().width).toBe(208);
  expect(changes).toEqual(['columns', 'columns', 'columns', 'columns', 'columns']);
  board.remove();
  board.style.width = '710px';
  document.body.append(board);
  await expect.poll(() => board.resolvedColumns).toBe(12);
  board.columns = 8;
  await board.updateComplete;
  expect(grid.getBoundingClientRect().width).toBe(463);
  board.style.width = '350px';
  await wait(60);
  expect(board.resolvedColumns).toBe(8);
  expect(grid.getBoundingClientRect().width).toBe(350);
});

it('preserves gaps, folders and pins across automatic reflow until a user edits the layout', async () => {
  const board = await fixture();
  board.style.width = '744px';
  board.columns = 'auto';
  board.tileSize = 80;
  await expect.poll(() => board.resolvedColumns).toBe(8);
  board.group('mail', 'photos', 'Incoming');
  const id = board.openFolder!;
  board.moveTile('mail', 6, 0);
  board.moveTile(id, 6, 0);
  const saved = board.layout;
  board.style.width = '350px';
  await expect.poll(() => board.resolvedColumns).toBe(4);
  expect(board.openFolder).toBe(id);
  const folder = board.layout.find(t => t.id === id)!;
  expect(folder.x).toBeLessThan(4);
  expect('tiles' in folder && folder.tiles.every(t => t.x < 4)).toBe(true);
  board.style.width = '744px';
  await expect.poll(() => board.resolvedColumns).toBe(8);
  expect(board.layout).toEqual(saved);
  board.style.width = '350px';
  await expect.poll(() => board.resolvedColumns).toBe(4);
  board.unpin('weather');
  board.style.width = '744px';
  await expect.poll(() => board.resolvedColumns).toBe(8);
  expect(board.layout.map(t => t.id)).toEqual([id]);
  board.style.width = '350px';
  await expect.poll(() => board.resolvedColumns).toBe(4);
  board.layout = saved;
  expect(board.layout).toHaveLength(2);
  expect(board.layout.every(t => t.x + width(t) <= 4)).toBe(true);
});

it('keeps the original markup order across reflows and resets to it after an edit', async () => {
  const board = document.createElement('metro-tile-board');
  board.columns = 'auto';
  board.tileSize = 80;
  board.style.cssText = 'width:696px; --metro-tile-gap:8px';
  // The narrow tile can fill an earlier gap on a wider board.
  board.innerHTML = '<metro-tile id="mail"></metro-tile>'
    + ['a', 'b', 'c', 'd'].map(id => `<metro-tile id="${id}" size="small"></metro-tile>`).join('')
    + '<metro-tile id="photos" size="wide"></metro-tile><metro-tile id="date"></metro-tile>';
  document.body.append(board);
  await board.updateComplete;
  const first = board.layout;
  expect(first.at(-1)?.id).toBe('photos');
  board.style.width = '344px';
  await expect.poll(() => board.resolvedColumns).toBe(4);
  expect(board.layout.map(t => t.id)).toEqual(['mail', 'a', 'b', 'c', 'd', 'photos', 'date']);
  board.unpin('photos');
  board.layout = null;
  board.style.width = '696px';
  await expect.poll(() => board.resolvedColumns).toBe(8);
  expect(board.layout).toEqual(first);
});

it('cancels the drag preview when the container crosses a column breakpoint', async () => {
  const board = await fixture();
  board.style.width = '744px';
  board.columns = 'auto';
  board.tileSize = 80;
  await expect.poll(() => board.resolvedColumns).toBe(8);
  await wait(250);
  const user = userEvent.setup();
  board.edit('mail');
  const actions: string[] = [];
  board.addEventListener('metro-layout-change', e => actions.push((e as CustomEvent).detail.action));
  await user.pointer({ target: button('Move Mail'), keys: '[MouseLeft>]' });
  try {
    await user.pointer({ coords: { x: 585, y: 112 } });
    await expect.poll(() => !!board.shadowRoot!.querySelector('[data-held]')).toBe(true);
    board.style.width = '350px';
    await expect.poll(() => board.resolvedColumns).toBe(4);
    await expect.element(button('Unpin Mail')).toBeVisible();
  } finally {
    await user.pointer({ keys: '[/MouseLeft]' });
  }
  expect(actions).toEqual(['columns']);
  expect(board.layout[0].id).toBe('mail');
});

it('exchanges a square with four small neighbors and keeps deterministic moves disjoint', () => {
  const square = { x: 0, y: 0, size: 'medium' as const, id: 'square' };
  const block = [0, 1, 2, 3].map(i => ({ x: 2 + i % 2, y: i >> 1, size: 'small' as const, id: String(i) }));
  const swapped = arrangeTiles([square, ...block], square, 4, 2, 0);
  expect(swapped.filter(t => t !== square && t.id !== 'square').map(t => t.x)).toEqual([0, 1, 0, 1]);
  let seed = 41;
  const pick = (n: number) => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) % n;
  for (const columns of [4, 6, 8, 10, 12, 24]) {
    let layout: MetroTileLayout = packTiles(Array.from({ length: 14 }, (_, i) =>
      ({ ...square, id: String(i), size: sizes[pick(3)] })), columns);
    for (let step = 0; step < 1000; step++) {
      const tile = layout[pick(layout.length)];
      layout = arrangeTiles(layout, tile, columns, pick(columns), pick(12), sizes[pick(3)]);
      const occupied = new Set<number>();
      for (const t of layout) {
        for (let x = t.x; x < t.x + width(t); x++) {
          for (let y = t.y; y < t.y + height(t); y++) {
            const key = y * columns + x;
            if (x < 0 || x >= columns || y < 0 || occupied.has(key)) throw Error(`Invalid position at step ${step}`);
            occupied.add(key);
          }
        }
      }
    }
  }
});
