# Atheer Podcasts website

Run `npm run build` to regenerate both languages after changing the files in this folder, then `npm test`. No external build dependencies are required. Commit the generated HTML and sitemap together with their source. The main branch publishes to Netlify. Existing Apple Universal Link paths are handled by the app. The marketing guide lives under /guides/ to avoid the older /podcast* match cached by iOS.

- `copy.mjs` contains the release version, both languages, listening features, support answers, transcript cues and App Store URL.
- `build.mjs` and `ui.mjs` render the site, navigation, guide, SEO metadata and sitemap. The four share routes use separate, non-indexed templates.
- `legal.mjs` contains the privacy notice and terms. Check them against the current release and backend before changing processor or retention claims.
- Test the media using an HTTP server that supports byte ranges. A server that ignores Range will not accurately demonstrate seeking.

## Media

The Atheer icon and localized iPad captures are from build 301. Apple download badges come from the existing Atheer marketing materials. Night Fishing is an original Atheer story featuring synthetic narration. The homepage uses the campaign artwork, soundtrack and English film with English captions and Arabic subtitles. No private review cuts or their audio are published.

The Arabic guide uses WikiPodcast Morocco episode 11 with Dr. Walaa Abdel Moneim, recorded by Anass Sedrati. Atheer excerpted approximately 3:31 to 4:00, trimmed a partial word, encoded audio and supplied the transcript. Both the adapted recording and transcription are licensed under CC BY-SA 4.0. The guide includes the credits and links.

- https://commons.wikimedia.org/wiki/File:Wikipodcast_Morocco_-_Episode_11.webm
- https://creativecommons.org/licenses/by-sa/4.0/

The Smart Speed comparison uses prepared clips at the same speaking rate. We added a 1.6-second pause to each longer example to illustrate the difference. These clips do not measure the app’s performance. The English pair uses the first line of the synthetic Night Fishing narration. The Arabic pair adapts the first sentence of the credited WikiPodcast Morocco excerpt above. Both Arabic edits are available under CC BY-SA 4.0. Each player loads audio on demand. `waveforms.mjs` documents the edits and holds the measured 50 ms waveform bars for the four MP3s.

Font licenses accompany the fonts under assets/.

The 32-character hexadecimal .txt file at the site root is the public IndexNow ownership proof, not a service credential. IndexNow submissions should cover only changed public URLs in the sitemap. Keep share pages, personal playback links and API routes out of submissions.
