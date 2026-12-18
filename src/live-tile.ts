import { LitElement, css, html, nothing, type PropertyValues } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { defineElement } from './define.js';
import './icon.js';
import type { MetroIconName } from './icon.js';
import './tile.js';
import type { MetroTileSize } from './tile.js';
import { metroTheme } from './theme.js';

export type MetroLiveTileMode = 'flip' | 'cycle' | 'iconic' | 'mosaic';
export type MetroLiveTileSize = MetroTileSize | 'default' | 'large';

export interface MetroLiveTileFrame {
  /** Optional visible caption. The accessible name of the destination stays constant. */
  readonly label?: string;
  readonly title?: string;
  readonly text?: string;
  readonly image?: string;
  readonly icon?: string;
  readonly iconName?: MetroIconName;
}

export interface MetroLiveTileFields {
  readonly front?: MetroLiveTileFrame | null;
  readonly back?: MetroLiveTileFrame | null;
  readonly frames?: readonly MetroLiveTileFrame[] | null;
  readonly count?: number | null;
  readonly status?: string | null;
}

export interface MetroLiveTileContent extends MetroLiveTileFields {
  readonly version: number;
  readonly sizes?: Partial<Readonly<Record<MetroLiveTileSize, MetroLiveTileFields | null>>> | null;
}

const sizes: MetroLiveTileSize[] = ['small', 'default', 'medium', 'wide', 'large'];
let nextPhase = 0;

function resolveFields(base: MetroLiveTileFields, changes: MetroLiveTileFields): MetroLiveTileFields {
  return {
    front: changes.front === undefined ? base.front : changes.front,
    back: changes.back === undefined ? base.back : changes.back,
    frames: changes.frames === undefined ? base.frames : changes.frames,
    count: changes.count === undefined ? base.count : changes.count,
    status: changes.status === undefined ? base.status : changes.status,
  };
}

function copyFields(base: MetroLiveTileFields, changes: MetroLiveTileFields): MetroLiveTileFields {
  const fields = resolveFields(base, changes);
  return Object.freeze({
    ...fields,
    front: changes.front ? Object.freeze({ ...changes.front }) : fields.front,
    back: changes.back ? Object.freeze({ ...changes.back }) : fields.back,
    frames: changes.frames ? Object.freeze(changes.frames.map(frame => Object.freeze({ ...frame }))) : fields.frames,
  });
}

export class MetroLiveTile extends LitElement {
  static override properties = {
    href: { type: String },
    target: { type: String },
    rel: { type: String },
    label: { type: String },
    size: { type: String, reflect: true },
    mode: { type: String, reflect: true },
    paused: { type: Boolean, reflect: true },
    pan: { type: Boolean, reflect: true },
    interval: { type: Number },
    content: { attribute: false, noAccessor: true },
  };

