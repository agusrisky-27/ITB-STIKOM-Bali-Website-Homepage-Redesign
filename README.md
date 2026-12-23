# Website ITB STIKOM Bali

Redesign website ITB STIKOM Bali, dibangun dengan [Astro](https://astro.build) dan di-deploy di Vercel.

## Menjalankan

```sh
npm install
npm run dev      # server pengembangan
npm run build    # hasil di dist/
```

## Mengubah isi

- Tahun ajaran, tanggal pendaftaran, kontak, menu, dan program studi: `src/data/situs.ts`
- Berita: tambah file `.md` di `src/content/berita/`, fotonya di `src/assets/berita/`
- Halaman lain: `src/pages/`
- Warna dan huruf: bagian `:root` di `src/styles/global.css`
