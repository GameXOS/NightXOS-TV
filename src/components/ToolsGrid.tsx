import { useRef, useState, type FormEvent } from 'react';
import { remotePlaylists } from '../data/channels';

interface ToolsGridProps {
  onPlayCustomStream: (name: string, url: string) => void;
  onImportPlaylistFile: (file: File | null) => Promise<void>;
  onLoadRemotePlaylists: (playlistIds?: string[]) => Promise<void>;
  remotePlaylistLoading: boolean;
  remotePlaylistStatus: string;
}

export function ToolsGrid({
  onPlayCustomStream,
  onImportPlaylistFile,
  onLoadRemotePlaylists,
  remotePlaylistLoading,
  remotePlaylistStatus
}: ToolsGridProps) {
  const [streamName, setStreamName] = useState('');
  const [streamUrl, setStreamUrl] = useState('');
  const playlistInputRef = useRef<HTMLInputElement | null>(null);

  function handleStreamSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedUrl = streamUrl.trim();
    if (!trimmedUrl) return;
    onPlayCustomStream(streamName.trim() || 'Custom live stream', trimmedUrl);
    setStreamName('');
    setStreamUrl('');
  }

  async function handlePlaylistSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const file = playlistInputRef.current?.files?.[0] || null;
    await onImportPlaylistFile(file);
    if (file && playlistInputRef.current) {
      playlistInputRef.current.value = '';
    }
  }

  return (
    <section className="tools-grid" aria-label="Stream tools">
      <form id="stream-form" className="tool-card" onSubmit={handleStreamSubmit}>
        <h3>Play a live stream URL</h3>
        <p>Paste an official HLS (.m3u8), MP4, or browser-supported stream URL.</p>
        <label htmlFor="stream-name">Channel name</label>
        <input
          id="stream-name"
          type="text"
          placeholder="My Live Stream"
          value={streamName}
          onChange={(event) => setStreamName(event.target.value)}
        />
        <label htmlFor="stream-url">Stream URL</label>
        <input
          id="stream-url"
          type="url"
          placeholder="https://example.com/live/channel.m3u8"
          required
          value={streamUrl}
          onChange={(event) => setStreamUrl(event.target.value)}
        />
        <button type="submit">Play stream</button>
      </form>

      <form id="playlist-form" className="tool-card" onSubmit={handlePlaylistSubmit}>
        <h3>Import M3U playlist</h3>
        <p>Add legal IPTV channels from a local M3U file exported by your provider or tuner.</p>
        <label htmlFor="playlist-file">M3U playlist</label>
        <input
          ref={playlistInputRef}
          id="playlist-file"
          type="file"
          accept=".m3u,.m3u8,audio/x-mpegurl,application/vnd.apple.mpegurl"
        />
        <button type="submit">Import playlist</button>
      </form>

      <div className="tool-card internet-card">
        <h3>Add public internet TV</h3>
        <p>
          Fetches public Turkey, USA, Bahrain, Iran, and Iraq IPTV streams from IPTV-Org and merges
          them into the channel list.
        </p>
        <button
          id="remote-playlist-button"
          type="button"
          disabled={remotePlaylistLoading}
          onClick={() => onLoadRemotePlaylists()}
        >
          Load all public streams
        </button>
        <div className="region-load-row" aria-label="Load by country">
          {remotePlaylists.map((playlist) => (
            <button
              key={playlist.id}
              type="button"
              className="chip"
              disabled={remotePlaylistLoading}
              onClick={() => onLoadRemotePlaylists([playlist.id])}
            >
              {playlist.country}
            </button>
          ))}
        </div>
        <small id="remote-playlist-status">{remotePlaylistStatus}</small>
      </div>

      <div className="tool-card connection-card">
        <h3>Wi‑Fi / Bluetooth notes</h3>
        <ul>
          <li>Wi‑Fi can carry IPTV streams from official broadcasters, apps, or LAN tuners.</li>
          <li>Bluetooth is for nearby device pairing and cannot carry Türksat satellite broadcast signals.</li>
          <li>To receive every satellite channel, connect a DVB‑S2 dish/tuner and expose legal streams over LAN.</li>
        </ul>
      </div>
    </section>
  );
}
