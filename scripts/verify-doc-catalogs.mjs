import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { waitForDocs } from './verify-doc-navigation.mjs';

const require = createRequire(new URL('../website/package.json', import.meta.url));
const manifest = 'relict-metro-ui/package.json';
const iconModule = new URL(require(manifest).exports['./icon'].import, pathToFileURL(require.resolve(manifest)));
const { metroIconNames } = await import(iconModule);

export async function verifyComponentMenu(page, base, mobile) {
  await page.goto(`${base}/components/`);
  const nav = page.getByRole('navigation', { name: 'Documentation', exact: true });
  const drawer = page.getByText('Browse documentation', { exact: true });
  if (mobile) {
    assert(await nav.isHidden(), 'Mobile drawer must start closed');
    await drawer.press('Enter');
  }
  const menu = nav.locator('metro-expander');
  const toggle = menu.locator('summary');
  const link = nav.getByRole('link', { name: /^Components \d+$/ });
  await toggle.waitFor();
  const row = await link.boundingBox();
  const arrow = await toggle.boundingBox();
  assert(arrow.x >= row.x + row.width - 1 && Math.abs(row.y - arrow.y) <= 1,
    'Components and the expansion arrow must share one row');
  const label = menu.locator('[slot="label"]');
  assert(await label.evaluate(node => node.offsetWidth <= 1), 'The arrow label must stay visually hidden');
  const links = menu.locator('li a');
  const index = await page.locator('main [data-component]').evaluateAll(items =>
    items.map(item => [item.dataset.component.slice(6), item.href]).sort());
  const alphabet = nav.getByRole('button', { name: 'A–Z', exact: true });
  const jump = nav.locator('metro-long-list-selector');
  await alphabet.press('Enter');
  const letters = jump.locator('[part="jump-tile"]');
  await letters.first().waitFor();
  assert.equal(await letters.count(), 26);
  assert.deepEqual(await letters.evaluateAll(items => items.filter(item => !item.disabled).map(item => item.textContent)),
    [...new Set(index.map(([name]) => name[0]))]);
  await page.keyboard.press('Escape');
  await letters.first().waitFor({ state: 'hidden' });
  assert(await alphabet.evaluate(el => el.matches(':focus')) && await links.first().isHidden(),
    'Cancel must return to the alphabet without opening the submenu');
  await toggle.press('Enter');
  // The native details opens before its queued toggle event updates the Metro host.
  await nav.locator('metro-expander[open]').waitFor();
  await links.first().waitFor();
  assert.deepEqual(await links.evaluateAll(items => items.map(item => [item.textContent.trim(), item.href])), index,
    'Component submenu must list each guide in name order');
  await page.keyboard.press('Tab');
  assert(await links.first().evaluate(link => link === document.activeElement), 'Tab must reach the first component');
  await page.keyboard.press('Escape');
  await links.first().waitFor({ state: 'hidden' });
  assert(await nav.isVisible(), 'Closing the submenu must leave the navigation open');
  assert(await toggle.evaluate(summary => summary.matches(':focus')), 'Escape must return focus to the submenu toggle');
  if (mobile) {
    await page.keyboard.press('Escape');
    await nav.waitFor({ state: 'hidden' });
    assert(await drawer.evaluate(summary => summary.matches(':focus')), 'Escape must return focus to the drawer toggle');
    await drawer.press('Enter');
  }
  await toggle.press('Space');
  await menu.getByRole('button', { name: 'Jump to another letter from A' }).click();
  await jump.getByRole('button', { name: 't', exact: true }).click();
  const firstT = menu.getByRole('link', { name: index.find(([name]) => name.startsWith('t'))[0], exact: true });
  assert(await firstT.evaluate(a => a.matches(':focus')), 'The alphabet must focus the first matching link');
  await alphabet.press('Enter');
  await letters.first().waitFor();
  await page.keyboard.press('b');
  await letters.first().waitFor({ state: 'hidden' });
  assert(await menu.locator('a:focus').evaluate(a => a.textContent.startsWith('b')),
    'Typing in Quick Jump must select a group and focus its first link');
  await page.keyboard.press('w');
  assert(await menu.locator('a:focus').evaluate(a => a.textContent.startsWith('w')));
  await menu.getByRole('link', { name: 'wrap-panel', exact: true }).click();
  await page.waitForURL(`${base}/components/wrap-panel/`);
  await page.getByRole('heading', { level: 1, name: 'metro-wrap-panel' }).waitFor();
  if (mobile) await drawer.press('Enter');
  const current = nav.locator('[aria-current="page"]');
  await current.waitFor();
  assert.equal(await current.textContent(), 'wrap-panel');
  console.log(`${mobile ? 'Mobile' : 'Desktop'} component submenu: ${index.length} guide links, keyboard controls and active guide passed.`);
}