  static override styles = [metroTheme, css`
    :host { display: inline-block; max-inline-size: 100%; vertical-align: top; }
    :host([hidden]) { display: none; }
    metro-tile { inline-size: var(--_metro-live-tile-width, var(--metro-tile-width, 10.5rem)); }
    :host([size="small"]) { --_metro-live-tile-width: var(--metro-tile-width, 5rem); }
    :host([size="wide"]), :host([size="large"]) { --_metro-live-tile-width: var(--metro-tile-width, 21.5rem); }

    .visual, .flip, .face { box-sizing: border-box; inline-size: 100%; block-size: 100%; min-block-size: 0; }
    metro-tile::part(label) { display: none; }
    .visual { display: grid; perspective: 36rem; position: relative; container-type: inline-size; }
    .visual, .flip { grid-template: minmax(0, 1fr) / minmax(0, 1fr); }
    .flip {
      --turn: var(--metro-tile-flip-motion, var(--_metro-live-tile-flip-motion, 750ms));
      display: grid;
      transform: rotateX(0deg);
      transform-style: preserve-3d;
      transition: transform var(--turn) ease-in-out;
    }
    .flip[data-back] { transform: rotateX(180deg); }
    /* A transformed ancestor can flatten the faces in Firefox and WebKit.
       Switch visibility edge-on so the back never paints through the front. */
    .flip .face { backface-visibility: hidden; transition: visibility 0s linear calc(var(--turn) / 2); }
    .flip[data-back] .flip-front, .flip:not([data-back]) .flip-back { visibility: hidden; }
    .flip-back { transform: rotateX(180deg); }

    .face { grid-area: 1 / 1; position: relative; display: grid; align-content: center; place-items: center; overflow: hidden; }
    .face:has(.caption) { padding-block-end: 1.15rem; }
    .caption {
      position: absolute;
      inset-inline: 0;
      inset-block-end: 0;
      font-size: .875rem;
      line-height: 1.25;
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
    }
    .face[data-image] { align-content: end; }
    .face[data-image]::after { content: ''; position: absolute; inset: 0; background: linear-gradient(transparent 55%, #000b); }
    .face p { z-index: 1; margin: 0; max-inline-size: 100%; overflow-wrap: anywhere; }
    img { position: absolute; inset: 0; inline-size: 100%; block-size: 100%; object-fit: cover; }
    .icon { font-size: var(--metro-live-icon-size, 2.25rem); line-height: 1; }
    .title { font-size: 1rem; font-weight: 500; }
    .text { font-size: .75rem; }
    :host([size="small"]) :is(.text, .caption, .face:has(.icon) .title) { display: none; }
    :host([size="small"]) .face { padding: 0; align-content: center; }
    :host([size="small"]) .icon { font-size: 1.5rem; }

    .count {
      position: absolute;
      z-index: 2;
      inset-block-start: 0;
      inset-inline-end: 0;
      padding-inline: .25rem;
      background: var(--metro-tile-count-bg, #000);
      color: var(--metro-tile-count-fg, #fff);
      border-radius: 50%;
      min-inline-size: 1.35em;
      text-align: center;
      box-sizing: border-box;
      font-size: 1.25rem;
      line-height: 1.35;
    }
    :host([mode="iconic"]) .face:has(.icon) { grid-auto-flow: column; justify-content: center; gap: .25rem; }
    :host([mode="iconic"]) .face:has(.icon) .title { display: none; }
    :host([mode="iconic"]) .face:has(.icon) .count, :host([size="small"]) .face:has(.icon) .count {
      position: static;
      min-inline-size: 0;
      padding: 0;
      font-size: 1.85rem;
      font-weight: 300;
      color: inherit;
      background: none;
    }
    :host([size="small"]) .face:has(.icon) { grid-auto-flow: column; justify-content: center; gap: .1em; }
    :host([size="small"]) .face:has(.icon) .count { font-size: 1rem; }
    @container (width < 95px) {
      .count { font-size: .9rem; }
      .icon { font-size: 1.5rem; }
      .face .title { font-size: .875rem; }
    }
    @container (width < 50px) {
      :host([size="small"]) .icon { font-size: min(1.35rem, 42cqw); --metro-icon-size: 1.1em; }
      :host([size="small"]) .face:has(.icon) .count { font-size: min(1rem, 36cqw); }
    }
    .mosaic { display: grid; gap: 2px; min-inline-size: 0; min-block-size: 0; grid-auto-rows: minmax(0, 1fr); }
    .mosaic .face { grid-area: auto; }
    .mosaic .face::after { display: none; }
    .mosaic .icon { font-size: 1.25rem; }
    .mosaic .title { font-size: .75rem; }
    .mosaic .text { display: none; }
    :host([pan]) .cycle img { animation: metro-tile-pan var(--pan-duration) ease-in-out both; }
    @keyframes metro-tile-pan { from { transform: scale(1.16) translateY(-5%); } to { transform: scale(1.16) translateY(5%); } }
    .cycle { animation: metro-tile-fade var(--_metro-motion) ease-out; }
    @keyframes metro-tile-fade { from { opacity: .4; } }

    :host(:is([paused], :focus-within)) :is(.flip, .flip .face) { transition: none; }
    :host(:is([paused], :focus-within)) .cycle, :host(:is([paused], :focus-within)) .cycle img { animation: none; }

    .status {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
    @media (prefers-reduced-motion: reduce) {
      .flip, .flip .face { transition: none; }
      .cycle, :host([pan]) .cycle img { animation: none; }
    }
  `];

  declare href: string | null;
  declare target: string | null;
  declare rel: string | null;
  declare label: string;
  declare size: MetroLiveTileSize;
  declare mode: MetroLiveTileMode;
  declare paused: boolean;
  declare pan: boolean;
  declare interval: number;

  #content: MetroLiveTileContent | null = null;
  #version = -1;
  #frame = 0;
  #phase = (nextPhase++ % 7) * 90;
  #visible = false;
  #timer?: number;
  #motion?: MediaQueryList;
  #events?: AbortController;
  #observer?: IntersectionObserver;

