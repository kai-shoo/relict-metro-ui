import controls from './component-api/controls';
import navigation from './component-api/navigation';
import forms from './component-api/forms';
import commands from './component-api/commands';
import feedback from './component-api/feedback';
import data from './component-api/data';
import layout from './component-api/layout';
import media from './component-api/media';
import motion from './component-api/motion';
import { componentGroups } from './component-groups';

type Attribute = readonly [typeOrChoices: string, description: string, propertyIfDifferent?: string | null];
type Property = readonly [type: string, description: string];
type Descriptions = Readonly<Record<string, string>>;
interface Groups {
  attributes: Readonly<Record<string, Attribute>>;
  properties: Readonly<Record<string, Property>>;
  methods: Descriptions;
  events: Descriptions;
  slots: Descriptions;
  parts: readonly string[];
}
type Api = {
  readonly html: string;
  readonly script?: string;
} & Readonly<Partial<Groups>> & {
  [K in keyof Groups]: Readonly<Pick<Groups, K>>
}[keyof Groups];

const titles = {
  attributes: 'Attributes',
  properties: 'JavaScript properties',
  methods: 'Methods',
  events: 'Events',
  slots: 'Slots',
  parts: 'CSS parts',
} satisfies Record<keyof Groups, string>;

const prefixes = {
  attributes: 'attribute', properties: 'property', methods: 'method',
  events: 'event', slots: 'slot', parts: 'part',
} satisfies Record<keyof Groups, string>;

// componentGroups checks the directory against the installed release tags.
const sources: readonly Readonly<Record<string, Api>>[] = [
  controls, navigation, forms, commands, feedback, data, layout, media, motion,
];
const expected = new Set<string>(componentGroups.flatMap(group => group.names));
const directory = new Map<string, Api>();
for (const source of sources) {
  for (const [name, api] of Object.entries(source)) {
    const tag = `metro-${name}`;
    if (directory.has(tag)) throw new Error(`Duplicate API for ${tag}`);
    if (!expected.delete(name)) throw new Error(`Unexpected API for ${tag}`);
    directory.set(tag, api);
  }
}
if (expected.size) throw new Error(`Missing APIs: ${[...expected].join(', ')}`);

export function componentApi(tag: string) {
  const api = directory.get(tag);
  if (!api) throw new Error(`Missing API for ${tag}`);
  const groups = (Object.keys(titles) as (keyof Groups)[]).flatMap(slug => {
    const entries = api[slug];
    if (!entries) return [];
    if (!Object.keys(entries).length) throw new Error(`Empty ${slug} for ${tag}`);
    const rows = Object.entries<Attribute | Property | string>(entries).map(([name, value]) => {
      const [type, description, property] = typeof value === 'string' ? ['', value] : value;
      // Method signatures can change without breaking shared links.
      const label = slug === 'parts' ? description : name;
      const id = `${prefixes[slug]}-${label.split('(')[0]}`;
      const alias = property && property !== name ? `property-${property}` : undefined;
      return { id, name: label, type, description, property, alias };
    });
    return [{ slug, text: titles[slug], depth: 3, rows }];
  });
  if (!groups.length) throw new Error(`No API entries for ${tag}`);
  return { html: api.html, script: api.script, groups };
}
