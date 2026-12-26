import type { RefObject } from 'react';
import type { Channel } from '../types';

interface PlayerCardProps {
  playerCardRef: RefObject<HTMLElement>;
  videoRef: RefObject<HTMLVideoElement>;
  selectedChannel: Channel | null;
  channelMetaText: string;
  isFavorite: boolean;
  isFullscreen: boolean;
  onPreviousChannel: () => void;
  onNextChannel: () => void;
  onVolumeUp: () => void;
  onVolumeDown: () => void;
  onToggleFullscreen: () => void;
  onToggleFavorite: () => void;
  onVideoError: () => void;
}

export function PlayerCard({
  playerCardRef,
  videoRef,
  selectedChannel,
  channelMetaText,
  isFavorite,
  isFullscreen,
  onPreviousChannel,
  onNextChannel,
  onVolumeUp,
  onVolumeDown,
  onToggleFullscreen,
  onToggleFavorite,
  onVideoError
}: PlayerCardProps) {
  const hasStream = Boolean(selectedChannel?.source);

  return (
    <section
      ref={playerCardRef}
      className={`player-card${isFullscreen ? ' is-fullscreen' : ''}`}
      aria-labelledby="player-title"
    >
      <div className="player-frame">
        <video
          ref={videoRef}
          id="tv-player"
          controls
          playsInline
          poster="/assets/theoneos-logo.svg"
          onError={onVideoError}
        />
        <div id="player-empty" className={`player-empty${hasStream ? ' is-hidden' : ''}`}>
          <img src="/assets/theoneos-logo.svg" alt="" />
          <p>Select a channel, paste an HLS/M3U8 URL, or import a legal playlist.</p>
        </div>
        <div className="liquid-controls liquid-channel-controls" aria-label="Channel controls">
          <button
            id="previous-channel-button"
            className="liquid-button"
            type="button"
            aria-label="Previous channel"
            onClick={onPreviousChannel}
          >
            ‹
          </button>
          <button
            id="next-channel-button"
            className="liquid-button"
            type="button"
            aria-label="Next channel"
            onClick={onNextChannel}
          >
            ›
          </button>
        </div>
        <div className="liquid-controls liquid-volume-controls" aria-label="Volume controls">
          <button
            id="volume-up-button"
            className="liquid-button"
            type="button"
            aria-label="Volume up"
            onClick={onVolumeUp}
          >
            +
          </button>
          <button
            id="volume-down-button"
            className="liquid-button"
            type="button"
            aria-label="Volume down"
            onClick={onVolumeDown}
          >
            −
          </button>
        </div>
        <button
          id="fullscreen-button"
          className="liquid-button fullscreen-button"
          type="button"
          aria-label="Toggle full screen"
          aria-pressed={isFullscreen}
          onClick={onToggleFullscreen}
        >
          {isFullscreen ? '⛶ Exit full screen' : '⛶ Full screen'}
        </button>
      </div>
      <div className="now-playing">
        <div>
          <p className="eyebrow">Now playing</p>
          <h3 id="player-title">{selectedChannel ? selectedChannel.name : 'No channel selected'}</h3>
          <p id="channel-meta">{channelMetaText}</p>
        </div>
        <button
          id="favorite-button"
          type="button"
          className="ghost-button"
          aria-pressed={isFavorite}
          disabled={!selectedChannel}
          onClick={onToggleFavorite}
        >
          {isFavorite ? '★ Favorite' : '☆ Favorite'}
        </button>
      </div>
    </section>
  );
}
