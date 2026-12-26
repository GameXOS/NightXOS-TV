import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Hls from 'hls.js';
import type { CategoryFilter, Channel, CountryFilter } from './types';
import { FAVORITES_STORAGE_KEY, remotePlaylists, starterChannels } from './data/channels';
import {
  loadFavorites,
  mergeChannels,
  normalizeTurkish,
  parseM3U,
  saveFavorites
} from './utils/m3u';
import { BootSplash } from './components/BootSplash';
import { Sidebar } from './components/Sidebar';
import { PlayerCard } from './components/PlayerCard';
import { ToolsGrid } from './components/ToolsGrid';

const DEFAULT_META_TEXT = 'Choose a channel from the list to start.';
const STREAM_ERROR_TEXT =
  'The stream could not be played by this browser. Check that the URL is legal, online, and CORS-enabled.';

function buildChannelMeta(channel: Channel): string {
  const streamStatus = channel.source
    ? `Live stream loaded${channel.sourceLabel ? ` from ${channel.sourceLabel}` : ''}`
    : 'Paste, import, or fetch an official/public stream URL to watch.';
  return [channel.country, channel.category, channel.language, streamStatus]
    .filter(Boolean)
    .join(' • ');
}

export function App() {
  const [channels, setChannels] = useState<Channel[]>(() => [...starterChannels]);
  const [favorites, setFavorites] = useState<Set<string>>(() =>
    loadFavorites(FAVORITES_STORAGE_KEY)
  );
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [countryFilter, setCountryFilter] = useState<CountryFilter>('all');
  const [query, setQuery] = useState('');
  const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);
  const [channelMetaText, setChannelMetaText] = useState(DEFAULT_META_TEXT);
  const [signalLabel, setSignalLabel] = useState('Ready');
  const [remotePlaylistLoading, setRemotePlaylistLoading] = useState(false);
  const [remotePlaylistStatus, setRemotePlaylistStatus] = useState(
    'Source: iptv-org public playlists (Turkey, USA, Bahrain, Iran, Iraq)'
  );
  const [isFullscreen, setIsFullscreen] = useState(false);

  const playerCardRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);

  const visibleChannels = useMemo(() => {
    const normalizedQuery = normalizeTurkish(query.trim());
    return channels.filter((channel) => {
      const searchable = normalizeTurkish(
        `${channel.name} ${channel.category} ${channel.language} ${channel.country || ''} ${channel.note || ''}`
      );
      const matchesCountry =
        countryFilter === 'all' ||
        (channel.country || '').toLowerCase() === countryFilter.toLowerCase();
      const matchesCategory = filter === 'all' || channel.category === filter;
      return matchesCountry && matchesCategory && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [channels, countryFilter, filter, query]);

  const destroyHls = useCallback(() => {
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }
  }, []);

  const clearPlayer = useCallback(() => {
    destroyHls();
    const video = videoRef.current;
    if (!video) return;
    video.removeAttribute('src');
    video.load();
  }, [destroyHls]);

  const playSource = useCallback(
    (source: string) => {
      destroyHls();
      const video = videoRef.current;
      if (!video) return;

      if (source.includes('.m3u8') && Hls.isSupported()) {
        const hls = new Hls();
        hlsRef.current = hls;
        hls.loadSource(source);
        hls.attachMedia(video);
        return;
      }

      video.src = source;
      video.load();
    },
    [destroyHls]
  );

  useEffect(() => {
    return () => {
      destroyHls();
    };
  }, [destroyHls]);

  const selectChannel = useCallback(
    (channel: Channel) => {
      setSelectedChannel(channel);
      setChannelMetaText(buildChannelMeta(channel));
      if (channel.source) {
        playSource(channel.source);
        setSignalLabel('Streaming');
      } else {
        clearPlayer();
        setSignalLabel('Needs URL');
      }
    },
    [clearPlayer, playSource]
  );

  const selectAdjacentChannel = useCallback(
    (direction: number) => {
      const playableChannels = channels.filter((channel) => channel.source);
      if (!playableChannels.length) {
        setSignalLabel('No streams');
        return;
      }
      const currentIndex = Math.max(
        0,
        playableChannels.findIndex((channel) => channel.name === selectedChannel?.name)
      );
      const nextIndex = (currentIndex + direction + playableChannels.length) % playableChannels.length;
      selectChannel(playableChannels[nextIndex]);
    },
    [channels, selectChannel, selectedChannel?.name]
  );

  const adjustPlayerVolume = useCallback((delta: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.volume = Math.min(1, Math.max(0, video.volume + delta));
    setSignalLabel(`Volume ${Math.round(video.volume * 100)}%`);
  }, []);

  const togglePlayerFullscreen = useCallback(async () => {
    const card = playerCardRef.current;
    if (!card) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        return;
      }
      await card.requestFullscreen();
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  }, []);

  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(document.fullscreenElement === playerCardRef.current);
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    window.turksatPlayerControls = {
      nextChannel: () => selectAdjacentChannel(1),
      previousChannel: () => selectAdjacentChannel(-1),
      volumeUp: () => adjustPlayerVolume(0.1),
      volumeDown: () => adjustPlayerVolume(-0.1),
      toggleFullscreen: togglePlayerFullscreen
    };
    return () => {
      delete window.turksatPlayerControls;
    };
  }, [adjustPlayerVolume, selectAdjacentChannel, togglePlayerFullscreen]);

  const handleToggleFavorite = useCallback(() => {
    if (!selectedChannel) return;
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(selectedChannel.name)) {
        next.delete(selectedChannel.name);
      } else {
        next.add(selectedChannel.name);
      }
      saveFavorites(FAVORITES_STORAGE_KEY, next);
      return next;
    });
  }, [selectedChannel]);

  const handlePlayCustomStream = useCallback(
    (name: string, url: string) => {
      const customChannel: Channel = {
        name,
        category: 'Imported',
        language: 'Custom',
        source: url,
        note: 'Manual stream URL'
      };
      setChannels((prev) => mergeChannels(prev, [customChannel]));
      selectChannel(customChannel);
    },
    [selectChannel]
  );

  const handleImportPlaylistFile = useCallback(
    async (file: File | null) => {
      if (!file) {
        setSignalLabel('Choose file');
        return;
      }
      const text = await file.text();
      const imported = parseM3U(text);
      setChannels((prev) => mergeChannels(prev, imported));
      setSignalLabel(imported.length ? `${imported.length} added` : 'No streams found');
      if (imported[0]) {
        selectChannel(imported[0]);
      }
    },
    [selectChannel]
  );

  const handleLoadRemotePlaylists = useCallback(
    async (playlistIds?: string[]) => {
      const targets = playlistIds?.length
        ? remotePlaylists.filter((playlist) => playlistIds.includes(playlist.id))
        : remotePlaylists;
      const targetNames = targets.map((p) => p.country).join(', ');

      setRemotePlaylistLoading(true);
      setRemotePlaylistStatus(`Loading public streams (${targetNames})…`);
      setSignalLabel('Loading web');

      try {
        const results = await Promise.allSettled(
          targets.map(async (playlist) => {
            const response = await fetch(playlist.url, { cache: 'no-store' });
            if (!response.ok) {
              throw new Error(`${playlist.label} returned ${response.status}`);
            }
            return parseM3U(await response.text(), {
              category: 'Internet TV',
              language: playlist.language,
              country: playlist.country,
              note: `Public internet stream from ${playlist.label}`,
              sourceLabel: playlist.label
            });
          })
        );

        const imported: Channel[] = [];
        const errors: string[] = [];
        results.forEach((result, idx) => {
          if (result.status === 'fulfilled') {
            imported.push(...result.value);
          } else {
            const msg = result.reason instanceof Error ? result.reason.message : String(result.reason);
            errors.push(`${targets[idx].country}: ${msg}`);
          }
        });

        if (imported.length) {
          setChannels((prev) => mergeChannels(prev, imported));
          if (targets.length === 1) {
            setCountryFilter(targets[0].country as CountryFilter);
          }
          selectChannel(imported[0]);
        }

        if (errors.length && !imported.length) {
          setRemotePlaylistStatus(
            `Could not load streams: ${errors.join('; ')}. Try again later or paste an M3U URL manually.`
          );
          setSignalLabel('Web load error');
        } else if (errors.length) {
          setRemotePlaylistStatus(
            `Added/updated ${imported.length} streams. Failed: ${errors.join('; ')}.`
          );
          setSignalLabel(`${imported.length} web`);
        } else {
          setRemotePlaylistStatus(
            imported.length
              ? `Added/updated ${imported.length} public internet streams (${targetNames}).`
              : `No playable streams were found for ${targetNames}.`
          );
          setSignalLabel(imported.length ? `${imported.length} web` : 'No streams');
        }
      } finally {
        setRemotePlaylistLoading(false);
      }
    },
    [selectChannel]
  );

  const handleVideoError = useCallback(() => {
    setSignalLabel('Stream error');
    setChannelMetaText(STREAM_ERROR_TEXT);
  }, []);

  const isFavorite = selectedChannel ? favorites.has(selectedChannel.name) : false;

  return (
    <>
      <BootSplash />
      <div className="app-shell">
        <Sidebar
          query={query}
          onQueryChange={setQuery}
          filter={filter}
          onFilterChange={setFilter}
          countryFilter={countryFilter}
          onCountryFilterChange={setCountryFilter}
          visibleChannels={visibleChannels}
          totalCount={channels.length}
          selectedChannel={selectedChannel}
          onSelectChannel={selectChannel}
        />
        <main className="main-stage">
          <section className="hero">
            <div>
              <p className="eyebrow">Live stream media center</p>
              <h2>Watch legal live TV streams in one middle player.</h2>
              <p>
                Browse Turkey, USA, Bahrain, Iran, and Iraq news and entertainment channels. Phones,
                tablets, and browsers cannot receive satellite TV directly from Wi‑Fi or Bluetooth,
                but this app can play official web/HLS streams, IPTV playlists, or streams from a
                tuner on your local network.
              </p>
            </div>
            <div className="signal-card" aria-label="Connection status">
              <div className="signal-ring">
                <span />
              </div>
              <strong id="signal-label">{signalLabel}</strong>
              <small>Wi‑Fi / LAN stream input</small>
            </div>
          </section>

          <PlayerCard
            playerCardRef={playerCardRef}
            videoRef={videoRef}
            selectedChannel={selectedChannel}
            channelMetaText={channelMetaText}
            isFavorite={isFavorite}
            isFullscreen={isFullscreen}
            onPreviousChannel={() => selectAdjacentChannel(-1)}
            onNextChannel={() => selectAdjacentChannel(1)}
            onVolumeUp={() => adjustPlayerVolume(0.1)}
            onVolumeDown={() => adjustPlayerVolume(-0.1)}
            onToggleFullscreen={togglePlayerFullscreen}
            onToggleFavorite={handleToggleFavorite}
            onVideoError={handleVideoError}
          />

          <ToolsGrid
            onPlayCustomStream={handlePlayCustomStream}
            onImportPlaylistFile={handleImportPlaylistFile}
            onLoadRemotePlaylists={handleLoadRemotePlaylists}
            remotePlaylistLoading={remotePlaylistLoading}
            remotePlaylistStatus={remotePlaylistStatus}
          />
        </main>
      </div>
    </>
  );
}

export default App;
