export const SITE_URL = "https://www.vasbpo.net";

export function absoluteUrl(path = ""): string {
  if (!path || path === "/") {
    return SITE_URL;
  }
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalizedPath}`;
}
