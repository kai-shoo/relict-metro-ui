import type { MetroTileSize } from './tile.js';

/** Coordinates count small cells from the inline start and top of the grid. */
export interface MetroTilePosition {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly size: MetroTileSize;
}

export interface MetroTileFolder extends MetroTilePosition {
  readonly title: string;
  readonly tiles: readonly MetroTilePosition[];
}

export type MetroTileLayout = readonly (MetroTilePosition | MetroTileFolder)[];
export const sizes: readonly MetroTileSize[] = ['medium', 'small', 'wide'];

export const isFolder = (tile: MetroTilePosition): tile is MetroTileFolder => 'tiles' in tile;
export const width = (tile: MetroTilePosition) => tile.size === 'wide' ? 4 : tile.size === 'medium' ? 2 : 1;
export const height = (tile: MetroTilePosition) => tile.size === 'small' ? 1 : 2;
const right = (tile: MetroTilePosition) => tile.x + width(tile);
const bottom = (tile: MetroTilePosition) => tile.y + height(tile);
export const rows = (items: MetroTileLayout) => items.reduce((end, item) => Math.max(end, bottom(item)), 0);
const order = (a: MetroTilePosition, b: MetroTilePosition) => a.y - b.y || a.x - b.x;
const overlaps = (a: MetroTilePosition, b: MetroTilePosition) =>
  a.x < right(b) && b.x < right(a) && a.y < bottom(b) && b.y < bottom(a);
const inside = (a: MetroTilePosition, b: MetroTilePosition) =>
  a.x >= b.x && right(a) <= right(b) && a.y >= b.y && bottom(a) <= bottom(b);

export const clamp = (n: number, max: number) => Math.max(0, Math.min(Math.round(n), max));

/** A wide tile needs four cells. Add columns in pairs to fit another medium tile. */
export function evenColumns(count: number) {
  return Number.isFinite(count) && count <= Number.MAX_SAFE_INTEGER ? Math.max(4, Math.floor(count / 2) * 2) : 4;
}

export function repackTiles(items: MetroTileLayout, columns: number): MetroTileLayout {
  return packTiles(items.map(t => isFolder(t) ? { ...t, tiles: packTiles(t.tiles, columns) } : t), columns);
}

/** Pin at the end of the last row that has space. Never fill intentional gaps above it. */
export function appendTile(items: MetroTileLayout, tile: MetroTilePosition, columns: number): MetroTileLayout {
  const end = rows(items);
  const next = { ...tile, x: 0, y: end };
  for (let y = Math.max(0, end - height(tile)); y <= end; y++) {
    for (let x = 0; x <= columns - width(tile); x++) {
      next.x = x;
      next.y = y;
      if (!items.some(other => overlaps(next, other))) return [...items, next].sort(order);
    }
  }
  return items;
}

/** Lay out initial markup in reading order, filling unused cells. */
export function packTiles(items: MetroTileLayout, columns: number): MetroTileLayout {
  const result: MetroTilePosition[] = [];
  for (const tile of items) {
    const next = { ...tile, x: 0, y: 0 };
    while (result.some(other => overlaps(next, other))) {
      if (++next.x + width(next) > columns) { next.x = 0; next.y++; }
    }
    result.push(next);
  }
  return result.sort(order);
}

function closeEmptyRows(items: MetroTileLayout, first: number, end: number): MetroTileLayout {
  for (let y = end - 1; y >= first; y--) {
    if (!items.some(t => t.y <= y && bottom(t) > y)) {
      items = items.map(t => t.y > y ? { ...t, y: t.y - 1 } : t);
    }
  }
  return items;
}

export function removeTile(items: MetroTileLayout, tile: MetroTilePosition): MetroTileLayout {
  return closeEmptyRows(items.filter(t => t.id !== tile.id), tile.y, bottom(tile));
}

/** The preview is a pure function of the pickup layout, never of the previous preview. */
export function arrangeTiles(items: MetroTileLayout, tile: MetroTilePosition, columns: number,
  x: number, y: number, size: MetroTileSize = tile.size): MetroTileLayout {
  const rest = items.filter(t => t.id !== tile.id);
  const target = { ...tile, size, x, y };
  target.x = clamp(x, columns - width(target));
  target.y = clamp(y, Math.max(tile.y, rows(rest)));
  const hits = rest.filter(t => overlaps(t, target));
  const swap = size === tile.size && !overlaps(tile, target) && hits.every(t => inside(t, target));
  const result: MetroTilePosition[] = [target];
  for (const other of rest) {
    const next = { ...other };
    if (swap && hits.includes(other)) {
      next.x += tile.x - target.x;
      next.y += tile.y - target.y;
    } else {
      let blocker;
      while ((blocker = result.find(t => overlaps(t, next)))) next.y = bottom(blocker);
    }
    result.push(next);
  }
  return closeEmptyRows(result.sort(order), bottom(target), bottom(tile));
}

// Never insert the expanded folder through the middle of a neighboring tile.
export function folderBoundary(items: MetroTileLayout, folder: MetroTileFolder) {
  let line = bottom(folder);
  for (const tile of items) if (tile.y < line) line = Math.max(line, bottom(tile));
  return line;
}

/** Copy an external snapshot. Ignore removed children and reject malformed or ambiguous positions. */
export function restoreTiles(input: MetroTileLayout, columns: number,
  allowed: ReadonlyMap<string, readonly MetroTileSize[]>): MetroTileLayout | null {
  const used = new Set<string>();
  function read(items: MetroTileLayout, nested: boolean): MetroTileLayout | null {
    if (!Array.isArray(items)) return null;
    const result: MetroTilePosition[] = [];
    for (const item of items) {
      if (!item || typeof item !== 'object' || typeof item.id !== 'string' || !item.id || used.has(item.id)
        || !sizes.includes(item.size) || !Number.isInteger(item.x) || item.x < 0 || right(item) > columns
        || !Number.isInteger(item.y) || item.y < 0 || item.y > Math.max(1024, 2 * allowed.size)
        || result.some(t => overlaps(t, item))) return null;
      used.add(item.id);
      const tile = { id: item.id, size: item.size, x: item.x, y: item.y };
      if (isFolder(item)) {
        if (nested || allowed.has(item.id) || typeof item.title !== 'string') return null;
        const tiles = read(item.tiles, true);
        if (!tiles) return null;
        if (tiles.length) {
          const folder: MetroTileFolder = { ...tile, title: item.title, tiles };
          result.push(folder);
        }
      } else {
        const choices = allowed.get(tile.id);
        if (!choices) continue;
        if (!choices.includes(tile.size)) return null;
        result.push(tile);
      }
    }
    return result.sort(order);
  }
  return read(input, false);
}
