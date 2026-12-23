export const DAFTAR = 'https://siap.stikom-bali.ac.id/';
export const TAHUN_AJARAN = '2026/2027';
export const PENDAFTARAN_DIBUKA = '28 Oktober 2025';

export const kontak = {
  alamat: 'Jl. Raya Puputan No. 86, Renon, Denpasar, Bali 80226',
  telepon: '(0361) 244445',
  fax: '(0361) 246445',
  email: 'info@stikom-bali.ac.id',
};

export const sosial = [
  ['Instagram', 'https://www.instagram.com/stikombali/'],
  ['YouTube', 'https://www.youtube.com/channel/UCOR6MmA9zuZgmNxUIUpl5Lw'],
  ['Facebook', 'https://www.facebook.com/STIKOM.Bali'],
  ['X (Twitter)', 'https://x.com/itbstikombali'],
];

export const menu = [
  {
    nama: 'Profil',
    isi: [
      ['Tentang kami', '/tentang'],
      ['Visi dan misi', '/visi-misi'],
      ['Tujuan', '/tujuan'],
      ['Sejarah', '/sejarah'],
    ],
  },
  {
    nama: 'Akademik',
    isi: [
      ['Program studi', '/program-studi'],
      ['Magister Komputer (S2)', '/magister'],
      ['Info pendaftaran', '/infopendaftaran'],
    ],
  },
  {
    nama: 'Keunggulan',
    isi: [
      ['Fasilitas kampus', '/fasilitas'],
      ['Prestasi', '/prestasi'],
    ],
  },
  {
    nama: 'Kemahasiswaan',
    isi: [
      ['Bagian Kemahasiswaan', '/kemahasiswaan'],
      ['Badan Eksekutif Mahasiswa', '/BEM'],
      ['Dewan Perwakilan Mahasiswa', '/DPM'],
    ],
  },
];

export const alurPendaftaran = [
  ['Isi formulir', 'Melakukan pendaftaran secara online.'],
  ['Unggah berkas', 'Mengunggah dokumen persyaratan.'],
  ['Seleksi', 'Proses seleksi administrasi dan akademik.'],
  ['Daftar ulang', 'Melakukan registrasi ulang setelah diterima.'],
];

export const fakultas = [
  {
    id: 'informatika-komputer',
    nama: 'Fakultas Informatika dan Komputer',
    deskripsi:
      'Program-program yang fokus pada pengembangan teknologi informasi, sistem informasi, dan rekayasa perangkat keras dan lunak.',
    prodi: [
      {
        id: 'sistem-informasi',
        jenjang: 'S1',
        nama: 'Sistem Informasi',
        deskripsi:
          'Perancangan dan pengelolaan sistem informasi untuk mendukung proses bisnis organisasi secara efektif dan efisien.',
        dipelajari: ['Business Intelligence', 'Enterprise System', 'Database Management', 'IT Project Management'],
        karier: ['Business Analyst', 'System Analyst', 'IT Consultant', 'Database Administrator', 'IT Project Manager', 'ERP Specialist'],
        situs: 'https://si.stikom-bali.ac.id/id/',
      },
      {
        id: 'teknologi-informasi',
        jenjang: 'S1',
        nama: 'Teknologi Informasi',
        deskripsi:
          'Mencetak profesional IT yang andal dalam pengembangan aplikasi, infrastruktur jaringan, dan implementasi solusi teknologi terkini.',
        dipelajari: ['Network Administration', 'Cloud Computing', 'Cyber Security', 'IT Infrastructure'],
        karier: ['Network Engineer', 'Cloud Architect', 'IT Support', 'System Administrator', 'Security Analyst', 'DevOps Engineer'],
        situs: 'https://ti.stikom-bali.ac.id/',
      },
      {
        id: 'sistem-komputer',
        jenjang: 'S1',
        nama: 'Sistem Komputer',
        deskripsi:
          'Membentuk ahli dalam perancangan sistem komputer, embedded system, dan Internet of Things (IoT).',
        dipelajari: ['Embedded System', 'Internet of Things', 'Robotics', 'Computer Architecture'],
        karier: ['Embedded System Engineer', 'IoT Developer', 'Robotics Engineer', 'Hardware Engineer', 'Automation Specialist'],
        situs: 'https://www.stikom-bali.ac.id/id/stmik-stikom-bali-program-studi-sistem-komputer/',
      },
    ],
  },
  {
    id: 'bisnis-vokasi',
    nama: 'Fakultas Bisnis dan Vokasi',
    deskripsi:
      'Berfokus pada pengembangan kompetensi bisnis digital, manajemen, dan keterampilan vokasional yang siap kerja.',
    prodi: [
      {
        id: 'bisnis-digital',
        jenjang: 'S1',
        nama: 'Bisnis Digital',
        deskripsi:
          'Membekali mahasiswa dengan pengetahuan bisnis berbasis digital dan e-commerce di era industri 4.0.',
        dipelajari: ['E-Commerce', 'Digital Marketing', 'Social Media Strategy', 'Entrepreneurship'],
        karier: ['Digital Marketing Manager', 'E-Commerce Specialist', 'Social Media Manager', 'Digital Entrepreneur', 'Business Analyst'],
        situs: 'https://bisnisdigital.stikom-bali.ac.id/id/',
      },
      {
        id: 'manajemen-informatika',
        jenjang: 'D3',
        nama: 'Manajemen Informatika',
        deskripsi:
          'Membentuk tenaga ahli madya yang siap kerja dalam bidang komputer dan teknologi informasi.',
        dipelajari: ['Programming', 'Database', 'Computer Network', 'Office Application'],
        karier: ['Programmer', 'IT Support', 'Database Operator', 'Network Technician', 'IT Administrator'],
        situs: 'https://manajemeninformatika.stikom-bali.ac.id/id/',
      },
    ],
  },
];

export const kategoriBerita = {
  akademik: 'Akademik',
  kemahasiswaan: 'Kemahasiswaan',
  prestasi: 'Prestasi',
  kerjasama: 'Kerja sama',
};

export const tanggalPanjang = (d: Date) =>
  d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
