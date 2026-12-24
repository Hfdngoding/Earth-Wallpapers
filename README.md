# Bumi Real-Time

Wallpaper bumi 3D (WebGL2) dengan siang dan malam mengikuti waktu nyata.

## Upload ke GitHub Pages
1. Buat repository baru, lalu upload `index.html`, `README.md`, dan folder `textures`.
2. Buka Settings > Pages > Deploy from a branch > `main` / root.

## Kontrol
- Geser untuk memutar, ketuk dua kali untuk ganti tampilan orbit atau bola penuh.
- Parameter URL: `?mode=globe`, `?lat=-7&lon=110`.

## Sumber gambar
- Siang: NASA Blue Marble Next Generation, Januari 2004 (5400x2700)
- Malam: NASA Black Marble 2016 (8192x4096)
- Berkas NASA diambil dari github.com/vvanhee/earth-wallpaper
- Awan real-time: github.com/matteason/live-cloud-maps, diperbarui tiap 3 jam. Contains modified EUMETSAT data
- Peta laut dan awan cadangan: contoh three.js

Resolusi tekstur 8K dipakai bila ponsel sanggup, selain itu 4K. Paksa dengan `?res=8k` atau `?res=4k`.
