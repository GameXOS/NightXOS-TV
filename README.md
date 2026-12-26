# Türksat 4A TV Hub

A React + TypeScript + Vite web TV application for organizing Türksat 4A channel listings, loading public internet TV streams, importing legal M3U playlists, and playing live HLS streams in a central media player.

## Important signal note

Türksat 4A channels are broadcast by satellite. A browser cannot receive satellite broadcasts through Wi‑Fi or Bluetooth alone. This app is designed for:

- official broadcaster web/HLS stream URLs,
- the built-in public internet stream loader for the IPTV-Org Turkey playlist,
- legal IPTV/M3U playlists,
- streams exposed over your local Wi‑Fi network by a DVB-S2 satellite tuner or gateway.

Bluetooth is only suitable for pairing nearby devices and cannot carry the satellite broadcast itself.

## Features

- **Channel browser**: 59 starter Türksat-style channels (with public HLS URLs preconfigured for TRT channels and beIN SPORTS XTRA), Turkish-locale case-insensitive search, and category filters (`All`, `National`, `News`, `Sports`, `Kids`, `Local`).
- **Central HLS video player**: Plays `.m3u8` streams via `hls.js` with fallback to native HTML5 video playback, plus error and empty states.
- **Floating liquid-glass controls**: Previous/next playable channel, volume up/down, and fullscreen toggle (also exposed on `window.turksatPlayerControls`).
- **Favorites**: Persisted in `localStorage` under `turksatFavorites`.
- **Stream tools**: Play custom live stream URLs, import local `.m3u`/`.m3u8` playlist files, and fetch the public IPTV-Org Turkey playlist (`https://iptv-org.github.io/iptv/countries/tr.m3u`).

## Development

```bash
npm install
npm run dev
```

The dev server listens on `http://0.0.0.0:3000`.

## Build & Type Check

```bash
npm run lint
npm run build
```

## Limitations compared to the original Android app

- The original Android `MainActivity.java` queried installed Android launcher packages (`PackageManager.queryIntentActivities`) to show a native **Apps** drawer and used `AudioManager` for system volume. Web browsers cannot list or launch OS apps or control hardware system volume, so the app drawer is omitted and volume controls adjust the HTML5 `<video>` element volume.
