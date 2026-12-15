import dashboardScreen from '../assets/screens/dashboard-real.jpeg';
import kalenderScreen from '../assets/screens/kalender-real.jpeg';
import kontenScreen from '../assets/screens/konten-real.jpeg';
import monitorScreen from '../assets/screens/monitor-real.jpeg';
import laporanScreen from '../assets/screens/laporan-real.jpeg';

export const CTA_URL = 'https://kontenly-2.vercel.app/';

export interface ProblemItem {
  id: string;
  title: string;
  description: string;
  iconName: 'message' | 'calendar' | 'help' | 'chart';
  accent: string;
}

export const PROBLEMS: ProblemItem[] = [
  {
    id: 'chat-tercecer',
    title: 'Ide tercecer di chat & spreadsheet',
    description:
      'Usulan konten numpuk di grup WhatsApp, link referensi hilang tenggelam, dan file spreadsheet sering bentrok versinya.',
    iconName: 'message',
    accent: '#FFE17B',
  },
  {
    id: 'jadwal-terlewat',
    title: 'Jadwal posting sering terlewat',
    description:
      'Pas hari-H baru sadar belum ada yang pegang jadwal upload, akhirnya konten penting telat tayang.',
    iconName: 'calendar',
    accent: '#B8C5C0',
  },
  {
    id: 'status-abu',
    title: 'Status konten tidak jelas',
    description:
      'Bingung mana draft yang masih ditulis, mana yang lagi diedit desainnya, dan mana yang sudah siap di-upload.',
    iconName: 'help',
    accent: '#FFFFFF',
  },
  {
    id: 'performa-seadanya',
    title: 'Performa dicek kalau sempat saja',
    description:
      'Angka views, likes, dan komentar jarang direkap rapi, jadi susah tahu konten model apa yang paling disukai audiens.',
    iconName: 'chart',
    accent: '#FFE17B',
  },
];

export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  points: string[];
  iconName: 'calendar' | 'layers' | 'barChart';
  bgColor: string;
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'content-calendar',
    number: '01',
    title: 'Content Calendar',
    summary:
      'Lihat dan atur jadwal posting mingguan dalam satu tampilan. Kamu dan tim langsung tahu konten apa yang tayang hari ini sampai akhir pekan.',
    points: [
      'Tampilan jadwal mingguan yang jelas per tanggal',
      'Penanda tanggal aktif & agenda IG, TikTok & Facebook',
      'Cegah jadwal bentrok atau hari kosong tanpa postingan',
    ],
    iconName: 'calendar',
    bgColor: '#FFE17B',
  },
  {
    id: 'content-management',
    number: '02',
    title: 'Content Management',
    summary:
      'Kelola ide konten dengan status To Do, In Progress, dan Published. Bisa tambah ide baru, edit detail, hingga hapus kapan saja.',
    points: [
      'Alur status jelas: To Do, In Progress, Published',
      'Catat judul, catatan produksi, dan platform tujuan',
      'Tambah, ubah, dan rapikan bank ide dalam hitungan detik',
    ],
    iconName: 'layers',
    bgColor: '#FFFFFF',
  },
  {
    id: 'monitoring-laporan',
    number: '03',
    title: 'Monitoring & Laporan',
    summary:
      'Catat views, likes, komentar, dan share per platform, lalu lihat grafik performa mingguan yang siap dipakai untuk evaluasi.',
    points: [
      'Rekap views, likes, komentar, dan share IG, TikTok & Facebook',
      'Grafik batang perbandingan views per minggu otomatis',
      'Sorotan konten paling banyak dilihat siap untuk evaluasi',
    ],
    iconName: 'barChart',
    bgColor: '#B8C5C0',
  },
];

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export const STEPS: StepItem[] = [
  {
    number: '1',
    title: 'Tambah ide konten',
    description:
      'Kumpulkan semua ide konten produk, edukasi, liputan acara, atau hiburan ke satu bank ide yang rapi.',
  },
  {
    number: '2',
    title: 'Jadwalkan dan ubah statusnya',
    description:
      'Tentukan tanggal tayang di kalender mingguan, lalu geser statusnya dari To Do ke In Progress hingga Published.',
  },
  {
    number: '3',
    title: 'Input data performa dan lihat laporannya',
    description:
      'Setelah tayang, masukkan angka views, likes, komentar, dan share untuk langsung melihat grafik laporan mingguan.',
  },
];

