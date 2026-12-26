# Earth Wallpapers: Real-Time Earth

A WebGL2 3D Earth wallpaper whose day and night follow the real time.

**Live demo:** https://hfdngoding.github.io/Earth-Wallpapers/

## Screenshots
| Day | Twilight |
| --- | --- |
| ![Daytime view of Southeast Asia and Australia with the location dot](day.jpg) | ![Day and night boundary with twilight glow](twilight.jpg) |
| **Night** | **Close-up city lights** |
| ![Night side of Earth with city lights](night.jpg) | ![Close-up of city lights across Java and Bali](orbit.jpg) |

## Features
- Real-time sunlight: day, night, twilight glow and city lights
- Axial tilt shown relative to Earth's orbital plane
- Live clouds, updated by the source every 3 hours, with a local fallback
- Thin atmospheric haze and ocean sun glint
- Centers on your location with a green dot (if permission is granted)
- Full-globe view, redrawn once per second to save battery
- Works offline after the first online visit
- Zoom-in animation when the page appears (off when the device reduces motion)

## URL parameters
| Parameter | Description |
| --- | --- |
| `?lat=-7&lon=110.4` | Set the location manually (no GPS permission needed) |
| `?mode=orbit` | Close-up orbit view (no location dot) |
| `?time=2026-12-24T23:00:00Z` | Preview a specific time |
| `?res=4k` / `?res=8k` | Force texture resolution |

Combine parameters with `&`, for example `?lat=-7&lon=110.4&res=4k`.

## Offline use
Open the site once with internet and leave it open until the textures finish downloading. After that it opens without WiFi or mobile data, using the last downloaded clouds. When the connection returns, clouds update in place without a reload.

- Changes to `index.html` appear on the second opening after they are published.
- After replacing a texture image, change `bumi-shell-v1` in `sw.js` to `v2`.
- The browser may remove saved files if storage runs low or site data is cleared.
- Opening `index.html` directly from device storage does not work.

## Location and privacy
Your position is rounded to one decimal place (about 11 km) and stored only in your browser. Without permission, the view defaults to Indonesia and no dot is shown.

## Deploy to GitHub Pages
1. Upload `index.html`, `README.md`, `sw.js` (next to `index.html`) and these images, either next to `index.html` or in a `textures` folder:
   - `blue-marble.jpg`
   - `black-marble.jpg`
   - `earth_specular_2048.jpg`
   - `earth_clouds.jpg`
2. Go to **Settings > Pages > Deploy from a branch** and select `main` / root.

## Credits
- Day: NASA Blue Marble Next Generation
- Night: NASA Black Marble 2016
- NASA files obtained from [vvanhee/earth-wallpaper](https://github.com/vvanhee/earth-wallpaper)
- Live clouds: [matteason/live-cloud-maps](https://github.com/matteason/live-cloud-maps). Contains modified EUMETSAT data
- Water map and fallback clouds: [three.js](https://github.com/mrdoob/three.js) examples