export async function verifyLiveExample(page, base) {
  const url = `${base}/components/button/`;
  await page.goto(url);
  await waitForDocs(page, url);
  const demo = page.getByRole('region', { name: 'Save preferences' });
  const live = demo.frameLocator('iframe');
  const name = live.getByRole('textbox', { name: 'Display name' });
  await name.fill('Sam');
  await live.getByRole('button', { name: 'Save preferences' }).click();
  const saved = live.getByText('Sam: weekly digest on');
  await saved.waitFor();
  const scheme = () => live.locator('html').evaluate(root => getComputedStyle(root).colorScheme);
  const next = await scheme() === 'dark' ? 'light' : 'dark';
  await page.getByRole('button', { name: `Switch to ${next} theme` }).click();
  assert.equal(await scheme(), next, 'The live preview must follow the page theme');
  assert.equal(await name.inputValue(), 'Sam');
  assert(await saved.isVisible(), 'Changing the theme reset the preview');

  const source = demo.getByRole('figure', { name: 'Example code' });
  const code = source.locator('pre');
  assert(await code.isHidden());
  // A blocked clipboard must leave even a collapsed example ready for manual copying.
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
  });
  try {
    await source.getByRole('button', { name: 'Copy code' }).press('Enter');
    await code.waitFor();
    assert.equal(await page.evaluate(() => getSelection().toString()), await code.textContent());
  } finally {
    await page.evaluate(() => { delete navigator.clipboard; });
  }
  await source.getByText('Example code', { exact: true }).press('Enter');
  assert(await code.isHidden());
  await source.getByText('Example code', { exact: true }).press('Enter');
  await code.waitFor();
  await source.getByRole('button', { name: 'Copy code' }).press('Enter');
  await source.getByText('Code copied', { exact: true }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), await code.textContent());
  console.log('Live form, theme change, keyboard source disclosure and clipboard passed.');
}

export async function verifyIconCatalog(page, base) {
  await page.getByRole('navigation', { name: 'Documentation', exact: true }).getByRole('link', { name: 'Icons', exact: true }).click();
  await waitForDocs(page, `${base}/icons/`);
  const catalog = page.getByRole('region', { name: 'Icon catalog' });
  const filter = catalog.getByRole('searchbox', { name: 'Find an icon' });
  const cards = catalog.locator('li:visible');
  const count = catalog.locator('#icon-count');
  await catalog.locator('li metro-icon svg path').first().waitFor({ state: 'attached' });
  assert.deepEqual(await cards.locator('code').allTextContents(), [...metroIconNames].sort(), 'Icon catalog must list every registered name');
  const missing = await cards.evaluateAll(items => items.filter(item => {
    const icon = item.querySelector('metro-icon');
    const path = icon?.shadowRoot?.querySelector('svg path');
    return icon?.getAttribute('name') !== item.querySelector('code').textContent || !(path?.getTotalLength() > 0);
  }).map(item => item.textContent.trim()));
  assert.deepEqual(missing, [], 'Icon cards without their named SVG');

  await filter.fill(' VOLUME Mute ');
  await page.waitForURL(url => url.searchParams.get('q') === 'VOLUME Mute');
  await page.reload();
  await page.waitForFunction(() => document.getElementById('icon-filter')?.value === 'VOLUME Mute');
  assert.equal(await count.textContent(), '1 icon');
  assert.deepEqual(await cards.locator('code').allTextContents(), ['volume-mute']);
  await cards.getByRole('button', { name: 'Use volume-mute icon' }).click();
  const dialog = page.getByRole('dialog', { name: 'Use volume-mute' });
  await dialog.waitFor();
  // These controls are slotted into the native dialog from its host.
  const detail = page.locator('#icon-detail');
  const markup = '<metro-icon name="volume-mute"></metro-icon>';
  await detail.locator('metro-icon[name="volume-mute"] svg').waitFor();
  assert.equal(await detail.getByRole('textbox', { name: 'HTML markup' }).inputValue(), markup);
  await detail.getByRole('button', { name: 'Copy icon markup' }).click();
  await detail.getByText('Code copied', { exact: true }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), markup);
  await detail.getByRole('button', { name: 'Close', exact: true }).click();
  await dialog.waitFor({ state: 'hidden' });
  await filter.fill('not-an-icon');
  assert.equal(await count.textContent(), '0 icons');
  assert.equal(await cards.count(), 0);
  await catalog.getByRole('button', { name: 'Clear search' }).click();
  assert.equal(page.url(), `${base}/icons/`);
  assert.equal(await filter.inputValue(), '');
  assert.equal(await cards.count(), metroIconNames.length);
  console.log(`Icon catalog: ${metroIconNames.length} named SVGs, filter, preview, clipboard and empty-state recovery passed.`);
}
