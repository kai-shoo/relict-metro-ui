import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { styleMap } from 'lit/directives/style-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { defineElement } from './define.js';
import { metroTheme } from './theme.js';
import { MotionSequence, motionPreference } from './motion-effect.js';
import { featherAnimations } from './turnstile-feather-effect.js';
import { tileBoardStyles } from './tile-board-styles.js';
import { TileGesture } from './tile-gesture.js';
import {
  appendTile, arrangeTiles, clamp, evenColumns, folderBoundary, height, isFolder, packTiles, removeTile, repackTiles, restoreTiles,
  rows, sizes, width, type MetroTileFolder, type MetroTileLayout, type MetroTilePosition,
} from './tile-layout.js';
import { type MetroTile, type MetroTileSize } from './tile.js';
import type { MetroLiveTile } from './live-tile.js';
import './tile.js';
import './live-tile.js';

export type { MetroTileFolder, MetroTileLayout, MetroTilePosition } from './tile-layout.js';

export interface MetroTileLayoutChange {
  readonly id: string;
  readonly action: 'move' | 'resize' | 'pin' | 'unpin' | 'group' | 'rename' | 'extract' | 'columns';
  readonly layout: MetroTileLayout;
}

type Tile = MetroTile | MetroLiveTile;
type Position = MetroTilePosition;
interface Location {
  tile: Position;
  items: MetroTileLayout;
  folder?: MetroTileFolder;
}

function locate(layout: MetroTileLayout, id: string): Location | undefined {
  for (const tile of layout) {
    if (tile.id === id) return { tile, items: layout };
    if (isFolder(tile)) {
      const match = tile.tiles.find(t => t.id === id);
      if (match) return { tile: match, items: tile.tiles, folder: tile };
    }
  }
}

function choices(tile: Tile): readonly MetroTileSize[] {
  const tokens = tile.getAttribute('sizes')?.split(/\s+/);
  const supported = sizes.filter(s => tokens?.includes(s));
  return supported.length ? supported : sizes;
}

function position(id: string, tile: Tile): Position {
  const allowed = choices(tile);
  const size = tile.size === 'default' ? 'medium' : tile.size === 'large' ? 'wide' : tile.size;
  return { id, x: 0, y: 0, size: allowed.includes(size) ? size : allowed[0] };
}

interface Drag {
  at: Location;
  origin: DOMRect;
  offsetX: number;
  offsetY: number;
  col: number;
  row: number;
  hover?: string;
  timer?: number;
  target?: string;
  preview?: MetroTileLayout;
}

export class MetroTileBoard extends LitElement {
  static override shadowRootOptions: ShadowRootInit = { ...LitElement.shadowRootOptions, slotAssignment: 'manual' };
  static override styles = [metroTheme, tileBoardStyles];
  static override properties = {
    columns: {
      reflect: true,
      converter: (value: string | null) => value?.trim().toLowerCase() === 'auto' ? 'auto' : Number(value ?? 4),
    },
    tileSize: { attribute: 'tile-size', type: Number, reflect: true },
    editable: { type: Boolean, reflect: true },
    resizeHandle: { attribute: 'resize-handle', reflect: true, useDefault: true },
    folders: { type: Boolean, reflect: true },
    wallpaper: { type: String },
    layout: { attribute: false, noAccessor: true },
  };

  declare columns: number | 'auto';
  declare tileSize: number | null;
  declare editable: boolean;
  /** Show the resize arrow only during editing, or also on hover and keyboard focus. */
  declare resizeHandle: 'edit' | 'hover';
  declare folders: boolean;
  declare wallpaper: string;

