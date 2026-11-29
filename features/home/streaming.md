# Homepage worship video

## Current fallback

The third homepage slide uses a locally captured worship photograph as its preview. It is a general preview, not a thumbnail of a verified latest broadcast. Clicking play loads the same YouTube worship playlist used by the original public worship page. The player loads only after a click; it never starts audio when the slide rotates into view. Rotation stops during playback, and selecting another slide unmounts the player.

The always-visible YouTube link goes to Victory's Streams tab so visitors can choose a current broadcast or a recording even if embedding is blocked. The slide does not display a “Live now” badge or claim a particular video is the latest. Playlist playback order is controlled in YouTube Studio; the site cannot guarantee that its first item is the latest completed stream.

This fallback was selected because no YouTube Data API key is available yet. **Automatic live-first/latest-completed selection is not wired up in this version.** Adding a key alone will not enable it; implement the server resolver below when credentials are ready.

## Editing locations

- `config/hero.ts`: titles, worship times, image paths, playlist ID, channel link and rotation interval.
- `pages/HomePage/components/HeroSlideshow/`: slide assembly, automatic rotation and interaction handling.
- `pages/HomePage/components/WorshipOnlinePreview/`: click-to-play poster and playlist iframe.
- `pages/HomePage/components/SlideshowControls/`: arrows, slide selectors and pause/resume.

Keep every component in its own folder with a named export. Preview, promotion and control styles now use Tailwind classes in their TSX files; `HeroSlideshow.module.css` retains the overlapping crossfade and specialized hero layout. Do not edit the generated migration snapshot for homepage slideshow changes.

## Prepare automatic live/latest selection

1. In a church-owned Google Cloud project, enable **YouTube Data API v3** and create an API key. Restrict it to that API and to the server's IP addresses where deployment supports a stable outbound address. Follow Google's [API setup guide](https://developers.google.com/youtube/v3/getting-started).
2. Save it locally in the ignored `.env.local` file as `YOUTUBE_API_KEY=your-key`. Set the same server-only variable in the deployment environment. Never use a `NEXT_PUBLIC_` prefix or commit the key. Restart the local server after changing environment variables.
3. Resolve and verify the church's channel ID for `@victorylutheranjax` using [channels.list](https://developers.google.com/youtube/v3/docs/channels/list). A handle is not a channel ID.
4. Add a server-only resolver under `features/worship/lib/` and a thin public read-only route handler. Use [search.list](https://developers.google.com/youtube/v3/docs/search/list) with `channelId`, `type=video` and `eventType=live`; when no live broadcast exists, search `eventType=completed` and `order=date`. Verify candidate broadcasts with [videos.list](https://developers.google.com/youtube/v3/docs/videos/list), including actual start/end times and embedding availability. Do not substitute a Short, future scheduled stream, or ordinary upload for the last livestream.
5. Cache requests centrally and choose a refresh interval appropriate to the project's available quota. Return only the public video ID, title, thumbnail and verified status to the browser. Keep keys, raw provider errors and credential-bearing URLs on the server. Sort completed candidates by actual end time before selecting the latest.
6. Update `WorshipOnlinePreview` to use the resolved thumbnail/video ID. Show “Live now” only for a verified active broadcast. Retain the current playlist and channel link for absent credentials, timeouts, quota failures, empty results or unavailable videos.
7. Verify live, completed, upcoming-only, empty, disabled-embed and API-error cases with fixtures; then validate against the actual channel during a service. Exact live-provider behavior cannot be certified with only a playlist URL.

No accounts, OAuth, database or CMS are required for this public-read integration.
