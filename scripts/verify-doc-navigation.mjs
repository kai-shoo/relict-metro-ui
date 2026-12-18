import assert from 'node:assert/strict';

export async function waitForDocs(page, url) {
  await page.waitForURL(url);
  // Astro swaps the markup before the page-load handler binds filters and updates this label.
  await page.getByRole('button', { name: /^Switch to (light|dark) theme$/ }).waitFor();
}

async function verifyJump(page, link, hash) {
  await link.press('Enter');
  await page.waitForURL(`**/#${hash}`);
  await page.waitForFunction(() => {
    const target = document.querySelector('main :target')?.getBoundingClientRect();
    return target && target.top >= document.querySelector('header').getBoundingClientRect().bottom
      && target.bottom <= innerHeight;
  });
}

async function verifyOutline(page) {
  const toggle = page.getByText('On this page', { exact: true });
  const outline = page.getByRole('navigation', { name: 'Table of contents' });
  await toggle.press('Enter');
  await outline.waitFor();
  await page.keyboard.press('Tab');
  assert(await outline.locator('a:focus').isVisible(), 'Tab must reach a section link');
  await page.keyboard.press('Escape');
  await outline.waitFor({ state: 'hidden' });
  assert(await toggle.evaluate(node => node.matches(':focus')), 'Escape must return focus to the outline');
  await page.keyboard.press('Space');
  await verifyJump(page, outline.getByRole('link', { name: 'Pivot events' }), 'events');
  assert(await outline.isHidden());
  assert(await page.getByRole('heading', { name: 'Pivot events' }).evaluate(node => node.matches(':focus')));
}

async function verifySmallHeader(page) {
  const search = page.getByRole('button', { name: 'Search documentation' });
  const theme = page.getByRole('button', { name: /^Switch to (light|dark) theme$/ });
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  try {
    for (const control of [search, theme]) {
      assert(await control.evaluate(button => {
        const { left, right, top, bottom } = button.getBoundingClientRect();
        return left >= 0 && right <= innerWidth && top >= 0 && bottom <= innerHeight;
      }), `Offscreen at 200%: ${control}`);
    }
    await search.click();
    await page.getByRole('searchbox', { name: 'Search query' }).fill('value');
    await page.locator('#search-results a').first().waitFor();
    assert(await page.locator('#search-dialog').evaluate(dialog => dialog.scrollHeight <= dialog.clientHeight + 1),
      'At 200% text size, scroll results without moving the search field off screen');
    await page.getByRole('button', { name: 'Close search' }).click();
  } finally {
    await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
  }
  await search.click();
  const close = page.getByRole('button', { name: 'Close search' });
  await close.waitFor();
  assert.equal(await page.getByText('Close', { exact: true }).evaluate(label => {
    const range = document.createRange();
    range.selectNodeContents(label);
    return range.getClientRects().length;
  }), 1, 'Close must fit on one line');
  await close.click();
}

export async function verifyReflow(page, base) {
  await page.setViewportSize({ width: 320, height: 844 });
  for (const route of ['/', '/components/', '/components/button/', '/icons/', '/examples/', '/reference/', '/reference/api/', '/getting-started/']) {
    await page.goto(base + route);
    await waitForDocs(page, base + route);
    await page.evaluate(() => document.fonts.ready);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `320px overflow: ${route}`);
    if (route === '/components/') {
      const groups = page.getByRole('navigation', { name: 'Component groups' });
      await verifyJump(page, groups.getByRole('link', { name: 'Forms' }), 'forms');
    }
    if (route === '/reference/api/') await verifySmallHeader(page);
    if (route === '/getting-started/') await verifyOutline(page);
  }
  console.log('320px reflow, large text controls, search label, category and keyboard outline jumps passed.');
}
