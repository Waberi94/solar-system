// Resolves a file in public/ against the site's base path, so the site also works in a subfolder.
// Node scripts import this too, and have no import.meta.env.
export const asset = (path) => (import.meta.env?.BASE_URL ?? '/') + path
