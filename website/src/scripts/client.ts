import { MetroButton } from 'relict-metro-ui/button';
import 'relict-metro-ui/expander';
import 'relict-metro-ui/long-list-selector';
import 'relict-metro-ui/icon';
import 'relict-metro-ui/tile';
import 'relict-metro-ui/text-box';
import 'relict-metro-ui/checkbox';
import 'relict-metro-ui/toggle-switch';
import 'relict-metro-ui/slider';
import 'relict-metro-ui/pivot';
import { navigate } from 'astro:transitions/client';
import type { MetroTextBox } from 'relict-metro-ui/text-box';
import { withBase } from '../lib/paths';
import { find } from './search';

let searchGeneration = 0;
let pageController: AbortController | undefined;
let searchTimer: ReturnType<typeof setTimeout> | undefined;
let searchSource: HTMLElement | undefined;

function setTheme(theme: string) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('relict-docs-theme', theme); } catch {}
  updateThemeLabel();
}

function updateThemeLabel() {
  const control = document.querySelector<MetroButton>('metro-button[data-action="theme"]');
  if (control) control.label = document.documentElement.dataset.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
}

function openSearch(source?: HTMLElement) {
  const dialog = document.querySelector<HTMLDialogElement>('#search-dialog');
  if (!dialog || dialog.open) return;
  searchSource = source ?? (document.activeElement instanceof HTMLElement ? document.activeElement : undefined);
  dialog.showModal();
  const search = dialog.querySelector<MetroTextBox>('#docs-search');
  search?.focus();
  if (search?.value) scheduleSearch(search.value);
}

function scheduleSearch(value: string) {
  clearTimeout(searchTimer);
  const current = ++searchGeneration;
  const query = value.trim();
  const status = document.querySelector('#search-status');
  const list = document.querySelector('#search-results');
  if (!status || !list) return;
  list.replaceChildren();
  if (!query) {
    status.textContent = 'Try “pivot”, “TextBox.select()” or “themes”.';
    return;
  }
  status.textContent = 'Searching…';
  searchTimer = setTimeout(() => void runSearch(query, current, status, list), 120);
}

async function runSearch(query: string, current: number, status: Element, list: Element) {
  try {
    const results = await find(query);
    if (current !== searchGeneration) return;
    status.textContent = results.length ? `Results: ${results.length}` : 'No results. Try another search.';
    for (const result of results) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = result.url;
      if (result.url.startsWith(withBase('/examples/')) && result.url !== withBase('/examples/')) link.dataset.astroReload = '';
      const title = document.createElement('strong');
      title.textContent = result.title;
      const excerpt = document.createElement('p');
      excerpt.textContent = result.text;
      if (result.member) {
        const code = document.createElement('code');
        code.textContent = result.member;
        excerpt.append(' · ', code);
      }
      link.append(title, excerpt);
      item.append(link);
      list.append(item);
    }
  } catch {
    if (current === searchGeneration) status.textContent = 'Search could not load. Check your connection and try again.';
  }
}

function selectCode(button: MetroButton, code: string) {
  const field = button.closest('metro-dialog')?.querySelector<MetroTextBox>('metro-text-box');
  if (field && field.value === code) {
    field.focus({ preventScroll: true });
    field.select();
    return field.selectionStart === 0 && field.selectionEnd === code.length;
  }
  const source = button.closest('.code-block, .hero-install')?.querySelector('code');
  const selection = window.getSelection();
  if (!source || source.textContent !== code || !selection) return false;
  const disclosure = source.closest('details');
  if (disclosure) disclosure.open = true;
  selection.selectAllChildren(source);
  return !selection.isCollapsed;
}

