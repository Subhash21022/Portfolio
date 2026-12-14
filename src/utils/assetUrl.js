/**
 * Resolves a public/ asset path against Vite's configured BASE_URL
 * so root hosts ('/') and GitHub Pages ('/Portfolio-Main/') both load cleanly.
 */
export function assetUrl(path) {
  if (!path) return path;
  const base = import.meta.env.BASE_URL || '/';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith(base)) {
    return path;
  }
  const clean = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${clean}`;
}
