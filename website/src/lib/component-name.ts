// Match the HTML tag, its class name and the words people type in the catalog.
export function componentKey(value: string) {
  return value.trim().toLowerCase().replace(/^<|>$/g, '').replace(/[\s-]/g, '');
}
