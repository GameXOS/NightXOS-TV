import type { Channel } from '../types';

export interface ParseM3UDefaults {
  category?: string;
  language?: string;
  country?: string;
  note?: string;
  sourceLabel?: string;
}

export function normalizeTurkish(value: string): string {
  return value.toLocaleLowerCase('tr-TR');
}

export function getChannelInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toLocaleUpperCase('tr-TR');
}

function getM3UAttribute(line: string, attribute: string): string {
  const quoted = line.match(new RegExp(`${attribute}="([^"]+)"`, 'i'));
  if (quoted) return quoted[1];
  const unquoted = line.match(new RegExp(`${attribute}=([^\\s,]+)`, 'i'));
  return unquoted?.[1] || '';
}

export function parseM3U(text: string, defaults: ParseM3UDefaults = {}): Channel[] {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const imported: Channel[] = [];

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (!line.startsWith('#EXTINF')) continue;

    const name = line.split(',').pop()?.trim() || `Imported channel ${imported.length + 1}`;
    const groupTitle = getM3UAttribute(line, 'group-title');
    const logo = getM3UAttribute(line, 'tvg-logo');

    let source = '';
    for (let sourceIndex = index + 1; sourceIndex < lines.length; sourceIndex += 1) {
      if (lines[sourceIndex].startsWith('#EXTINF')) break;
      if (lines[sourceIndex].startsWith('#')) continue;
      source = lines[sourceIndex];
      break;
    }

    if (source) {
      imported.push({
        name,
        category: groupTitle || defaults.category || 'Imported',
        language: defaults.language || 'Playlist',
        country: defaults.country,
        logo,
        source,
        note: defaults.note || 'Imported legal stream',
        sourceLabel: defaults.sourceLabel || 'M3U playlist'
      });
    }
  }

  return imported;
}

export function mergeChannels(existing: Channel[], incoming: Channel[]): Channel[] {
  const next = [...existing];
  for (const channel of incoming) {
    const existingIndex = next.findIndex((item) => item.name === channel.name);
    if (existingIndex >= 0) {
      next[existingIndex] = { ...next[existingIndex], ...channel };
    } else {
      next.unshift(channel);
    }
  }
  return next;
}

export function loadFavorites(storageKey: string): Set<string> {
  try {
    const raw = localStorage.getItem(storageKey);
    const parsed = JSON.parse(raw || '[]');
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((item): item is string => typeof item === 'string'));
    }
  } catch {
    // Ignore malformed localStorage entries
  }
  return new Set();
}

export function saveFavorites(storageKey: string, favorites: Set<string>): void {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...favorites]));
  } catch {
    // Ignore storage quota errors
  }
}
