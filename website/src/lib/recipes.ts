interface Recipe {
  slug: string;
  text: string;
  instruction: string;
  html: string;
  setup: (root: HTMLElement) => void;
}

const examples: Recipe[] = [
  {
    slug: 'filter-a-list',
    text: 'Filter a list',
    instruction: 'Type part of a station name to show only matching stations.',
    html: `<metro-text-box label="Find a station" type="search"></metro-text-box>
<metro-list-view label="Stations">
  <metro-list-item value="central">Central</metro-list-item>
  <metro-list-item value="north">North Park</metro-list-item>
  <metro-list-item value="river">River Park</metro-list-item>
</metro-list-view>
<output></output>`,
    setup: (root) => {
      const field = root.querySelector('metro-text-box')!;
      const stations = root.querySelectorAll('metro-list-item');
      const status = root.querySelector('output')!;
      field.addEventListener('input', () => {
        const query = field.value.trim().toLowerCase();
        let count = 0;
        for (const station of stations) {
          station.hidden = !station.textContent.toLowerCase().includes(query);
          if (!station.hidden) count++;
        }
        status.value = count ? `Matches: ${count}` : 'No stations found';
      });
    },
  },
  {
    slug: 'confirm-a-deletion',
    text: 'Confirm a deletion',
    instruction: 'Select Discard draft, then cancel or confirm to return focus to the button.',
    html: `<metro-text-box label="Draft" value="Meet me at noon."></metro-text-box>
<metro-button>Discard draft</metro-button>
<metro-dialog label="Discard this draft?">
  <p>This clears the text in the draft.</p>
  <button slot="actions" type="button" data-metro-value="cancel">Cancel</button>
  <button slot="actions" type="button" data-metro-value="discard">Discard</button>
</metro-dialog>`,
    setup: (root) => {
      const draft = root.querySelector('metro-text-box')!;
      const trigger = root.querySelector('metro-button')!;
      const dialog = root.querySelector('metro-dialog')!;
      const cancel = dialog.querySelector<HTMLButtonElement>('[data-metro-value="cancel"]')!;
      trigger.addEventListener('click', () => {
        cancel.autofocus = true;
        dialog.show(trigger);
      });
      dialog.addEventListener('metro-close', () => {
        cancel.autofocus = false;
        if (dialog.returnValue === 'discard') draft.value = '';
      });
    },
  },
  {
    slug: 'control-volume',
    text: 'Control volume',
    instruction: 'Set the volume, then switch the sound off and on to restore the previous level.',
    html: `<metro-toggle-switch label="Sound" checked></metro-toggle-switch>
<metro-slider label="Volume" min="0" max="100" value="40"></metro-slider>
<output></output>`,
    setup: (root) => {
      const sound = root.querySelector('metro-toggle-switch')!;
      const volume = root.querySelector('metro-slider')!;
      const level = root.querySelector('output')!;
      const update = () => {
        volume.disabled = !sound.checked;
        level.value = sound.checked ? volume.value + '%' : 'Muted';
      };
      sound.addEventListener('change', update);
      volume.addEventListener('input', update);
      update();
    },
  },
];

export const recipes = examples.map((example) => ({
  ...example,
  tags: [...new Set(Array.from(example.html.matchAll(/<(metro-[\w-]+)\b/g), match => match[1]))],
}));

export function recipeFor(tag: string): { title: string; href: string } | undefined {
  const recipe = recipes.find(({ tags }) => tags.includes(tag));
  if (recipe) return { title: recipe.text, href: `/recipes/#${recipe.slug}` };
}
