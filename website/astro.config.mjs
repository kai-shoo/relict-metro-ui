import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import { flowDiagram, markFlowDiagram } from './scripts/flow-diagram.mjs';
import remarkLinks from './scripts/remark-links.mjs';
import { basePath, site } from './site.config.mjs';

// Markdown fences arrive as Shiki nodes, not Astro component slots.
// Keep the highlighted source in place and use the shared clipboard listener.
function referenceCode(root) {
  const pre = root.children[0];
  const languages = { html: 'HTML', js: 'JavaScript', ts: 'TypeScript', css: 'CSS', sh: 'Shell', mermaid: 'Mermaid' };
  const language = languages[this.options.lang] ?? this.options.lang;
  const element = (tagName, properties, ...children) => ({
    type: 'element', tagName, properties,
    children: children.map(child => typeof child === 'string' ? { type: 'text', value: child } : child),
  });
  delete pre.properties.tabindex;
  const block = element('figure', { className: 'code-block' },
    element('figcaption', { dataPagefindIgnore: '' },
      language,
      element('metro-button', { dataCopy: this.source, label: 'Copy code' }, 'Copy'),
      element('span', { className: 'copy-status sr-only', role: 'status' }),
    ),
    pre,
  );
  root.children = [this.options.lang === 'mermaid' && this.options.meta?.__raw === 'navigation-flow'
    ? flowDiagram(this.source, block, element)
    : block];
}

export default defineConfig({
  site,
  base: basePath || '/',
  output: 'static',
  trailingSlash: 'always',
  markdown: {
    processor: unified({ remarkPlugins: [[remarkLinks, { base: basePath }], markFlowDiagram] }),
    shikiConfig: { theme: 'css-variables', wrap: true, transformers: [{ root: referenceCode }] },
  },
  integrations: [{
    name: 'flow-diagram-styles',
    hooks: {
      'astro:config:setup'({ injectScript }) {
        injectScript('page-ssr', 'import "/src/styles/flow-diagram.css";');
      },
    },
  }],
  server: { port: 4321 },
  vite: {
    plugins: [{
      name: 'example-directory-index',
      configureServer(server) {
        // Astro strips the site base before Vite serves public files. In dev,
        // Vite needs the filename that static hosts infer for directory URLs.
        server.middlewares.use((request, _response, next) => {
          request.url = request.url?.replace(/^(\/examples\/[\w-]+\/)(?=\?|$)/, '$1index.html');
          next();
        });
      },
    }],
  },
});
