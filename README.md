# MISM Portfolio

Portofolio personal Muhammad Ifan Sidiq Maulana (MISM / IVANKA) — Fullstack Developer & AI/ML Enthusiast. Dibangun dengan React + Vite, menampilkan profil, tech stack, karya/proyek, dan sertifikasi secara dinamis.

## Fitur

- **Multi-page** dengan React Router — Home dan halaman Works terpisah
- **Dark/Light mode** melalui `ThemeContext`
- **Dwibahasa (ID/EN)** melalui `LangContext`
- **Data dinamis** untuk proyek & sertifikasi yang diambil dari Supabase
- **Animasi interaktif** dengan Framer Motion (blobs, custom cursor, scroll progress, marquee, dsb.)
- Desain responsif dengan Tailwind CSS

## Tech Stack

- React 19 + Vite
- Tailwind CSS 4
- Framer Motion
- React Router
- Supabase (data proyek & sertifikasi)
- Oxlint

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buat file `.env` di root project dan isi kredensial Supabase:

```
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

## Script

| Perintah          | Keterangan                    |
| ------------------ | ------------------------------ |
| `npm run dev`      | Menjalankan dev server         |
| `npm run build`    | Build untuk production         |
| `npm run preview`  | Preview hasil build            |
| `npm run lint`     | Menjalankan Oxlint             |

## Struktur Proyek

```
src/
├── components/   # Komponen UI (Hero, About, Navbar, dsb.)
├── pages/        # Halaman (HomePage, WorksPage)
├── context/      # Theme & Language context
├── hooks/        # Custom hooks
├── data/         # Data statis (skills, social, translations)
└── lib/          # Supabase client & helper lainnya
```

## Kontak

- GitHub: [@fanmaull03](https://github.com/fanmaull03)
- LinkedIn: [muhammadifan-m](https://www.linkedin.com/in/muhammadifan-m)
- Email: ifanmaul03@gmail.com
