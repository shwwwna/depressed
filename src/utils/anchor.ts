// A URL-safe id made from a heading, e.g. "Feel unwanted, abandoned" -> "feel-unwanted-abandoned".
export const anchor = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
