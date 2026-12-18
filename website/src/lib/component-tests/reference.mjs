import assert from 'node:assert/strict';
import { waitForDocs } from '../../../../scripts/verify-doc-navigation.mjs';

export async function verifyGuide(page, tag) {
  const basic = page.locator('main h1 + .lead + #example ~ section[aria-labelledby="basic-example"]');
  assert(await basic.locator('pre').isVisible(), `Basic example must be open after the preview: ${tag}`);
  assert(await basic.locator('pre').evaluate(node => node.scrollWidth <= node.clientWidth + 1), `Code overflow: ${tag}`);
  const snippet = await basic.locator('[data-copy]').getAttribute('data-copy');
  assert.equal(await basic.locator('pre').textContent(), snippet);
  const [html, script] = snippet.split('<script type="module">');
  assert(script?.endsWith('</script>'), `Missing module: ${tag}`);
  const names = new Set(Array.from(html.matchAll(/<(metro-[\w-]+)\b/g), match => match[1]));
  assert(names.has(tag), `Missing basic markup: ${tag}`);
  const imports = Array.from(script.matchAll(/import 'relict-metro-ui\/([\w-]+)';/g), match => 'metro-' + match[1]);
  assert.deepEqual(imports.sort(), [...names].sort(), `Check basic imports: ${tag}`);

  const api = page.locator('main [aria-labelledby="api"]');
  assert.equal(await api.locator('h2#api').textContent(), 'API');
  const members = await api.locator('dt code, li code').evaluateAll(items => items.map(item => {
    const link = item.closest('a');
    return link?.id && link.hash === '#' + link.id && document.getElementById(link.id) === link;
  }));
  assert(members.length && members.every(Boolean), `Broken or duplicate API member link: ${tag}`);
  const sections = await api.locator('h3').evaluateAll(headings => headings.map(heading => {
    const list = heading.nextElementSibling;
    const entries = Array.from(list.querySelectorAll('dt, dd, li'));
    const stacked = innerWidth > 480 || [...list.querySelectorAll('dd')].every(description =>
      description.getBoundingClientRect().top >= description.previousElementSibling.getBoundingClientRect().bottom);
    return {
      id: heading.id,
      visible: stacked && entries.length > 0 && entries.every(entry =>
        entry.textContent.trim() && entry.offsetHeight && entry.scrollWidth <= entry.clientWidth + 1),
    };
  }));
  assert(sections.length && sections.every(section => section.visible), `Empty or clipped API: ${tag}`);
  const links = await page.locator('#page-sections a').evaluateAll(items => items.map(item =>
    document.querySelector(item.hash)?.id));
  assert.deepEqual(links, ['example', 'basic-example', 'api', ...sections.map(section => section.id)], tag);

  if (tag === 'metro-button') {
    const attributes = api.locator('#attributes + dl dt');
    assert.match(await attributes.filter({ hasText: 'formnovalidate' }).innerText(), /JS property formNoValidate/);
    assert.match(await attributes.filter({ hasText: 'form ID' }).innerText(), /Attribute only/);
    assert.match(await api.locator('#properties + dl').innerText(), /HTMLFormElement.*null/);
    await basic.getByRole('button', { name: 'Copy code' }).press('Enter');
    await basic.getByText('Code copied', { exact: true }).waitFor();
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), snippet);
  }
  if (tag === 'metro-dialog') {
    for (const [group, name] of [['methods', 'show(trigger?)'], ['events', 'metro-close'], ['slots', 'actions'], ['parts', 'surface']]) {
      assert(await api.locator(`#${group} + *`).getByText(name, { exact: true }).first().isVisible(), name);
    }
  }
  if (tag === 'metro-label') assert.deepEqual(sections.map(section => section.id), ['slots']);
}

export async function verifyRecipes(page, base) {
  await page.goto(`${base}/getting-started/`);
  await page.locator('main a[href$="/recipes/"]').click();
  await waitForDocs(page, `${base}/recipes/`);
  await page.locator('.mobile-navigation summary').click();
  assert.equal(await page.locator('#docs-nav').getByRole('link', { name: 'Recipes' }).getAttribute('aria-current'), 'page');

  async function open(guide, slug) {
    await page.goto(`${base}/components/${guide}/`);
    await page.locator(`main a[href$="/recipes/#${slug}"]`).click();
    await waitForDocs(page, `${base}/recipes/#${slug}`);
    assert(await page.locator(`h2#${slug}`).isVisible());
    return page.locator(`#${slug}-demo`);
  }

  const list = await open('list-view', 'filter-a-list');
  await list.getByRole('searchbox').fill('park');
  assert.deepEqual(await list.locator('metro-list-item:visible').allTextContents(), ['North Park', 'River Park']);

  const removal = await open('dialog', 'confirm-a-deletion');
  const draft = removal.getByRole('textbox');
  const trigger = removal.getByRole('button', { name: 'Discard draft' });
  await trigger.click();
  await removal.getByRole('button', { name: 'Cancel' }).click();
  assert(await draft.inputValue());
  await trigger.click();
  await removal.getByRole('button', { name: 'Discard', exact: true }).click();
  assert.equal(await draft.inputValue(), '');

  const sound = await open('slider', 'control-volume');
  await sound.getByRole('slider').press('ArrowRight');
  await sound.getByText('41%', { exact: true }).waitFor();
  await sound.getByRole('switch').press('Space');
  await sound.getByText('Muted', { exact: true }).waitFor();
  await sound.getByRole('switch').press('Space');
  await sound.getByText('41%', { exact: true }).waitFor();
  console.log('Recipe links and live examples passed: filter, cancel and confirm deletion, mute and restore volume.');
}