export interface AppScreenItem {
  id: string;
  label: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
}

export const APP_SCREENS: AppScreenItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    title: 'Ringkasan harian langsung kebaca',
    description:
      'Begitu buka aplikasi, kamu langsung melihat Total Konten, status Published, In Progress, To Do, serta Jadwal Terdekat dalam satu layar.',
    highlights: [
      'Pantau Total Konten, Published, In Progress, dan To Do secara instan',
      'Lihat daftar Jadwal Terdekat Instagram, TikTok & Facebook tanpa buka banyak tab',
    ],
    image: dashboardScreen,
  },
  {
    id: 'kalender',
    label: 'Kalender',
    title: 'Jadwal mingguan tertata per hari',
    description:
      'Susun ritme posting mingguan dengan penanda tanggal yang kontras. Tinggal pilih tanggal untuk melihat agenda konten, jam tayang, dan platformnya.',
    highlights: [
      'Tampilan kalender mingguan dengan tanggal aktif yang langsung mencolok',
      'Kartu agenda harian berisi judul konten, jam tayang WIB, dan platform',
    ],
    image: kalenderScreen,
  },
  {
    id: 'konten',
    label: 'Konten',
    title: 'Kelola ide dari draft sampai terbit',
    description:
      'Saring daftar konten berdasarkan Semua, To Do, In Progress, atau Published. Ubah status sekali klik, edit, hapus, atau tambah ide baru kapan saja.',
    highlights: [
      'Ubah status To Do → In Progress → Published langsung dari kartu',
      'Tombol + Tambah ide konten, Edit, dan Hapus yang praktis di HP',
    ],
    image: kontenScreen,
  },
  {
    id: 'monitor',
    label: 'Monitor',
    title: 'Catat angka performa per platform',
    description:
      'Pantau total views, likes, komentar, dan share untuk Instagram, TikTok, dan Facebook secara terpisah, lengkap dengan sorotan konten paling banyak dilihat.',
    highlights: [
      'Rekap views, likes, komentar, dan share terpisah untuk IG, TikTok & Facebook',
      'Sorotan konten paling banyak dilihat & tombol + Input data performa',
    ],
    image: monitorScreen,
  },
  {
    id: 'laporan',
    label: 'Laporan',
    title: 'Grafik mingguan siap buat evaluasi',
    description:
      'Data yang sudah dicatat langsung dirangkum jadi ringkasan Total Views, Total Likes, dan grafik batang Views per Minggu (M1–M4) yang mudah dibaca.',
    highlights: [
      'Ringkasan Total Views dan Total Likes di bagian atas laporan',
      'Grafik batang Views per Minggu (M1–M4) untuk pantau kenaikan performa',
    ],
    image: laporanScreen,
  },
];

export interface TeamMember {
  name: string;
  role: string;
}

export const TEAM_INFO = {
  groupName: 'hihu',
  members: [
    { name: 'Sahla Aulia', role: 'Project Manager' },
    { name: 'Pricilla Andita Nesya', role: 'UI/UX Designer' },
    { name: 'Raisa Fahira', role: 'Front-end Developer' },
    { name: 'Gadis Dwin Islami', role: 'Front-end Developer' },
    { name: 'Aisya Aulia Hermawan', role: 'Content Writer' },
    { name: 'Moza Qorisu', role: 'QA & Documentation' },
  ] as TeamMember[],
  email: 'kontenly.team@gmail.com',
  instagram: '@kontenly.app',
  instagramUrl: 'https://instagram.com/kontenly.app',
  footerNote:
    'Dibuat untuk mata kuliah Aplikasi Komputer - Humas dan Komunikasi Digital, FISH UNJ',
};
