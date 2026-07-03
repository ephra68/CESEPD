// ---------- formatage ----------

export function formatDate(dateString: string, locale = 'fr-FR'): string {
  const date = new Date(dateString);
  return date.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDateShort(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function truncate(text: string, length = 150): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trimEnd() + '…';
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function classNames(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

// ---------- media ----------

export function getImageUrl(path?: string | null): string {
  if (!path) return '/placeholder.svg';
  if (path.startsWith('http')) return path;
  const baseUrl = import.meta.env.VITE_STORAGE_URL || 'http://localhost:8000/storage';
  return `${baseUrl}/${path.replace(/^\//, '')}`;
}

export function getFileUrl(path?: string | null): string {
  if (!path) return '#';
  if (path.startsWith('http')) return path;
  const baseUrl = import.meta.env.VITE_STORAGE_URL || 'http://localhost:8000/storage';
  return `${baseUrl}/${path.replace(/^\//, '')}`;
}