  #tiles = new Map<string, Tile>();
  #keys = new WeakMap<Tile, string>();
  #serial = 0;
  #items: MetroTileLayout = [];
  #columns = 4;
  #source?: { columns?: number; items: MetroTileLayout };
  #resize?: ResizeObserver;
  #measureFrame = 0;
  #initial?: MetroTileLayout;
  #initialized = false;
  #selected = '';
  #open = '';
  #status = '';
  #observer = new MutationObserver(records => {
    if (records.some(r => r.target === this || (r.target.parentNode === this && r.type === 'attributes'))) {
      this.#sync();
    }
  });
  #events?: AbortController;
  #motion?: MediaQueryList;
  #cascade = new MotionSequence();
  #reflow = new MotionSequence();
  #before = new Map<string, DOMRect>();
  #gesture?: TileGesture;
  #drag?: Drag;
  #leaving?: Position;
  #departure?: number;
  #suppress = false;

  constructor() {
    super();
    this.columns = 4;
    this.tileSize = null;
    this.editable = false;
    this.resizeHandle = 'edit';
    this.folders = false;
    this.wallpaper = '';
  }

  get selectedId(): string | null { return this.#selected || null; }
  get openFolder(): string | null { return this.#open || null; }
  /** Number of small cells per row after the last layout pass. */
  get resolvedColumns(): number { return this.#columns; }
  get layout(): MetroTileLayout { return structuredClone(this.#items); }

  set layout(value: MetroTileLayout | null) {
    if (!this.#initialized) {
      this.#initial = value == null ? undefined : structuredClone(value);
      return;
    }
    const next = value == null ? this.#pack() : this.#restore(value);
    if (!next) return;
    this.done();
    this.#open = '';
    this.#clearDeparture();
    if (value != null) this.#source = undefined;
    this.#items = next;
    this.requestUpdate();
  }

  get #grid() { return this.renderRoot.querySelector<HTMLElement>('.grid')!; }

  #setColumns(columns: number) {
    if (this.#columns === columns) return;
    this.#gesture?.cancel();
    this.#clearDeparture();
    // Keep the user's positions across a temporary resize. Repeatedly packing a
    // packed layout can change the order when a small tile fills an earlier gap.
    if (this.columns === 'auto' && this.#initialized) {
      this.#source ??= { columns: this.#columns, items: this.#items };
    }
    this.#columns = columns;
    if (!this.#initialized) return;
    const next = this.#source?.columns === columns ? this.#source.items
      : repackTiles(this.#source?.items ?? this.#items, columns);
    this.#commit(next, '', 'columns');
  }

  #measure() {
    const ruler = this.renderRoot.querySelector<HTMLElement>('.ruler');
    if (!ruler || !this.isConnected || this.columns !== 'auto') return;
    const style = getComputedStyle(ruler);
    const size = parseFloat(style.inlineSize);
    const gap = parseFloat(style.blockSize);
    const available = parseFloat(getComputedStyle(ruler.parentElement!).inlineSize);
    if (available > 0 && size > 0) this.#setColumns(evenColumns((available + gap) / (size + gap)));
  }

  #scheduleMeasure = () => {
    if (!this.#resize || this.#measureFrame) return;
    this.#measureFrame = this.ownerDocument.defaultView!.requestAnimationFrame(() => {
      this.#measureFrame = 0;
      this.#measure();
    });
  };

  #stopMeasuring() {
    this.#resize?.disconnect();
    this.#resize = undefined;
    this.ownerDocument.defaultView?.cancelAnimationFrame(this.#measureFrame);
    this.#measureFrame = 0;
  }

  #watchSize() {
    const ruler = this.renderRoot.querySelector<HTMLElement>('.ruler');
    if (!ruler || !this.isConnected || this.#resize) return;
    this.#resize = new ResizeObserver(this.#scheduleMeasure);
    this.#resize.observe(ruler.parentElement!);
    this.#resize.observe(ruler);
    this.#measure();
  }

  override connectedCallback() {
    super.connectedCallback();
    this.#events = new AbortController();
    const options = { signal: this.#events.signal };
    this.#motion = motionPreference(this);
    this.#motion?.addEventListener('change', () => { if (this.#motion?.matches) this.#clearDeparture(); this.#pan(); }, options);
    this.ownerDocument.addEventListener('pointerdown', e => {
      if (e.isPrimary) this.#suppress = false;
      if (!this.#selected || e.composedPath().includes(this)) return;
      if (this.id && e.composedPath().some(el => el instanceof Element
          && el.getAttribute('aria-controls')?.split(/\s+/).includes(this.id))) return;
      this.done();
    }, { ...options, capture: true });
    this.addEventListener('click', e => {
      if (e.composedPath()[0] === this && !this.#suppress) this.done();
    }, options);
    this.ownerDocument.addEventListener('scroll', this.#pan, { ...options, capture: true, passive: true });
    this.ownerDocument.defaultView?.addEventListener('resize', () => {
      this.#scheduleMeasure();
      this.#pan();
    }, options);
    this.#observer.observe(this, { childList: true, subtree: true, attributes: true,
      attributeFilter: ['size', 'sizes', 'id', 'label', 'href', 'hidden', 'opaque'] });
    if (this.hasUpdated) {
      this.#watchSize();
      this.#sync();
    }
  }

  override disconnectedCallback() {
    this.#stopMeasuring();
    this.#observer.disconnect();
    this.#events?.abort();
    this.#gesture?.cancel();
    this.#clearDeparture();
    this.#cascade.cancel();
    this.#reflow.cancel();
    super.disconnectedCallback();
  }

  #pack() {
    const items = [...this.#tiles].map(([id, tile]) => position(id, tile));
    // Until the first edit, every width should use the original markup order.
    this.#source = this.columns === 'auto' ? { items } : undefined;
    return packTiles(items, this.#columns);
  }

  #restore(value: MetroTileLayout) {
    const allowed = new Map([...this.#tiles].map(([id, tile]) => [id, choices(tile)]));
    const current = restoreTiles(value, this.#columns, allowed);
    if (current || this.columns !== 'auto') return current;
    // A snapshot from a larger display can have valid tiles past the new right edge.
    const wider = restoreTiles(value, Number.MAX_SAFE_INTEGER, allowed);
    return wider && repackTiles(wider, this.#columns);
  }

  #sync() {
    const old = this.#tiles;
    const previous = this.#items;
    this.#tiles = new Map();
    for (const tile of Array.from(this.children) as Tile[]) {
      if (!tile.matches('metro-tile,metro-live-tile,metro-hub-tile') || tile.hidden) continue;
      let id = tile.id || this.#keys.get(tile);
      if (!id || this.#tiles.has(id)) {
        do { id = `tile-${++this.#serial}`; } while (this.#tiles.has(id) || this.ownerDocument.getElementById(id));
        this.#keys.set(tile, id);
      }
      this.#tiles.set(id, tile);
    }
    if (!this.#initialized || (!old.size && !this.#items.length)) {
      // A custom element can connect before the HTML parser has added its children.
      if (this.#initial && !this.#tiles.size) return;
      this.#items = this.#initial && this.#restore(this.#initial) || this.#pack();
      this.#initial = undefined;
      this.#initialized = true;
    } else {
      for (const id of old.keys()) {
        const at = locate(this.#items, id);
        if (!this.#tiles.has(id) && at) this.#items = this.#replace(at, removeTile(at.items, at.tile));
      }
      for (const [id, node] of this.#tiles) {
        const at = locate(this.#items, id);
        const tile = position(id, node);
        if (!old.has(id)) this.#items = appendTile(this.#items, tile, this.#columns);
        else if (at && tile.size !== at.tile.size) {
          this.#items = this.#replace(at, arrangeTiles(at.items, at.tile, this.#columns, at.tile.x, at.tile.y, tile.size));
        }
      }
      if (this.#selected && !locate(this.#items, this.#selected)) this.done();
      if (this.#open && !locate(this.#items, this.#open)) this.#open = '';
      if (previous !== this.#items) this.#source = undefined;
    }
    this.requestUpdate();
  }

  #replace(at: Location, items: MetroTileLayout): MetroTileLayout {
    if (!at.folder) return items;
    if (!items.length) return removeTile(this.#items, at.folder);
    return this.#items.map(t => t === at.folder ? { ...t, tiles: items } : t);
  }

  #name(id: string) {
    const item = locate(this.#items, id)?.tile;
    return item && isFolder(item) ? item.title : this.#tiles.get(id)?.label || id;
  }

  #emit(name: string, detail: object, cancelable = false) {
    return this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true, cancelable }));
  }

  #commit(next: MetroTileLayout, id: string, action: MetroTileLayoutChange['action']) {
    if (action !== 'columns') this.#source = undefined;
    this.#items = next;
    if (this.#open && !locate(next, this.#open)) this.#open = '';
    const at = locate(next, id);
    if (at) this.#status = `${this.#name(id)}, ${at.tile.size}, row ${at.tile.y + 1}, column ${at.tile.x + 1}`;
    this.requestUpdate();
    this.#emit('metro-layout-change', { id, action, layout: this.layout } satisfies MetroTileLayoutChange);
    return true;
  }

  /** Enter edit mode. The tile stays selected after the pointer is released. */
  edit(id = this.#items[0]?.id): boolean {
    const at = id && locate(this.#items, id);
    if (!this.editable || !at) return false;
    if (at.folder) this.#open = at.folder.id;
    if (this.#selected !== id) {
      this.#selected = id;
      this.#status = `Editing ${this.#name(id)}`;
      this.#emit('metro-edit-change', { id });
      this.requestUpdate();
    }
    this.#focus(id);
    return true;
  }

  done(): void {
    this.#gesture?.cancel();
    if (!this.#selected) return;
    this.#selected = '';
    this.#status = '';
    this.#emit('metro-edit-change', { id: null });
    this.requestUpdate();
  }

  moveTile(id: string, x: number, y: number): boolean {
    const at = locate(this.#items, id);
    if (!at || !Number.isFinite(x) || !Number.isFinite(y)) return false;
    return this.#commit(this.#replace(at, arrangeTiles(at.items, at.tile, this.#columns, x, y)), id, 'move');
  }

  #next(tile: Position) {
    const allowed = isFolder(tile) ? sizes : choices(this.#tiles.get(tile.id)!);
    return allowed[(allowed.indexOf(tile.size) + 1) % allowed.length];
  }

  resizeTile(id: string, size?: MetroTileSize): boolean {
    const at = locate(this.#items, id);
    if (!at) return false;
    const { tile, items } = at;
    const allowed = isFolder(tile) ? sizes : choices(this.#tiles.get(id)!);
    const next = size ?? this.#next(tile);
    if (tile.size === next || !allowed.includes(next)) return false;
    return this.#commit(this.#replace(at, arrangeTiles(items, tile, this.#columns, tile.x, tile.y, next)), id, 'resize');
  }

  pin(id: string): boolean {
    const node = this.#tiles.get(id);
    if (!node || locate(this.#items, id)) return false;
    this.#clearDeparture();
    return this.#commit(appendTile(this.#items, position(id, node), this.#columns), id, 'pin');
  }

  unpin(id: string): boolean {
    const at = locate(this.#items, id);
    if (!at) return false;
    const name = this.#name(id);
    this.done();
    this.#clearDeparture();
    if (!at.folder && !this.#open && !motionPreference(this)?.matches) {
      this.#leaving = at.tile;
      this.#departure = this.ownerDocument.defaultView?.setTimeout(() => this.#clearDeparture(), 260);
    }
    this.#status = `${name} unpinned`;
    return this.#commit(this.#replace(at, removeTile(at.items, at.tile)), id, 'unpin');
  }

  #clearDeparture() {
    this.ownerDocument.defaultView?.clearTimeout(this.#departure);
    if (this.#leaving) {
      this.#leaving = undefined;
      this.requestUpdate();
    }
  }

  /** Add a tile to an existing folder or combine two tiles. Never nest folders. */
  group(id: string, into: string, title = 'Folder'): boolean {
    const source = this.#items.find(t => t.id === id);
    const target = this.#items.find(t => t.id === into);
    if (!this.folders || !source || !target || source === target || isFolder(source)) return false;
    let folderId = target.id;
    if (!isFolder(target)) {
      do { folderId = `folder-${++this.#serial}`; } while (this.#tiles.has(folderId) || locate(this.#items, folderId));
    }
    const folder: MetroTileFolder = {
      id: folderId, x: target.x, y: target.y, size: target.size,
      title: isFolder(target) ? target.title : title.trim() || 'Folder',
      tiles: isFolder(target) ? appendTile(target.tiles, source, this.#columns) : packTiles([target, source], this.#columns),
    };
    this.done();
    this.#open = folderId;
    this.#commit(removeTile(this.#items.map(t => t === target ? folder : t), source), id, 'group');
    this.#focus(folderId);
    return true;
  }

  renameFolder(id: string, title: string): boolean {
    const folder = this.#items.find(t => t.id === id);
    if (!folder || !isFolder(folder) || !title.trim()) return false;
    return this.#commit(this.#items.map(t => t === folder ? { ...folder, title: title.trim() } : t), id, 'rename');
  }

  moveOut(id: string): boolean {
    const at = locate(this.#items, id);
    if (!at?.folder) return false;
    const rest = this.#replace(at, removeTile(at.items, at.tile));
    this.#open = '';
    this.#commit(appendTile(rest, at.tile, this.#columns), id, 'extract');
    this.#focus(id);
    return true;
  }

  toggleFolder(id: string): boolean {
    const folder = this.#items.find(t => t.id === id);
    if (!folder || !isFolder(folder)) return false;
    this.done();
    this.#open = this.#open === id ? '' : id;
    this.requestUpdate();
    this.#focus(id);
    return true;
  }

  playExit(id: string): Promise<boolean> { return this.#turn(id, false); }
  playEntrance(id?: string): Promise<boolean> { return this.#turn(id, true); }

  async #turn(id: string | undefined, enter: boolean) {
    await this.updateComplete;
    const view = this.ownerDocument.defaultView!;
    const cells = this.#cells().filter(cell => {
      const r = cell.getBoundingClientRect();
      return r.bottom > 0 && r.top < view.innerHeight && r.right > 0 && r.left < view.innerWidth;
    });
    const lead = cells.find(c => c.dataset.id === id);
    const order = cells.filter(c => c !== lead).reverse();
    if (lead) order.push(lead);
    if (enter) order.reverse();
    const entries = featherAnimations(order, enter ? 'back' : 'forward', enter ? 'enter' : 'exit',
      enter ? 310 : 235, Math.min(37, 260 / Math.max(1, order.length - 1)));
    for (const entry of entries) {
      entry.timing.fill = 'both';
      entry.frames[0].opacity = enter ? 0 : 1;
      entry.frames[1].opacity = enter ? 1 : 0;
    }
    const played = await this.#cascade.play(this, entries);
    if (enter && id && this.isConnected) this.#focus(id);
    return played;
  }

  #cells() {
    return Array.from(this.renderRoot.querySelectorAll<HTMLElement>('.cell'));
  }

  #focus(id: string) {
    void this.updateComplete.then(() => {
      const cell = this.#cells().find(c => c.dataset.id === id);
      if (!cell) return;
      const tile = this.#tiles.get(id);
      const target = cell.querySelector<HTMLElement>('.grab') ?? cell.querySelector<HTMLElement>('.folder, .art[role="button"]')
        ?? tile?.shadowRoot?.querySelector('a') ?? (tile?.href != null ? tile : cell);
      target.focus({ preventScroll: true });
    });
  }

  #pan = () => {
    if (!this.wallpaper || !this.hasUpdated) return;
    const { top, height } = this.getBoundingClientRect();
    const screen = this.ownerDocument.defaultView!.innerHeight;
    const pan = this.#motion?.matches ? 32 : 64 * Math.min(1, Math.max(0, (screen - top) / (screen + height)));
    this.#grid.style.setProperty('--pan', `${pan}px`);
  };

  #press(event: PointerEvent, id: string) {
    if (event.button !== 0 || !event.isPrimary || this.#gesture) return;
    if (!this.editable || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const path = event.composedPath();
    if (path.some(t => t instanceof Element && t.matches('.handle, input, [data-metro-no-drag]'))) return;
    const at = locate(this.#items, id);
    if (!at) return;
    const cell = event.currentTarget as HTMLElement;
    const origin = cell.getBoundingClientRect();
    const grid = this.#grid.getBoundingClientRect();
    const drag: Drag = {
      at, origin, offsetX: event.clientX - origin.left, offsetY: event.clientY - origin.top,
      col: at.tile.x, row: at.tile.y,
    };
    this.#drag = drag;
    this.#gesture = new TileGesture(this, event, !!this.#selected, {
      select: () => {
        for (const node of path) if (node instanceof HTMLElement && node.localName === 'metro-tilt-effect') {
          (node as HTMLElementTagNameMap['metro-tilt-effect']).cancel();
        }
        this.#suppress = true;
        this.edit(id);
      },
      move: (x, y) => {
        const rect = this.#grid.getBoundingClientRect();
        const pitch = (rect.width + parseFloat(getComputedStyle(this.#grid).columnGap)) / this.#columns;
        if (pitch <= 0) return;
        const rtl = getComputedStyle(this).direction === 'rtl';
        const dx = x - drag.offsetX - origin.left + grid.left - rect.left;
        const dy = y - drag.offsetY - origin.top + grid.top - rect.top;
        cell.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
        const snap = (value: number, prev: number) => Math.abs(value - prev) < .6 ? prev : Math.round(value);
        const col = clamp(snap(at.tile.x + (rtl ? -dx : dx) / pitch, drag.col), this.#columns - width(at.tile));
        const row = clamp(snap(at.tile.y + dy / pitch, drag.row), rows(at.items));
        if (this.folders && !at.folder && !isFolder(at.tile) && !this.#open) {
          const cx = (rtl ? rect.right - x : x - rect.left) / pitch;
          const cy = (y - rect.top) / pitch;
          const hover = at.items.find(t => t.id !== id && Math.abs(t.x + width(t) / 2 - cx) < width(t) * .32
            && Math.abs(t.y + height(t) / 2 - cy) < height(t) * .32);
          if (drag.hover !== hover?.id) {
            drag.hover = hover?.id;
            drag.target = undefined;
            this.ownerDocument.defaultView?.clearTimeout(drag.timer);
            if (hover) drag.timer = this.ownerDocument.defaultView?.setTimeout(() => {
              drag.target = hover.id;
              this.#status = `Release to group with ${this.#name(hover.id)}`;
              this.requestUpdate();
            }, 560);
            this.requestUpdate();
          }
        }
        if (!drag.preview || col !== drag.col || row !== drag.row) {
          drag.col = col;
          drag.row = row;
          drag.preview = this.#replace(at, arrangeTiles(at.items, at.tile, this.#columns, col, row));
          this.requestUpdate();
        }
      },
      end: cancelled => {
        this.ownerDocument.defaultView?.clearTimeout(drag.timer);
        this.#gesture = undefined;
        this.#drag = undefined;
        if (!drag.preview) return;
        // Measure the pointer position before releasing the transform for the settle animation.
        this.#before.set(id, cell.getBoundingClientRect());
        cell.style.removeProperty('transform');
        if (!cancelled) {
          if (drag.target) this.group(id, drag.target);
          else this.#commit(drag.preview, id, 'move');
        }
        this.requestUpdate();
      },
    });
  }

  #click(event: MouseEvent, id: string) {
    if (event.composedPath().some(el => el instanceof Element && el.matches('.handle'))) return;
    if (this.#suppress && event.detail) {
      this.#suppress = false;
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (this.#selected) {
      event.preventDefault();
      event.stopPropagation();
      this.edit(id);
      return;
    }
    const at = locate(this.#items, id);
    if (at && isFolder(at.tile)) {
      this.toggleFolder(id);
      return;
    }
    const link = event.composedPath().find(el => el instanceof HTMLAnchorElement) as HTMLAnchorElement | undefined;
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button || event.defaultPrevented
      || (link?.target && link.target !== '_self') || link?.hasAttribute('download')) return;
    if (!this.#emit('metro-tile-activate', { id }, true)) event.preventDefault();
  }

  #key(event: KeyboardEvent, id: string) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || this.#gesture) return;
    const at = locate(this.#items, id);
    if (!at) return;
    const { tile, items, folder } = at;
    const handle = (event.target as Element).closest('.handle');
    if (event.key === 'Escape') {
      if (this.#selected) { this.done(); this.#focus(id); }
      else if (this.#open) this.toggleFolder(this.#open);
      else return;
    } else if (this.editable && (event.key === 'F2' || (event.shiftKey && event.key === 'F10'))) {
      this.edit(id);
    } else if (!this.#selected) {
      if ((event.key === 'Enter' || event.key === ' ') && (event.target as Element).matches('.art[role="button"]')) {
        (event.target as HTMLElement).click();
      } else return;
    } else if (event.key === 'Delete') {
      const index = this.#items.findIndex(t => t.id === (folder?.id || id));
      this.unpin(id);
      const next = this.#items[Math.min(index, this.#items.length - 1)];
      if (next) this.#focus(next.id);
    } else if (event.key.toLowerCase() === 'r') {
      this.resizeTile(id);
    } else if (event.key.toLowerCase() === 'u' && folder) {
      this.moveOut(id);
    } else if (!handle && (event.key === 'Enter' || event.key === ' ')) {
      if (this.#selected === id) { this.done(); this.#focus(id); }
      else this.edit(id);
    } else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
      const dx = (event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0)
        * (getComputedStyle(this).direction === 'rtl' ? -1 : 1);
      const dy = event.key === 'ArrowUp' ? -1 : event.key === 'ArrowDown' ? 1 : 0;
      if (event.shiftKey && this.folders && !folder) {
        const x = tile.x + (dx > 0 ? width(tile) : dx);
        const y = tile.y + (dy > 0 ? height(tile) : dy);
        const neighbor = items.find(t => x >= t.x && x < t.x + width(t) && y >= t.y && y < t.y + height(t));
        if (neighbor) this.group(id, neighbor.id);
      } else {
        this.edit(id);
        this.moveTile(id, tile.x + dx, tile.y + dy);
        void this.updateComplete.then(() => this.#cells().find(c => c.dataset.id === id)?.scrollIntoView({ block: 'nearest' }));
      }
    } else return;
    event.preventDefault();
    event.stopPropagation();
  }

  protected override willUpdate(changed: PropertyValues<this>) {
    if (changed.has('columns') && this.columns !== 'auto') {
      this.#stopMeasuring();
      this.#source = undefined;
      this.#setColumns(evenColumns(this.columns));
    }
    if (!this.hasUpdated) {
      if (this.columns !== 'auto') this.#sync();
    } else {
      if (changed.has('editable') && !this.editable) this.done();
      for (const cell of this.#cells()) {
        const id = cell.dataset.id!;
        if (!this.#before.has(id)) this.#before.set(id, cell.getBoundingClientRect());
      }
      this.#reflow.cancel();
    }
  }

  protected override update(changed: PropertyValues<this>) {
    // Keyed cells follow the reading order. Moving a DOM node can drop focus
    // even when the focused button itself survives the move.
    const active = this.shadowRoot?.activeElement;
    super.update(changed);
    if (active instanceof HTMLElement && (this.#selected || active.matches('.resize')) && active.isConnected
      && !this.shadowRoot?.activeElement) {
      active.focus({ preventScroll: true });
    }
  }

  protected override updated(changed: PropertyValues<this>) {
    if (this.columns === 'auto') {
      if (!this.#resize) this.#watchSize();
      else if (changed.has('tileSize')) this.#measure();
      if (!this.#initialized && this.isConnected) this.#sync();
    }
    for (const slot of this.renderRoot.querySelectorAll<HTMLSlotElement>('slot[data-id]')) {
      const node = this.#tiles.get(slot.dataset.id!);
      if (!node) continue;
      const at = locate(this.#items, slot.dataset.id!);
      if (at && node.size !== at.tile.size && !(node.size === 'default' && at.tile.size === 'medium')
        && !(node.size === 'large' && at.tile.size === 'wide')) node.size = at.tile.size;
      if (slot.assignedElements()[0] !== node) slot.assign(node);
    }
    const cells = this.#cells();
    if (this.#before.size && !this.#motion?.matches) {
      const entries = cells.flatMap(cell => {
        const id = cell.dataset.id!;
        const old = this.#before.get(id);
        if (!old || cell.hasAttribute('data-held') || cell.hasAttribute('data-leaving')) return [];
        const now = cell.getBoundingClientRect();
        const dx = old.left - now.left;
        const dy = old.top - now.top;
        if (Math.abs(dx) + Math.abs(dy) + Math.abs(old.width - now.width) + Math.abs(old.height - now.height) < .5) return [];
        // Interpolate the box instead of scaling glyphs and photos.
        return [{
          target: cell,
          frames: [
            { transform: `translate(${dx}px, ${dy}px)`, width: `${old.width}px`, height: `${old.height}px` },
            { transform: 'none', width: `${now.width}px`, height: `${now.height}px` },
          ],
          timing: { duration: this.#selected === id ? 210 : 185, delay: this.#leaving ? 200 : 0,
            easing: 'cubic-bezier(.15,.7,.25,1)', fill: 'backwards' as const },
        }];
      });
      if (entries.length) void this.#reflow.play(this, entries);
    }
    this.#before.clear();
    this.#pan();
  }

  #resizeHandle(tile: Position) {
    const next = this.#next(tile);
    if (next === tile.size) return nothing;
    const rotation = tile.size === 'wide' && next === 'medium' ? -45 : next === 'small' ? 0
      : tile.size === 'medium' ? 135 : 180;
    return html`
      <button type="button" class="handle resize" part="resize" aria-label=${`Resize ${this.#name(tile.id)} to ${next}`}
        @click=${(event: MouseEvent) => {
          if (this.resizeTile(tile.id) && !this.#selected && event.detail) this.#guardResize(event);
        }}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path transform=${`rotate(${rotation} 12 12)`} d="M19.5 19.5 5 5 M5 17 V5 H17"/>
        </svg>
      </button>
    `;
  }

  // Reflow can put a link under the second press of a double click. A press
  // outside the board (for example, Reset) ends that sequence too.
  #guardResize({ clientX, clientY, timeStamp }: MouseEvent) {
    const options = { capture: true, once: true, signal: this.#events?.signal };
    const guard = (event: MouseEvent) => {
      if (this.#selected || !event.composedPath().includes(this)) return;
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (event.type === 'click' && !event.detail) return;
      if (event.timeStamp - timeStamp > 500 || Math.hypot(event.clientX - clientX, event.clientY - clientY) > 5) return;
      event.preventDefault();
      event.stopImmediatePropagation();
    };
    this.ownerDocument.addEventListener('pointerdown', guard, options);
    this.ownerDocument.addEventListener('click', guard, options);
  }

  #handles(tile: Position, nested: boolean) {
    const id = tile.id;
    const name = this.#name(id);
    return html`
      <button type="button" class="handle unpin" part="unpin" aria-label=${`Unpin ${name}`}
        @click=${() => this.unpin(id)}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path transform="rotate(45 12 12)" d="M7 2h10v2l-1 1v6l3 2v2H13v5l-1 2-1-2v-5H5v-2l3-2V5L7 4Z"/>
          <path d="M2 3.8 3.8 2 22 20.2 20.2 22Z"/>
        </svg>
      </button>
      ${this.#resizeHandle(tile)}
      ${nested ? html`
        <button type="button" class="handle extract" part="extract" aria-label=${`Move ${name} out of folder`}
          @click=${() => this.moveOut(id)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 20H4V12 M12 15V4 M6 10L12 4 18 10"/></svg>
        </button>
      ` : nothing}
    `;
  }

  #folder(folder: MetroTileFolder) {
    const open = folder.id === this.#open;
    const columns = folder.size === 'wide' ? 4 : 2;
    return html`
      <button type="button" part="folder" class="folder" aria-label=${folder.title} aria-expanded=${String(open)}>
        <span class="mini" aria-hidden="true" inert style=${styleMap({ '--mini-columns': String(columns) })}>
          ${folder.tiles.slice(0, columns * 2).map(t => html`<span><span class="thumb">${open
            ? this.#name(t.id).slice(0, 1)
            : html`<slot data-id=${t.id}></slot>`}</span></span>`)}
        </span>
        ${folder.size !== 'small' ? html`<span class="title">${folder.title}</span>` : nothing}
      </button>
    `;
  }

  #cell(tile: Position, row: number, nested: boolean) {
    const { id } = tile;
    const current = this.#selected === id;
    const held = !!this.#drag?.preview && current;
    const leaving = this.#leaving?.id === id;
    const node = this.#tiles.get(id);
    const fallback = !this.#selected && !isFolder(tile) && node?.href == null;
    const x = held ? this.#drag!.at.tile.x : tile.x;
    const y = held ? this.#drag!.at.tile.y + (row - tile.y) : row;
    const style = {
      gridColumn: `${x + 1} / span ${width(tile)}`,
      gridRow: `${y + 1} / span ${height(tile)}`,
      '--x': String(x), '--y': String(y),
    };
    return html`
      <div class="cell" data-id=${id} part="cell" style=${styleMap(style)}
        ?data-current=${current} ?data-held=${held} ?data-leaving=${leaving} ?inert=${leaving}
        ?data-start=${x === 0} ?data-end=${x + width(tile) === this.#columns}
        ?data-target=${this.#drag?.target === id} ?data-grouping=${held && !!this.#drag?.target}
        @keydown=${(e: KeyboardEvent) => this.#key(e, id)}
        @pointerdown=${(e: PointerEvent) => this.#press(e, id)}
        @click=${(e: MouseEvent) => this.#click(e, id)}>
        <div class="visual">
          <div class="art" ?inert=${!!this.#selected} ?data-wall=${!!this.wallpaper && !node?.hasAttribute('opaque')}
            tabindex=${ifDefined(fallback ? '0' : undefined)} role=${ifDefined(fallback ? 'button' : undefined)}
            aria-label=${ifDefined(fallback ? this.#name(id) : undefined)}>
            ${isFolder(tile) ? this.#folder(tile) : html`<slot data-id=${id}></slot>`}
          </div>
          ${this.#selected ? html`<button type="button" class="grab" part="grab" aria-label=${`Move ${this.#name(id)}`}
            aria-pressed=${String(current)} aria-describedby="instructions"></button>` : nothing}
          ${current && !held ? this.#handles(tile, nested) : nothing}
          ${!this.#selected && !leaving && this.resizeHandle === 'hover' ? this.#resizeHandle(tile) : nothing}
        </div>
      </div>
    `;
  }

  protected override render() {
    const items = (this.#drag?.target ? undefined : this.#drag?.preview) ?? this.#items;
    const folder = items.find(t => t.id === this.#open && isFolder(t)) as MetroTileFolder | undefined;
    const boundary = folder ? folderBoundary(items, folder) : Infinity;
    const extra = folder ? rows(folder.tiles) + 1 : 0;
    const cells = items.map(tile => ({ tile, row: tile.y < boundary ? tile.y : tile.y + extra, nested: false }));
    if (folder) cells.push(...folder.tiles.map(tile => ({ tile, row: tile.y + boundary + 1, nested: true })));
    if (this.#leaving) cells.push({ tile: this.#leaving, row: this.#leaving.y, nested: false });
    cells.sort((a, b) => a.row - b.row || a.tile.x - b.tile.x);
    return html`
      <div class="stage" style=${styleMap({
        '--metro-tile-size': this.tileSize && Number.isFinite(this.tileSize) && this.tileSize > 0 ? `${this.tileSize}px` : null,
      })}>
        ${this.columns === 'auto' ? html`<div class="ruler" aria-hidden="true"></div>` : nothing}
        <div class="grid" part="grid" ?data-editing=${!!this.#selected} ?data-auto=${this.columns === 'auto'}
          style=${styleMap({ '--columns': String(this.#columns), '--rows': String(rows(items) + extra),
            '--wall': this.wallpaper ? `url(${JSON.stringify(this.wallpaper)})` : null })}
          @dragstart=${(e: DragEvent) => { if (this.editable) e.preventDefault(); }}
          @contextmenu=${(e: MouseEvent) => { if (this.editable && (this.#gesture || this.#selected)) e.preventDefault(); }}
          @click=${(e: MouseEvent) => { if (e.target === e.currentTarget) this.done(); }}>
          ${repeat(cells, item => item.tile.id, ({ tile, row, nested }) => this.#cell(tile, row, nested))}
          ${folder ? html`
            <div class="heading" part="folder-heading" style=${styleMap({ gridRow: String(boundary + 1) })}>
              <input aria-label="Folder name" .value=${folder.title} ?readonly=${!this.editable}
                @change=${(e: Event) => {
                  const input = e.target as HTMLInputElement;
                  if (!this.renameFolder(folder.id, input.value)) input.value = folder.title;
                }}
                @keydown=${(e: KeyboardEvent) => {
                  if (e.key === 'Escape') (e.target as HTMLInputElement).value = folder.title;
                  if (e.key === 'Enter' || e.key === 'Escape') (e.target as HTMLInputElement).blur();
                }}>
              <button type="button" @click=${() => this.toggleFolder(folder.id)}>Close</button>
            </div>
          ` : nothing}
        </div>
      </div>
      <span class="sr" id="instructions">Move with the arrow keys. Press R to resize, Delete to unpin, or Escape to finish.
        ${this.folders ? 'Use Shift and an arrow key to group adjacent tiles. Press U to move a tile out of a folder.' : nothing}</span>
      <span class="sr" role="status">${this.#status}</span>
    `;
  }
}

defineElement('metro-tile-board', MetroTileBoard);

declare global {
  interface HTMLElementTagNameMap { 'metro-tile-board': MetroTileBoard; }
}
