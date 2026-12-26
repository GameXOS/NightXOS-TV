export interface Channel {
  name: string;
  category: string;
  language: string;
  country?: string;
  source: string;
  note?: string;
  sourceLabel?: string;
  logo?: string;
}

export interface RemotePlaylist {
  id: string;
  country: string;
  label: string;
  language: string;
  url: string;
}

export type CategoryFilter = 'all' | 'National' | 'News' | 'Sports' | 'Kids' | 'Local';
export type CountryFilter = 'all' | 'Turkey' | 'USA' | 'Bahrain' | 'Iran' | 'Iraq';

export interface TurksatPlayerControls {
  nextChannel: () => void;
  previousChannel: () => void;
  volumeUp: () => void;
  volumeDown: () => void;
  toggleFullscreen: () => Promise<void>;
}

declare global {
  interface Window {
    turksatPlayerControls?: TurksatPlayerControls;
  }
}