async function copyCode(button: MetroButton, code: string) {
  const status = button.closest('.code-block, .hero-install')?.querySelector('.copy-status');
  const focus = document.activeElement;
  if (status) status.textContent = '';
  let copied = false;
  try {
    await navigator.clipboard.writeText(code);
    copied = true;
  } catch {
    // The browser may block clipboard access.
  }
  if (!button.isConnected || button.dataset.copy !== code) return;
  // A permission prompt can outlive the page or the user's focus on this example.
  const selected = !copied && focus === document.activeElement && selectCode(button, code);
  const feedback = copied ? 'Copied' : selected ? 'Selected' : 'Select code';
  button.textContent = feedback;
  // The label property updates the shadow button. The attribute keeps the original action.
  button.label = `${feedback}. ${button.getAttribute('label')}`;
  if (status) status.textContent = copied ? 'Code copied' : selected
    ? 'Code selected. Use the Copy command on your device.'
    : 'Clipboard unavailable. Select and copy the code manually.';
}

// One delegated listener survives page swaps. composedPath also finds links
// rendered inside our Web Components' shadow roots.
document.addEventListener('click', async (event) => {
  const path = event.composedPath();
  const button = path.find((node): node is HTMLElement => node instanceof HTMLElement && (node.hasAttribute('data-action') || node.hasAttribute('data-copy')));
  if (button) {
    switch (button.dataset.action) {
      case 'search': openSearch(button); break;
      case 'close-search': document.querySelector<HTMLDialogElement>('#search-dialog')?.close(); break;
      case 'theme': setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'); break;
    }
    if (button instanceof MetroButton && button.dataset.copy !== undefined) await copyCode(button, button.dataset.copy);
  }

  const anchor = path.find((node): node is HTMLAnchorElement => node instanceof HTMLAnchorElement);
  if (anchor?.closest('#search-results') && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    // A hit in the current document changes only the fragment. No page swap will dismiss the modal.
    searchSource = undefined;
    anchor.closest('dialog')?.close();
    if (anchor.pathname === location.pathname && anchor.hash) {
      document.getElementById(anchor.hash.slice(1))?.focus({ preventScroll: true });
    }
  }
  if (anchor?.getRootNode() instanceof ShadowRoot && !event.defaultPrevented && event.button === 0
    && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
    && (!anchor.target || anchor.target === '_self') && !anchor.hasAttribute('download')
    && anchor.origin === location.origin && !anchor.hasAttribute('data-astro-reload')) {
    event.preventDefault();
    void navigate(anchor.href);
  }
});

document.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    openSearch();
  }
  if (event.key === 'Escape' && !event.defaultPrevented) {
    const dialog = document.querySelector<HTMLDialogElement>('#search-dialog');
    if (dialog?.open) {
      event.preventDefault();
      dialog.close();
      return;
    }
    // The native Quick Jump dialog owns Escape, even inside the mobile drawer.
    if (event.composedPath().some(node => node instanceof HTMLDialogElement && node.open)) return;
    const menu = document.querySelector<HTMLElementTagNameMap['metro-expander']>('.component-menu:focus-within');
    // The native disclosure changes before metro-expander reflects its open attribute.
    if (menu?.shadowRoot?.querySelector('details')?.open) {
      menu.shadowRoot?.querySelector('summary')?.focus();
      menu.open = false;
    } else {
      const disclosure = document.querySelector<HTMLDetailsElement>(
        '.sidebar:focus-within .mobile-navigation[open], .toc:focus-within .page-outline[open]',
      );
      if (disclosure?.getClientRects().length) {
        disclosure.open = false;
        disclosure.querySelector('summary')?.focus();
      }
    }
  }
});

