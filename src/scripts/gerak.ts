const tenang = matchMedia('(prefers-reduced-motion: reduce)');
const LENTUR = 'cubic-bezier(.2, .9, .25, 1.08)';

const FOTO = '.sekilas-foto, .ganda img, .berita-utama img, .foto';
const DERET =
  '.bagian-kepala, .bagian > h2, .karier-kepala, .karier-pilihan button, .karier-prodi li, .angka li, .poin > div, .langkah li, .jejak li, .prodi, .ukm li, .gelar li, .berita:not(.berita-utama), .pernyataan, .lipat details, .formulir, .kontak > div';
const PELARI = '.ajakan-maskot';

function hitungNaik(el: HTMLElement) {
  const akhir = el.textContent!;
  const [angka] = akhir.match(/[\d.]+/)!;
  const target = Number(angka.replaceAll('.', ''));
  const mulai = performance.now();
  const langkah = (kini: number) => {
    const t = Math.min((kini - mulai) / 1400, 1);
    el.textContent = t < 1 ? akhir.replace(angka, Math.round(target * (1 - (1 - t) ** 4)).toLocaleString('id-ID')) : akhir;
    if (t < 1) requestAnimationFrame(langkah);
  };
  requestAnimationFrame(langkah);
}

function masuk(el: HTMLElement, urutan: number) {
  el.classList.remove('tunggu');
  if (el.matches(PELARI)) {
    const hop = [0, 1, 2, 3, 4, 5, 6].map((n) => ({
      transform: `translate(${(1 - n / 6) * 130}%, ${n % 2 ? -7 : 0}%) rotate(${n === 6 ? 0 : n % 2 ? -5 : 3}deg)`,
    }));
    el.animate(hop, { duration: 1300, easing: 'cubic-bezier(.3, .6, .4, 1)', fill: 'backwards' });
  } else if (el.matches(FOTO)) {
    el.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0)' }], { duration: 900, delay: urutan * 120, easing: 'cubic-bezier(.65, 0, .15, 1)', fill: 'backwards' });
  } else {
    el.animate([{ opacity: 0, transform: 'translateY(1.75rem)' }, {}], { duration: 600, delay: Math.min(urutan, 12) * 55, easing: LENTUR, fill: 'backwards' });
    const angka = el.matches('.angka li') && el.querySelector('strong');
    if (angka) hitungNaik(angka);
  }
}

if (!tenang.matches) {
  const pengamat = new IntersectionObserver(
    (entri) => {
      entri
        .filter((e) => e.isIntersecting)
        .forEach((e, i) => {
          pengamat.unobserve(e.target);
          masuk(e.target as HTMLElement, i);
        });
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  // Hanya yang masih di bawah layar yang disembunyikan, jadi isi awal langsung terbaca
  const calon = [...document.querySelectorAll<HTMLElement>(`${FOTO}, ${DERET}, ${PELARI}`)].filter((el) => el.getBoundingClientRect().top > innerHeight);
  for (const el of calon) {
    el.classList.add('tunggu');
    pengamat.observe(el);
  }

  const pembuka = document.querySelector<HTMLElement>('.pembuka');
  pembuka?.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    pembuka.style.setProperty('--x', String(e.clientX / innerWidth - 0.5));
    pembuka.style.setProperty('--y', String(e.clientY / innerHeight - 0.5));
  });
}

/** Maskot melompat dan prodi yang cocok menyentak saat pekerjaan dipilih. */
export function sorak(maskot: Element, cocok: Element[]) {
  if (tenang.matches) return;
  maskot.animate([{ transform: 'none' }, { transform: 'translateY(-14%) rotate(-6deg)' }, { transform: 'none' }], { duration: 450, easing: 'ease-out' });
  cocok.forEach((el, i) => el.animate([{ transform: 'translateX(-1.25rem)' }, { transform: 'none' }], { duration: 450, delay: i * 80, easing: LENTUR }));
}
