# Luqzino — Midnight Skyline

A static profile for [luqzino.github.io](https://luqzino.github.io/). All runtime files live in this repository. No build, API keys or external media services are required.

## Personalize

Edit [config.js](config.js) and refresh. Keep the quotation marks around text and use paths relative to index.html. File names are case-sensitive on GitHub Pages.

| Setting | What to change |
| --- | --- |
| `name`, `phrases` | Set the heading and the list of lowercase lines. Reduced motion displays the first line. |
| `links` | Paste full HTTPS profile or invite URLs. Leave unused entries empty. Add objects with `label` and `url` to `custom`. Telegram and GitHub open directly. A Discord handle beginning with @ copies the username without the @ for Add Friend. Replace the handle with a full Discord URL to link directly. |
| `showShare`, `showClock` | Toggle native sharing or link copying and the desktop New York clock. |
| `music` | Set title, artist, cover, volume from 0 to 1, loop and playOnEnter. Set src to an empty string to remove the player. |
| `animation` | Change the entrance, typing, deletion and hold times in milliseconds. Drift uses seconds. Set parallax to false to disable mouse tracking. Set enabled to false to stop motion. The device's reduced-motion preference always wins. |

## Replace the media

Overwrite the files below or edit the corresponding config paths. Use media you have permission to publish.

- **assets/avatar.webp** — Square portrait, ideally 320 px or larger. A missing image shows the first letter of the name.
- **assets/skyline.webp** — Wide skyline still. Keep important details near the left third for portrait phones. This also supplies the default album art. Set music.cover to a separate square image for independent artwork.
- **assets/skyline.mp4** — Optional. Add an H.264 MP4 with matching start and end frames, then set background.useVideo to true. The video is muted and loops inline. Keep the WebP for loading, blocked video and reduced motion. A Canvas skyline appears if neither source loads.
- **assets/music.mp3** — Replace the 48-second ambient loop and update the title and artist. Playback starts on entry when allowed. Visitors can press Play if blocked. Missing or unsupported audio hides the player.
- **assets/favicon.svg** — Replace the tab icon if desired.

The skyline is AI-generated. The monochrome avatar is an AI-assisted close-up of the supplied painting. The instrumental “After Hours” was synthesized for this page. “Midnight Skyline” is a project credit. Manrope is bundled under the [SIL Open Font License](assets/OFL.txt).

## Preview and publish

1. From this directory run `python3 -m http.server 3000` and open [localhost](http://localhost:3000/). Click, tap or press Tab then Enter. Check audio, links and the phone layout. Use a server with byte-range support for accurate seeking tests.
2. Merge the site branch into `main`, keeping index.html and .nojekyll at the root.
3. In **Settings → Pages**, confirm **Deploy from a branch**, **main** and **/ (root)**. These are the current settings for this repository.
4. Check the Pages deployment in **Actions**, then visit [luqzino.github.io](https://luqzino.github.io/). Later commits to main trigger another deployment. If old assets persist, refresh the browser cache or change their filenames in config.js.

Only commit public information. Visitors can read config.js and download every media file.
