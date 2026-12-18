interface TileDragCallbacks {
  select(): void;
  move(x: number, y: number): void;
  end(cancelled: boolean): void;
}

function scrollParent(host: HTMLElement): Element | null {
  for (let node: Node | null = host.parentNode; node;) {
    if (node instanceof Element && /auto|scroll/.test(getComputedStyle(node).overflowY)
        && node.scrollHeight > node.clientHeight) return node;
    node = node instanceof ShadowRoot ? node.host : node.parentNode;
  }
  return null;
}

/** One pointer session. Ordinary touches keep native scrolling until the hold succeeds. */
export class TileGesture {
  readonly #events = new AbortController();
  readonly #view: Window;
  readonly #parent: Element | null;
  readonly #timer: number;
  #frame = 0;
  #held = false;
  #dragging = false;
  #x: number;
  #y: number;

  constructor(private host: HTMLElement, private start: PointerEvent, private editing: boolean,
    private callbacks: TileDragCallbacks) {
    this.#x = start.clientX;
    this.#y = start.clientY;
    this.#view = host.ownerDocument.defaultView!;
    this.#parent = scrollParent(host);
    const options = { capture: true, signal: this.#events.signal };
    const doc = host.ownerDocument;
    doc.addEventListener('pointermove', this.#move, options);
    doc.addEventListener('pointerup', this.#up, options);
    doc.addEventListener('pointercancel', this.#up, options);
    host.addEventListener('lostpointercapture', event => {
      if (event.composedPath()[0] === host && event.pointerId === start.pointerId) this.cancel();
    }, options);
    doc.addEventListener('pointerdown', e => { if (!e.isPrimary) this.cancel(); }, options);
    doc.addEventListener('touchmove', e => {
      if (this.#held && e.cancelable) e.preventDefault();
    }, { ...options, passive: false });
    doc.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        this.cancel();
      }
    }, options);
    doc.addEventListener('visibilitychange', () => { if (doc.hidden) this.cancel(); }, options);
    this.#view.addEventListener('blur', () => this.cancel(), { signal: options.signal });
    this.#timer = this.#view.setTimeout(() => this.#lift(), 380);
  }

  get held() { return this.#held; }
  get dragging() { return this.#dragging; }
  cancel() { this.#finish(true); }

  #lift() {
    if (this.#held) return;
    this.#held = true;
    this.#view.clearTimeout(this.#timer);
    // Retarget only a successful hold. Normal taps must still reach a native link.
    if (this.host.isConnected && this.host.hasPointerCapture(this.start.pointerId) === false) {
      try { this.host.setPointerCapture(this.start.pointerId); } catch { /* The pointer has left this window. */ }
    }
    this.callbacks.select();
  }

  #move = (event: PointerEvent) => {
    if (event.pointerId !== this.start.pointerId) return;
    this.#x = event.clientX;
    this.#y = event.clientY;
    if (!this.#dragging) {
      if (Math.hypot(this.#x - this.start.clientX, this.#y - this.start.clientY) < 7) return;
      if (!this.#held && !this.editing && event.pointerType !== 'mouse') {
        this.cancel();
        return;
      }
      this.#lift();
      this.#dragging = true;
    }
    if (!this.#frame) this.#frame = this.#view.requestAnimationFrame(this.#tick);
  };

  #tick = () => {
    this.#frame = 0;
    this.callbacks.move(this.#x, this.#y);
    const area = this.#parent?.getBoundingClientRect();
    const top = Math.max(0, area?.top ?? 0);
    const bottom = Math.min(this.#view.innerHeight, area?.bottom ?? Infinity);
    const delta = this.#y < top + 44 ? -9 : this.#y > bottom - 44 ? 9 : 0;
    if (!delta) return;
    const container = this.#parent ?? this.host.ownerDocument.scrollingElement;
    if (!container) return;
    const old = container.scrollTop;
    container.scrollTop += delta;
    if (container.scrollTop !== old) this.#frame = this.#view.requestAnimationFrame(this.#tick);
  };

  #up = (event: PointerEvent) => {
    if (event.pointerId !== this.start.pointerId) return;
    if (this.#dragging && event.type === 'pointerup') this.callbacks.move(event.clientX, event.clientY);
    this.#finish(event.type !== 'pointerup');
  };

  #finish(cancelled: boolean) {
    if (this.#events.signal.aborted) return;
    this.#events.abort();
    this.#view.clearTimeout(this.#timer);
    this.#view.cancelAnimationFrame(this.#frame);
    if (this.host.hasPointerCapture(this.start.pointerId)) this.host.releasePointerCapture(this.start.pointerId);
    this.callbacks.end(cancelled);
  }
}
