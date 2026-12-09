# Boost X — 9 December 2026

[![make.fun · boost-x-daily-20261208-2000](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/jamete21/boost-x-daily-20261208-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/jamete21/boost-x-daily-20261208-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)

Entry ini berisi 4 postingan X yang masing-masing meng-quote postingan @makefunai berbeda:

1. https://x.com/125Supra30916/status/2130599289969647818
2. https://x.com/125Supra30916/status/2130599650914939300
3. https://x.com/125Supra30916/status/2130599887733723359
4. https://x.com/125Supra30916/status/2130687664508801256

Daftar lengkapnya ada di `POSTS.json`. Program `main.ts` menyalin `POSTS.json` ke direktori output yang ditentukan lewat `MAKEFUN_OUTPUT_DIR`.

## Cara kerja

`main.ts` (Node 22+, standard library saja) menentukan lokasi repositori dari
lokasi file itu sendiri, lalu menyalin `POSTS.json` ke direktori output. Direktori
bot dibaca dari `MAKEFUN_BOT_DIR` (default `/bot`) dan direktori output dari
`MAKEFUN_OUTPUT_DIR` (default `/output`). Bila penyalinan gagal, program mencetak
pesan error dan keluar dengan kode 1; bila berhasil, keluar dengan kode 0. Output
selalu byte-identik setiap kali dijalankan.
