import { componentPath, documents, navigation, tags } from '../lib/content';
import { componentGuide } from '../lib/component-guides';
import { withBase } from '../lib/paths';

const directories: Record<string, { title?: string; text: string }> = {
  '/': { title: 'Relict Metro UI', text: 'Explore the library and install the package.' },
  '/getting-started/': { text: 'Follow the installation steps. Use npm, Astro, events, properties and themes.' },
  '/components/': { text: 'Choose a component to try it and copy its code.' },
  '/icons/': { text: 'Search the SVG icon catalog by name.' },
  '/examples/': { text: 'Try Metro components together in an app.' },
  '/recipes/': { text: 'Combine components for common tasks.' },
  '/reference/': { title: 'Reference library', text: 'Find guides, API details and specifications.' },
};

const directoryPages = navigation.flatMap((group) => group.links)
  .filter(({ href }) => directories[href])
  .map(({ href, label }) => ({ url: withBase(href), title: label, ...directories[href] }));

export const pageTitles = [...new Set([...directoryPages, ...documents].map((page) => page.title))];

export function GET() {
  return Response.json([
    ...directoryPages,
    ...tags.map((tag) => {
      const [usage, api] = componentGuide(tag);
      return { url: withBase(componentPath(tag)), title: tag, text: `${usage} ${api}` };
    }),
    ...documents.map((entry) => ({
      url: entry.href,
      title: entry.title,
      text: entry.headings.map((heading) => heading.text).join(' '),
    })),
  ]);
}