function setupComponentJump(list: HTMLElement, signal: AbortSignal) {
  const jump = document.querySelector<HTMLElementTagNameMap['metro-long-list-selector']>('.component-jump')!;
  const menu = list.closest('metro-expander')!;
  const targets = new Map(Array.from(list.querySelectorAll<HTMLAnchorElement>('li:first-child a'),
    link => [link.textContent.trim()[0], link]));

  // Quick Jump needs only the target for each initial. Keep the actual rows as native links.
  jump.groups = Array.from('abcdefghijklmnopqrstuvwxyz', value => {
    const target = targets.get(value);
    return { value, label: value, items: target ? [{ value: target.pathname, label: target.textContent.trim() }] : [] };
  });

  async function goToLetter(letter: string) {
    const link = targets.get(letter);
    if (!link) return;
    menu.open = true;
    await menu.updateComplete;
    if (signal.aborted) return;
    list.scrollTop = link.offsetTop;
    link.focus({ preventScroll: true });
    link.scrollIntoView({ block: 'nearest' });
  }
  // The A–Z control is the single tab stop for all the letter shortcuts.
  list.addEventListener('click', event => {
    if (!(event.target instanceof HTMLButtonElement)) return;
    const invoker = event.target;
    // The selector exposes Quick Jump through its overview button.
    jump.shadowRoot?.querySelector<HTMLButtonElement>('[part~="overview"]')?.click();
    jump.addEventListener('metro-close', () => invoker.focus({ preventScroll: true }), { once: true, signal });
  }, { signal });
  jump.addEventListener('metro-group-jump', event => void goToLetter(event.detail.value), { signal });
  // Use the selector's own choice handler so the dialog closes before focus moves.
  function onLetter(event: KeyboardEvent) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    const letter = event.key.toLowerCase();
    if (!targets.has(letter)) return;
    if (event.currentTarget === jump) {
      const tiles = jump.shadowRoot?.querySelectorAll<HTMLButtonElement>('[part~="jump-tile"]:enabled');
      const tile = Array.from(tiles ?? []).find(button => button.textContent === letter);
      if (!tile) return;
      tile.click();
    } else {
      void goToLetter(letter);
    }
    event.preventDefault();
  }
  jump.addEventListener('keydown', onLetter, { signal });
  list.addEventListener('keydown', onLetter, { signal });
}

function setupOutline(outline: HTMLDetailsElement, drawer: HTMLDetailsElement | null, signal: AbortSignal) {
  const panel = document.querySelector<HTMLElement>('#page-sections')!;
  const topbar = document.querySelector('.topbar')!;
  const sideBySide = matchMedia('(min-width: 75rem)');
  const sections = [...panel.querySelectorAll('a')].flatMap((link) => {
    const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (!heading) return [];
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
      if (!sideBySide.matches) outline.open = false;
      // Let the browser set the hash and scroll after the disclosure closes.
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }, { signal });
    return [{ link, heading }];
  });
  let active: HTMLAnchorElement | undefined;
  function revealActive() {
    if (!active || !outline.open || panel.matches(':focus-within')) return;
    const rect = active.getBoundingClientRect();
    const bounds = panel.getBoundingClientRect();
    if (rect.top < bounds.top || rect.bottom > bounds.bottom) {
      panel.scrollTop += rect.top - bounds.top - panel.clientHeight / 2;
    }
  }
  function trackSection() {
    const threshold = topbar.getBoundingClientRect().bottom + 32;
    const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
    // Near the end of the page, several anchors can share the same scroll position.
    const target = atEnd && document.querySelector('main :target');
    const selected = target && target.getBoundingClientRect().top >= topbar.getBoundingClientRect().bottom
      ? sections.findLast(({ heading }) => heading === target || heading.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING)
      : undefined;
    const current = atEnd ? selected ?? sections.at(-1) : sections.findLast(({ heading }) => heading.getBoundingClientRect().top <= threshold);
    if (current?.link === active) return;
    active?.removeAttribute('aria-current');
    active = current?.link;
    active?.setAttribute('aria-current', 'location');
    revealActive();
  }

  outline.open = sideBySide.matches;
  sideBySide.addEventListener('change', () => {
    // Keep a focused link visible if the window narrows.
    outline.open = sideBySide.matches || panel.matches(':focus-within');
  }, { signal });
  outline.addEventListener('toggle', () => {
    if (outline.open && drawer) drawer.open = false;
    revealActive();
  }, { signal });
  drawer?.addEventListener('toggle', () => {
    if (drawer.open) outline.open = false;
  }, { signal });
  window.addEventListener('scroll', trackSection, { signal, passive: true });
  window.addEventListener('hashchange', trackSection, { signal });
  const observer = new ResizeObserver(trackSection);
  observer.observe(document.querySelector('main')!);
  signal.addEventListener('abort', () => observer.disconnect(), { once: true });
  trackSection();
}