  constructor() {
    super();
    this.href = null;
    this.target = null;
    this.rel = null;
    this.label = '';
    this.size = 'medium';
    this.mode = 'flip';
    this.paused = false;
    this.pan = false;
    this.interval = 5000;
  }

  get version(): number { return this.#version; }
  get frameIndex(): number { return this.#frame; }
  get content(): MetroLiveTileContent | null { return this.#content; }

  set content(value: MetroLiveTileContent | null) {
    if (value != null) this.publish(value);
    else if (this.#content) {
      const previous = this.#content;
      this.#content = null;
      this.#frame = 0;
      this.#clearTimer();
      this.requestUpdate('content', previous);
    }
  }

  publish(update: MetroLiveTileContent): boolean {
    if (!Number.isSafeInteger(update.version) || update.version < 0 || update.version <= this.#version) return false;
    const previous = this.#content;
    const variants: Partial<Record<MetroLiveTileSize, MetroLiveTileFields | null>> = update.sizes === null ? {} : { ...previous?.sizes };
    for (const size of sizes) {
      const replacement = update.sizes?.[size];
      if (replacement === null) delete variants[size];
      else if (replacement) variants[size] = copyFields(variants[size] ?? {}, replacement);
    }
    this.#content = Object.freeze({ ...copyFields(previous ?? {}, update), version: update.version, sizes: Object.freeze(variants) });
    this.#version = update.version;
    const before = this.#fields(previous);
    const after = this.#fields();
    const sequenceChanged = this.mode === 'cycle' || this.mode === 'mosaic' ? before.frames !== after.frames
      : this.mode === 'flip' && (before.front !== after.front || before.back !== after.back);
    if (sequenceChanged) {
      this.#frame = 0;
      this.#clearTimer();
    }
    this.requestUpdate('content', previous);
    return true;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.#events = new AbortController();
    const options = { signal: this.#events.signal };
    this.#motion = this.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: reduce)');
    this.#motion?.addEventListener('change', this.#onMotion, options);
    this.ownerDocument.addEventListener('visibilitychange', this.#schedule, options);
    this.addEventListener('focusin', this.#schedule, options);
    this.addEventListener('focusout', () => queueMicrotask(this.#schedule), options);
    this.#observer = new IntersectionObserver(([entry]) => {
      this.#visible = entry.isIntersecting && entry.intersectionRatio > 0;
      this.#schedule();
    });
    this.#observer.observe(this);
    this.requestUpdate();
  }

  override disconnectedCallback(): void {
    this.#observer?.disconnect();
    this.#events?.abort();
    this.#visible = false;
    this.#clearTimer();
    super.disconnectedCallback();
  }

  override focus(options?: FocusOptions): void {
    this.shadowRoot?.querySelector('metro-tile')?.shadowRoot?.querySelector('a')?.focus(options);
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    const sequenceChanged = changed.has('size') || changed.has('mode');
    if (sequenceChanged) this.#frame = 0;
    if (sequenceChanged || changed.has('interval')) this.#clearTimer();
  }

  protected override updated(): void { this.#schedule(); }

  #fields(content = this.#content): MetroLiveTileFields {
    return resolveFields(content ?? {}, content?.sizes?.[this.size] ?? {});
  }

  #clearTimer(): void {
    if (this.#timer !== undefined) this.ownerDocument.defaultView?.clearTimeout(this.#timer);
    this.#timer = undefined;
  }

  #onMotion = () => {
    if (this.#motion?.matches) { this.#frame = 0; this.requestUpdate(); }
    this.#schedule();
  };

  #canAnimate(): boolean {
    return this.isConnected && this.#visible && !this.hidden && !this.paused && !this.#motion?.matches
      && !this.ownerDocument.hidden && !this.matches(':focus-within');
  }

  get #interval() {
    return Number.isFinite(this.interval) ? Math.min(60000, Math.max(1000, this.interval)) : 5000;
  }

  #schedule = () => {
    if (!this.#canAnimate()) {
      this.#clearTimer();
      return;
    }
    if (this.#timer !== undefined) return;
    const fields = this.#fields();
    const images = fields.frames?.length ?? 0;
    const length = this.mode === 'mosaic' && images > 1 ? images * this.#cells(images)
      : this.mode === 'cycle' ? images : this.mode === 'flip' && this.size !== 'small' && fields.back ? 2 : 0;
    if (length < 2) return;
    this.#timer = this.ownerDocument.defaultView?.setTimeout(() => {
      this.#timer = undefined;
      if (!this.#canAnimate()) return;
      this.#phase = 0;
      this.#frame = (this.#frame + 1) % length;
      this.requestUpdate();
    }, this.#interval + this.#phase);
  };

  #cells(length: number) {
    const limit = this.size === 'small' ? 4 : this.size === 'wide' || this.size === 'large' ? 8 : 9;
    return length < 4 ? length : length < limit ? 4 : limit;
  }

  #mosaic(frames: readonly MetroLiveTileFrame[]) {
    const cells = this.#cells(frames.length);
    const columns = cells <= 3 ? cells : cells === 8 ? 4 : cells === 9 ? 3 : 2;
    // Replace one cell per tick. The other cells keep their DOM and do not restart their animations.
    return html`<div class="mosaic" part="mosaic" style=${`grid-template-columns:repeat(${columns},minmax(0,1fr))`}>
      ${Array.from({ length: cells }, (_, i) => {
        const changes = Math.ceil((this.#frame - i) / cells);
        const index = (i + changes * (cells === frames.length ? 1 : cells)) % frames.length;
        return repeat([index], key => key, () => this.#face(frames[index], 'cycle'));
      })}
    </div>`;
  }

  #face(frame?: MetroLiveTileFrame | null, kind = '', count = 0, caption?: string) {
    const label = this.mode === 'mosaic' ? '' : frame?.label ?? caption;
    return html`
      <div class=${`face ${kind}`} part="frame" ?data-image=${Boolean(frame?.image)}>
        ${frame?.image ? html`<img alt="" src=${frame.image} part="image">` : nothing}
        ${frame?.iconName || frame?.icon ? html`<p class="icon" part="icon">${frame?.iconName
          ? html`<metro-icon name=${frame.iconName}></metro-icon>` : frame?.icon}</p>` : nothing}
        ${frame?.title ? html`<p class="title" part="title">${frame.title}</p>` : nothing}
        ${frame?.text ? html`<p class="text" part="text">${frame.text}</p>` : nothing}
        ${label ? html`<p class="caption" part="label">${label}</p>` : nothing}
        ${count > 0 ? html`<span class="count" part="count">${count}</span>` : nothing}
      </div>
    `;
  }

  protected override render() {
    const fields = this.#fields();
    const first = this.mode === 'cycle' || this.mode === 'mosaic' ? fields.frames?.[0] ?? fields.front : fields.front;
    // The destination name and announcements stay independent of the animated frame.
    const name = this.label || first?.title || 'Tile';
    const rawCount = fields.count ?? 0;
    const count = Number.isFinite(rawCount) ? Math.min(99, Math.max(0, Math.floor(rawCount))) : 0;
    const status = fields.status ?? (count > 0 ? `${count} ${count === 1 ? 'notification' : 'notifications'}` : '');
    const baseSize = this.size === 'large' ? 'wide' : this.size === 'default' ? 'medium' : this.size;
    const frame = this.mode === 'cycle' ? fields.frames?.[this.#frame] ?? first : first;
    return html`
      <metro-tile .href=${this.href} .target=${this.target} .rel=${this.rel} .size=${baseSize} .label=${name}
        exportparts="surface,content">
        <div class="visual" part="visual" aria-hidden="true" style=${`--pan-duration: ${this.#interval}ms`}>
          ${this.mode === 'flip' && this.size !== 'small' && fields.back ? html`
            <div class="flip" ?data-back=${this.#frame === 1}>
              ${this.#face(first, 'flip-front', count, this.label)}${this.#face(fields.back, 'flip-back', 0, this.label)}
            </div>
          ` : this.mode === 'mosaic' && fields.frames?.length ? this.#mosaic(fields.frames)
            : this.mode === 'cycle' ? repeat([this.#frame], index => index, () => this.#face(frame, 'cycle', count, this.label))
            : this.#face(frame ?? { title: name }, '', count, this.label && frame ? this.label : '')}
        </div>
      </metro-tile>
      <span class="status" role="status" part="status">${status}</span>
    `;
  }
}

defineElement('metro-live-tile', MetroLiveTile);

declare global {
  interface HTMLElementTagNameMap { 'metro-live-tile': MetroLiveTile; }
}
