export function assetUrl(path) {
  if (!path) return '';

  if (/^https?:\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }

  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}