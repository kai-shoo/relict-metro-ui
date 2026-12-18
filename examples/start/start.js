const get = id => document.getElementById(id);
const board = get('board');
const apps = Array.from(board.children);
const list = get('list');
const storageKey = 'relict.start.v1';
const images = (...names) => names.map(name => ({ image: `../photos/assets/${name}.svg` }));
const today = new Date();
get('today').dateTime = [today.getFullYear(), today.getMonth() + 1, today.getDate()]
  .map(value => String(value).padStart(2, '0')).join('-');
get('today').querySelector('.day-number').textContent = String(today.getDate());
get('today').querySelector('.month-name').textContent = today.toLocaleString('en', { month: 'short' });
get('mail').publish({
  version: 1, front: { iconName: 'mail' }, count: 4, status: '4 new messages. Radio check at 08:30.',
  back: { title: 'Dispatch', text: 'Radio check at 08:30', label: 'Inbox' },
  sizes: { wide: { back: { title: 'Radio check at 08:30', text: 'Meet the crew on channel 4.', label: 'Inbox' } } },
});
get('alerts').publish({ version: 1, front: { iconName: 'alarm' }, count: 2 });
get('photos').publish({ version: 1, frames: images('coast', 'lake', 'pass') });
get('places').publish({ version: 1, frames: images('bridge', 'garden', 'street', 'station', 'lake', 'pass', 'dunes') });

function showApps(visible) {
  board.done();
  get('library').hidden = !visible;
  get('start').hidden = visible;
  if (visible) refreshApps();
  window.scrollTo(0, 0);
  get(visible ? 'library-title' : 'heading').focus({ preventScroll: true });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    get(visible ? 'library' : 'start').animate([
      { opacity: .2, transform: `translateX(${visible ? 28 : -28}px)` }, { opacity: 1, transform: 'none' },
    ], { duration: 200, easing: 'ease-out' });
  }
}

function refreshApps() {
  const pinned = new Set(board.layout.flatMap(t => t.tiles ?? [t]).map(t => t.id));
  const groups = new Map();
  for (const app of [...apps].sort((a, b) => a.label.localeCompare(b.label, 'en'))) {
    const letter = app.label[0];
    if (!groups.has(letter)) groups.set(letter, { value: letter, label: letter, items: [] });
    groups.get(letter).items.push({ value: app.id, label: app.label + (pinned.has(app.id) ? ' · Pinned' : '') });
  }
  list.groups = [...groups.values()];
}

list.addEventListener('metro-item-activate', event => {
  const id = event.detail.value;
  if (board.pin(id)) {
    showApps(false);
    requestAnimationFrame(() => get(id).scrollIntoView({ block: 'nearest' }));
  } else if (board.unpin(id)) {
    get('status').textContent = `${get(id).label} unpinned`;
    refreshApps();
  }
});
get('apps').onclick = () => showApps(true);
get('back').onclick = () => showApps(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !get('library').hidden && !event.defaultPrevented
      && !event.composedPath().some(el => el.localName === 'metro-dialog')) showApps(false);
});

// Reserve horizontal swipes for navigation. A hold belongs to the board.
let swipe;
const main = document.querySelector('main');
main.addEventListener('pointerdown', event => {
  swipe = event.isPrimary && event.pointerType === 'touch' && !board.selectedId
    ? { x: event.clientX, y: event.clientY, id: event.pointerId } : null;
});
main.addEventListener('pointercancel', () => { swipe = null; });
main.addEventListener('pointerup', event => {
  if (swipe?.id !== event.pointerId || board.selectedId) return;
  const dx = event.clientX - swipe.x;
  const dy = event.clientY - swipe.y;
  swipe = null;
  if (Math.abs(dx) > Math.max(65, Math.abs(dy) * 1.5) && (dx < 0) === get('library').hidden) {
    showApps(dx < 0);
  }
});

board.addEventListener('metro-edit-change', () => {
  get('edit').textContent = board.selectedId ? 'Done' : 'Edit';
});
get('edit').onclick = () => {
  if (board.selectedId) board.done();
  else board.edit();
};

function save() {
  const layout = board.layout;
  get('empty').hidden = !!layout.length;
  get('edit').disabled = !layout.length;
  try {
    localStorage.setItem(storageKey, JSON.stringify({ layout, columns: board.columns, wall: get('wall').checked }));
  } catch { /* The example also works without storage. */ }
}

function background() {
  board.wallpaper = get('wall').checked ? '../photos/assets/lake.svg' : '';
}

get('more').onchange = () => { board.columns = get('more').checked ? 6 : 4; };
get('wall').onchange = () => { background(); save(); };
await board.updateComplete;
const initial = board.layout;
let saved;
try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch { /* Use the initial layout. */ }
if (Array.isArray(saved?.layout)) {
  get('more').checked = saved.columns === 6;
  get('wall').checked = !!saved.wall;
  board.columns = get('more').checked ? 6 : 4;
  await board.updateComplete;
  board.layout = saved.layout;
  background();
}
get('reset').onclick = async () => {
  get('more').checked = get('wall').checked = false;
  board.columns = 4;
  await board.updateComplete;
  board.layout = initial;
  background();
  save();
};
board.addEventListener('metro-layout-change', save);
save();

let launching = false;
board.addEventListener('metro-tile-activate', async event => {
  const { id } = event.detail;
  const app = get(id);
  if (id === 'date') {
    document.querySelector('dialog').showModal();
    return;
  }
  if (!app?.href) return;
  event.preventDefault();
  if (launching) return;
  launching = true;
  history.replaceState({ tile: id }, '');
  await board.playExit(id);
  board.style.visibility = 'hidden';
  location.assign(app.href);
});
function resume() {
  launching = false;
  if (!history.state?.tile) return;
  const { tile } = history.state;
  history.replaceState(null, '');
  board.style.removeProperty('visibility');
  void board.playEntrance(tile);
}
window.addEventListener('pageshow', resume);
if (document.readyState === 'complete') resume();