document.addEventListener('astro:before-swap', (event) => {
  event.newDocument.documentElement.dataset.theme = document.documentElement.dataset.theme;
  ++searchGeneration;
  clearTimeout(searchTimer);
  pageController?.abort();
});

document.addEventListener('astro:page-load', () => {
  pageController?.abort();
  pageController = new AbortController();
  const { signal } = pageController;
  updateThemeLabel();
  const iconDialog = document.querySelector('#icon-detail');
  iconDialog?.addEventListener('metro-close', () => {
    const copy = iconDialog.querySelector<MetroButton>('[data-copy]')!;
    copy.label = copy.getAttribute('label')!;
    copy.textContent = 'Copy';
    copy.dataset.copy = '';
  }, { signal });
  const hint = document.querySelector('.search-control kbd');
  if (hint && /Mac|iPhone|iPad/.test(navigator.platform)) hint.textContent = '⌘ K';
  const mobileNavigation = document.querySelector<HTMLDetailsElement>('.mobile-navigation');
  const outline = document.querySelector<HTMLDetailsElement>('.page-outline');
  if (outline) setupOutline(outline, mobileNavigation, signal);
  const componentList = document.querySelector<HTMLElement>('.component-links');
  if (componentList) setupComponentJump(componentList, signal);
  const currentComponent = componentList?.querySelector<HTMLElement>('[aria-current="page"]');
  if (componentList && currentComponent) {
    // Scroll only the list. Keep the document and the reader's focus in place.
    const revealCurrent = () => {
      const height = currentComponent.offsetHeight;
      if (!height) return;
      const precedingRows = Math.floor(componentList.clientHeight / height / 2);
      componentList.scrollTop = currentComponent.offsetTop - precedingRows * height;
    };
    void customElements.whenDefined('metro-expander').then(revealCurrent);
    mobileNavigation?.addEventListener('toggle', revealCurrent, { signal });
    componentList.closest('metro-expander')?.addEventListener('metro-toggle', revealCurrent, { signal });
  }
  const dialog = document.querySelector<HTMLDialogElement>('#search-dialog');
  dialog?.addEventListener('close', () => {
    if (dialog.open) return;
    ++searchGeneration;
    clearTimeout(searchTimer);
    if (searchSource?.isConnected) searchSource.shadowRoot?.querySelector<HTMLElement>('button')?.focus();
    searchSource = undefined;
  }, { signal });
  dialog?.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }, { signal });
  const search = document.querySelector<MetroTextBox>('metro-text-box#docs-search');
  search?.addEventListener('input', () => scheduleSearch(search.value), { signal });
  search?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'Enter') {
      const first = document.querySelector<HTMLAnchorElement>('#search-results a');
      if (first) { event.preventDefault(); first.focus(); }
    }
  }, { signal });
  document.querySelector<HTMLUListElement>('#search-results')?.addEventListener('keydown', (event) => {
    if (!(event.target instanceof HTMLAnchorElement)) return;
    const row = event.target.closest('li');
    if (!row || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) return;
    event.preventDefault();
    const next = event.key === 'ArrowDown' ? row.nextElementSibling : row.previousElementSibling;
    if (next) next.querySelector('a')?.focus();
    else if (event.key === 'ArrowUp') search?.focus();
  }, { signal });
  let clicks = 0;
  document.querySelector('#hello-button')?.addEventListener('click', () => {
    document.querySelector('#hello-output')!.textContent = `Hello! Clicks: ${++clicks}`;
  }, { signal });
});
