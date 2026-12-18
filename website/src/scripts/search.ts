import { componentKey } from '../lib/component-name';
import { withBase } from '../lib/paths';

type Anchor = { id: string; text: string };
type Result = { url: string; title: string; text: string; member?: string };
type Page = Result & { anchors?: Anchor[] };
type Pagefind = {
  options(options: { baseUrl: string }): Promise<void>;
  search(query: string): Promise<{
    results: { data(): Promise<{
      url: string;
      meta: { title: string; description?: string };
      excerpt: string;
      sub_results: { title: string }[];
      anchors: Anchor[];
    }> }[];
  }>;
};

const limit = 12;
const kinds: Record<string, string> = {
  attribute: 'Attribute', property: 'JS property', method: 'Method',
  event: 'Event', slot: 'Slot', part: 'CSS part',
};
let pagefind: Promise<Pagefind> | undefined;
let devIndex: Promise<Page[]> | undefined;
const tags = new Map<string, string>();

function normalizeName(name: string) {
  return name.trim().toLowerCase().replace(/[\s-]+/g, '-');
}

// Read the same component names as the sidebar, including on custom base paths.
function componentTag(value: string) {
  if (!tags.size) {
    for (const link of document.querySelectorAll('.component-links a')) {
      const name = link.textContent.trim();
      const tag = `metro-${name}`;
      tags.set(componentKey(name), tag);
      tags.set(componentKey(tag), tag);
    }
  }
  return tags.get(componentKey(value));
}

function parseQuery(query: string) {
  const titles: string[] = JSON.parse(document.querySelector('#search-dialog')?.getAttribute('data-page-titles') ?? '[]');
  const title = componentTag(query) ?? titles.find(text => normalizeName(text) === normalizeName(query));
  // An exact title takes precedence over a member with the same name.
  if (title) return { terms: title, title };

  const part = query.match(/^(.*?)::part\(([\w-]+)\)$/);
  const qualified = query.match(/^(.+?)([.\s])([\w-]+(?:\(\))?)$/);
  const scope = part?.[1] || qualified?.[1];
  const owner = scope ? componentTag(scope) : undefined;
  const token = part?.[2] ?? (owner && qualified ? qualified[3] : query);
  const method = token.endsWith('()');
  const member = token.replace(/\(\)$/, '');
  const kind = part ? 'part' : method ? 'method' : undefined;
  // Only dot and ::part() notation constrain results to a single guide.
  const scoped = owner && (part || qualified?.[2] === '.') ? owner : undefined;
  const terms = scoped ?? (owner ? `${owner} ${member}` : member);
  return { terms, member, kind, scoped, owner };
}

function memberLinks({ url, title, anchors }: Page, member: string, kind?: string) {
  if (!anchors || !title.startsWith('metro-')) return [];
  const exact: Result[] = [];
  const otherCase: Result[] = [];
  const key = normalizeName(member);
  for (const anchor of anchors) {
    const dash = anchor.id.indexOf('-');
    const group = anchor.id.slice(0, dash);
    const name = anchor.id.slice(dash + 1);
    if (!kinds[group] || (kind && group !== kind) || name.toLowerCase() !== key) continue;
    const matches = name === member ? exact : otherCase;
    matches.push({ url: `${url}#${anchor.id}`, title, text: kinds[group], member: anchor.text });
  }
  // Keep the distinction between e.g. the readonly attribute and the readOnly property.
  return exact.length ? exact : otherCase;
}

async function pages(terms: string): Promise<Page[]> {
  if (import.meta.env.DEV) {
    devIndex ??= fetch(withBase('/search.json')).then(response => response.json()).catch(error => {
      devIndex = undefined;
      throw error;
    });
    return devIndex!;
  }
  const path = withBase('/pagefind/pagefind.js');
  pagefind ??= import(/* @vite-ignore */ path).then(async (module: Pagefind) => {
    await module.options({ baseUrl: withBase('/') });
    return module;
  }).catch(error => {
    pagefind = undefined;
    throw error;
  });
  const response = await (await pagefind).search(terms);
  // Pagefind exposes titles and anchors only after loading a result. Bound fragment requests.
  return Promise.all(response.results.slice(0, limit).map(async result => {
    const data = await result.data();
    const { url, anchors, meta: { title, description } } = data;
    if (description) return { url, title, anchors, text: description };
    // Keep source searchable. Show the matching section when the hit is in code.
    const excerpt = new DOMParser().parseFromString(data.excerpt, 'text/html').body.textContent ?? '';
    const section = data.sub_results[0]?.title;
    const source = /<\/?[a-z]|=>|document\.|import ['"{]/i.test(excerpt);
    const text = source ? (section && section !== title ? section : 'Code sample') : excerpt;
    return { url, title, anchors, text };
  }));
}

function shorten(text: string, query: string) {
  const match = text.toLocaleLowerCase().indexOf(query.toLocaleLowerCase());
  if (match > 72) text = '…' + text.slice(match - 48).replace(/^\S*\s+/, '');
  return text.length <= 110 ? text : text.slice(0, 110).replace(/\s+\S*$/, '') + '…';
}

export async function find(query: string): Promise<Result[]> {
  const { terms, title, member, kind, scoped, owner } = parseQuery(query);
  const words = terms.toLowerCase().split(/\s+/);
  const results: Result[] = [];
  for (const page of await pages(terms)) {
    if (scoped && scoped !== page.title) continue;
    const hits = member ? memberLinks(page, member, kind) : [];
    // A name can refer to both a property and an attribute, or a method and an event.
    if (scoped) return hits.slice(0, limit);
    if (hits.length && (!owner || owner === page.title)) {
      results.push(hits[0]);
      continue;
    }
    let text = page.text;
    if (import.meta.env.DEV) {
      const content = `${page.title} ${text}`.toLowerCase();
      if (!words.every(word => content.includes(word))) continue;
      text = text.split(/(?<=\.) /, 1)[0];
    }
    results.push({ url: page.url, title: page.title, text: shorten(text, query) });
  }
  const rank = (result: Result) => result.title === (title ?? owner) ? 2 : result.member ? 1 : 0;
  return results.sort((a, b) => rank(b) - rank(a)).slice(0, limit);
}
