import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const berita = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/berita' }),
  schema: ({ image }) =>
    z.object({
      judul: z.string(),
      tanggal: z.coerce.date(),
      kategori: z.enum(['akademik', 'kemahasiswaan', 'prestasi', 'kerjasama']),
      ringkasan: z.string(),
      gambar: image(),
      alt: z.string(),
    }),
});

export const collections = { berita };
