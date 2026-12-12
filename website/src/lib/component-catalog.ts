import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { publicDir } from 'astro:config/server';
import { examples, type ComponentExample } from './component-examples';
import { exampleStyles } from './example-styles.mjs';
import { withBase } from './paths';

// sync-examples.mjs creates these English modules from the installed package
// before dev/build. Load them in Node so sample.setup retains its source text.
const require = createRequire(import.meta.url);
const catalog = fileURLToPath(new URL('examples/catalog/', publicDir));
type Sample = { title: string; html: string; setup?: (root: HTMLElement) => void };
const { samples }: { samples: Sample[] } = require(resolve(catalog, 'samples.js'));
const { applications }: { applications: Record<string, string[]> } = require(resolve(catalog, 'applications.js'));
const tagNames = (html: string) => [...new Set(Array.from(html.matchAll(/<(metro-[\w-]+)\b/g), match => match[1]))];

function packageImports(html: string) {
  return tagNames(html).map(name => `import 'relict-metro-ui/${name.slice(6)}';`).join('\n');
}

function moduleExample(html: string, imports: string, script?: string) {
  const body = (script ? `${imports}\n\n${script}` : imports).replace(/^./gm, '  $&');
  return `${html}\n\n<script type="module">\n${body}\n</script>`;
}

export function basicExample(tag: string, html: string, script?: string) {
  if (!tagNames(html).includes(tag)) throw new Error(`Missing basic example for ${tag}`);
  return moduleExample(html, packageImports(html), script);
}

const byTag = new Map<string, ComponentExample>();
for (const sample of samples) {
  // The preview styles its native buttons. Keep the snippet focused on the component.
  const html = sample.html.replace(/^<style>[\s\S]*?<\/style>\s*/, '').replaceAll(' class="demo-action"', '');
  const script = sample.setup && `function ${sample.setup.toString().replace(/^    /gm, '')}\nsetup(document.querySelector('#demo'));`;
  for (const tag of tagNames(html)) if (!byTag.has(tag)) byTag.set(tag, { title: sample.title, html, script });
}
for (const [name, sample] of Object.entries(examples)) byTag.set(`metro-${name}`, sample);

export function componentExample(tag: string, site: URL) {
  const sample = byTag.get(tag);
  if (!sample || !tagNames(sample.html).includes(tag)) throw new Error(`Missing rendered example for ${tag}`);
  const { html, script } = sample;
  const previewBase = withBase('/examples/catalog/');
  const publicBase = new URL(previewBase, site);
  // Make catalog links and assets work both in the preview and in a copied snippet.
  function assetUrls(text: string, published: boolean) {
    return text.replace(/(["'])(\.\.\/[\w./-]+)\1/g, (_, quote, path) => {
      const url = new URL(path, publicBase);
      return quote + (published ? url.href : url.pathname) + quote;
    });
  }
  function snippet(published: boolean) {
    const body = assetUrls(html, published).replace(/^./gm, '  $&');
    const imports = published ? packageImports(html) : `import '${withBase('/dist/metro-ui.js')}';`;
    let markup = `<div id="demo">\n${body}\n</div>`;
    // Copies run outside the catalog and do not load its grid or text insets.
    const styles = published && exampleStyles(tagNames(html));
    if (styles) markup += `\n\n<style>
#demo { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; }
#demo > :is(button, input, output) { justify-self: start; }
${styles}
</style>`;
    return moduleExample(markup, imports, script && assetUrls(script, published));
  }
  const app = Object.entries(applications).find(([, names]) => names.includes(tag))?.[0];
  const srcdoc = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="${previewBase}catalog.css">
<style>
  :root { color-scheme: var(--metro-color-scheme, light dark); background: transparent; }
  body {
    box-sizing: border-box;
    margin: 0;
    padding: clamp(2rem, 6vw, 3rem) clamp(.75rem, 4vw, 2rem);
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    align-content: center;
    min-height: 9rem;
    overflow-wrap: anywhere;
  }
  #demo {
    width: min(100%, 34rem);
    gap: 1rem;
    /* These controls normally size themselves relative to the viewport. */
    --metro-long-list-height: 10rem;
    --metro-refresh-height: 9rem;
    --metro-web-view-height: 14rem;
    --metro-camera-height: 14rem;
  }
  form { display: grid; grid-template-columns: minmax(0, 1fr); gap: .5rem; }
  form > metro-button, form + output { margin-inline: var(--metro-space, .75rem); }
  output:empty { display: none; }
  p { margin: 0; line-height: 1.5; }
  button, input { font: inherit; max-width: 100%; box-sizing: border-box; }
  button {
    border: 2px solid currentColor;
    padding: .5rem .875rem;
    min-height: 2.75rem;
    cursor: pointer;
    background: transparent;
    color: inherit;
  }
  #demo > :is(metro-tile, metro-image, metro-person-picture, p):only-child { justify-self: center; }
  /* Keep the opener in place as its menu expands. */
  body:has(metro-flyout, metro-dialog, metro-context-menu, metro-menu-flyout, metro-popup) {
    min-height: 12rem;
    align-content: start;
  }
  body:has(:is(metro-flyout, metro-dialog, metro-context-menu, metro-menu-flyout, metro-popup)[open]) {
    min-height: 22rem;
  }
</style>
</head><body>${snippet(false)}</body></html>`;
  return { title: sample.title, code: snippet(true), srcdoc, app: app && new URL(app, publicBase).pathname };
}
