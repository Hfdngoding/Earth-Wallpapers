# Earth Wallpapers: Real-Time Earth

A WebGL2 3D Earth wallpaper whose day and night follow the real time.

**Live demo:** https://hfdngoding.github.io/Earth-Wallpapers/

## Screenshots
| Day | Twilight |
| --- | --- |
| ![Daytime view of Southeast Asia and Australia with the location dot](screenshots/day.jpg) | ![Day and night boundary with twilight glow](screenshots/twilight.jpg) |
| **Night** | **Close-up city lights** |
| ![Night side of Earth with city lights](screenshots/night.jpg) | ![Close-up of city lights across Java and Bali](screenshots/orbit.jpg) |

## Features
- Real-time sunlight: day, night, twilight glow and city lights
- Axial tilt shown relative to Earth's orbital plane
- Live clouds, updated by the source every 3 hours, with a local fallback
- Thin atmospheric haze and ocean sun glint
- Centers on your location with a green dot (if permission is granted)
- Static full-globe view, redrawn once per second to save battery

## URL parameters
| Parameter | Description |
| --- | --- |
| `?lat=-7&lon=110.4` | Set the location manually (no GPS permission needed) |
| `?mode=orbit` | Close-up orbit view (no location dot) |
| `?time=2026-12-24T23:00:00Z` | Preview a specific time |
| `?res=4k` / `?res=8k` | Force texture resolution |

Combine parameters with `&`, for example `?lat=-7&lon=110.4&res=4k`.

## Location and privacy
Your position is rounded to one decimal place (about 11 km) and stored only in your browser. Without permission, the view defaults to Indonesia and no dot is shown.

## Deploy to GitHub Pages
1. Upload `index.html`, `README.md` and these images, either next to `index.html` or in a `textures` folder:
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
