import { css } from 'lit';

export const tileBoardStyles = css`
  :host {
    display: block;
    box-sizing: border-box;
    min-inline-size: 0;
    color: var(--_metro-fg);
  }
  :host([hidden]) { display: none; }
  :host([editable]), :host([resize-handle="hover"]) { padding: var(--metro-board-padding, 24px); overflow: clip; }
  .stage { container-type: inline-size; position: relative; }
  .ruler, .grid { --spacing: max(0px, var(--metro-tile-gap, clamp(4px, 2cqw, 12px))); }
  /* Observe the two CSS lengths as well as the container. A theme can change either. */
  .ruler {
    position: absolute;
    inset: 0 auto auto 0;
    visibility: hidden;
    pointer-events: none;
    inline-size: min(100%, max(1px, var(--metro-tile-size, 5rem)));
    block-size: min(12.5cqw, var(--spacing));
  }
  .grid {
    display: grid;
    isolation: isolate;
    position: relative;
    --gap: min(var(--spacing), calc(50cqw / var(--columns)));
    --board-width: min(100cqw, calc((max(1px, var(--metro-tile-size, 100cqw)) + var(--gap)) * var(--columns) - var(--gap)));
    --pitch: calc((var(--board-width) + var(--gap)) / var(--columns));
    --unit: calc(var(--pitch) - var(--gap));
    inline-size: var(--board-width);
    grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
    grid-auto-rows: var(--unit);
    gap: var(--gap);
    touch-action: pan-y pinch-zoom;
  }
  .grid[data-auto] { --board-width: 100cqw; }
  .cell {
    min-block-size: 0;
    min-inline-size: 0;
    position: relative;
    z-index: 1;
    -webkit-tap-highlight-color: transparent;
  }
  :host([editable]) .cell {
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
  }
  .visual, .art, .grab, .folder {
    position: absolute;
    inset: 0;
    inline-size: 100%;
    block-size: 100%;
    box-sizing: border-box;
  }
  .visual { transition: transform 165ms ease-out, opacity 165ms ease-out; }
  .grid[data-editing] .cell:not([data-current], [data-target]) .visual {
    opacity: .48;
    transform: scale(.94);
  }
  .cell[data-current] { z-index: 3; }
  .cell[data-current] .visual { transform: scale(1.025); }
  .cell[data-end]:dir(ltr) .visual, .cell[data-start]:dir(rtl) .visual { transform-origin: right center; }
  .cell[data-current][data-end][data-start] .visual { transform-origin: right center; transform: scale(1.012); }
  .cell[data-held] { z-index: 5; pointer-events: none; }
  .cell[data-held] .visual { transform: scale(1.055); opacity: .93; }
  .cell[data-target] .art { outline: 3px solid var(--_metro-focus); outline-offset: 2px; }
  .cell[data-target] .visual { transform: scale(.86); }
  .cell[data-grouping] .visual::after {
    content: "+";
    position: absolute;
    inset: 0;
    background: #000a;
    color: #fff;
    border: 2px solid;
    display: grid;
    place-items: center;
    font: 300 min(3rem, var(--unit)) / 1 var(--_metro-font);
  }
  .cell:focus-within:not([data-current]) { z-index: 2; }
  .art { isolation: isolate; }
  .art[data-wall]::before {
    content: "";
    position: absolute;
    z-index: -1;
    inset: 0;
    background: linear-gradient(#0003, #0003), var(--wall) center / cover no-repeat;
    /* A single photograph seen through multiple windows. Keep its crop during a drag. */
    inline-size: var(--board-width);
    block-size: calc(var(--rows) * var(--pitch) + 64px);
    inset-inline-start: calc(-1 * var(--x) * var(--pitch));
    inset-block-start: calc(-1 * var(--y) * var(--pitch) - var(--pan, 32px));
  }
  .art[data-wall] { --_metro-board-fill: transparent; overflow: clip; }
  .art[data-wall]:focus-within { outline: 2px solid var(--_metro-focus); outline-offset: 2px; }
  ::slotted(*) {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    --metro-tile-width: 100%;
    --_metro-board-height: 100%;
    --metro-tile-aspect: auto;
    --metro-tile-padding: min(clamp(4px, 2.5cqw, 12px), calc(var(--unit) * .18));
  }
  button, input {
    color: inherit;
    background: none;
    font: inherit;
    padding: 0;
    border: 0;
    border-radius: 0;
    min-inline-size: 0;
  }
  button { cursor: pointer; }
  :focus-visible { outline: 2px solid var(--_metro-focus); outline-offset: 2px; }
  .grab { cursor: grab; z-index: 1; touch-action: none; }
  .handle {
    display: grid;
    place-items: center;
    position: absolute;
    right: 0;
    z-index: 2;
    width: min(44px, var(--unit));
    aspect-ratio: 1;
    touch-action: manipulation;
  }
  .handle svg {
    display: block;
    width: 82%;
    box-sizing: border-box;
    padding: 10%;
    border: 2px solid;
    border-radius: 50%;
    color: var(--metro-handle-fg, white);
    background-color: var(--metro-handle-bg, black);
    fill: currentColor;
  }
  .handle:active svg { color: black; background: white; }
  .handle:focus-visible { outline-offset: 0; border-radius: 50%; }
  .unpin { top: 0; transform: translate(50%, -50%); }
  .resize { bottom: 0; transform: translate(50%, 50%); }
  /* Keep the same corner and hit target as the edit handle. */
  .grid:not([data-editing]) .resize { opacity: 0; pointer-events: none; }
  .grid:not([data-editing]) .resize:focus-visible { opacity: 1; pointer-events: auto; }
  @media (hover: hover) and (pointer: fine) {
    .grid:not([data-editing]) .cell:hover .resize { opacity: 1; pointer-events: auto; }
    .grid:not([data-editing]) .cell:hover:has(.resize) { z-index: 3; }
  }
  .extract { left: 0; top: 0; transform: translate(-50%, -50%); }
  .resize path, .extract path { stroke: currentColor; stroke-width: 3; fill: none; }
  .cell[data-leaving] { pointer-events: none; z-index: 1; }
  .cell[data-leaving] .visual { animation: depart 180ms ease-in forwards; }
  @container (width > 48rem) {
    .cell[data-current] .visual, .cell[data-current][data-end][data-start] .visual { transform: translateY(-2px); }
  }
  @keyframes depart { to { opacity: 0; transform: scale(.55); } }
  .folder {
    color: var(--_metro-on-accent);
    background: var(--_metro-accent);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    text-align: start;
    gap: 5px;
    padding: clamp(4px, 2cqw, 10px);
  }
  .mini {
    display: grid;
    flex: 1;
    min-block-size: 0;
    inline-size: 100%;
    grid-template-columns: repeat(var(--mini-columns), 1fr);
    grid-template-rows: repeat(2, minmax(0, 1fr));
    gap: 4px;
    pointer-events: none;
  }
  .mini > span { overflow: hidden; background: #fff3; }
  .mini .thumb {
    inline-size: 400%;
    block-size: 400%;
    transform-origin: top left;
    transform: scale(.25);
    display: grid;
    place-items: center;
    font-size: 3rem;
  }
  .title { inline-size: 100%; font-size: .875rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .folder[aria-expanded=true] { outline: 2px solid currentColor; outline-offset: -2px; }
  .heading {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: .75rem;
    border-block-start: 2px solid var(--_metro-accent);
  }
  .heading input { flex: 1; font-size: clamp(1rem, 6cqw, 1.6rem); font-weight: 300; }
  .heading button { min-block-size: 36px; }
  .sr {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    clip-path: inset(50%);
    overflow: hidden;
    white-space: nowrap;
  }
  @media (prefers-reduced-motion: reduce) {
    .cell .visual { transition: none; animation: none; }
  }
  @media (forced-colors: active) {
    .handle svg { color: ButtonText; background: ButtonFace; }
    .cell[data-current] .visual { outline: 2px solid Highlight; }
    .cell[data-target] .art { outline-color: Highlight; }
    .art[data-wall]::before { display: none; }
  }
`;
