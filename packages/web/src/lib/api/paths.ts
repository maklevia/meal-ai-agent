export function buildPath(
  template: string,
  params: Record<string, string>,
): string {
  return template.replace(/:([a-zA-Z]+)/g, (_, key) => {
    const value = params[key];
    if (value === undefined) throw new Error(`Missing path param: ${key}`);
    return encodeURIComponent(value);
  });
}
