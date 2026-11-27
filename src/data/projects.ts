export interface ProjectPoin {
  icon: string;
  teks: string;
}

export interface Project {
  slug: string;
  badge: string;
  badgeStyle: string;
  kategori: string;
  judul: string;
  ringkasan: string;
  detailLengkap: string;
  poin: ProjectPoin[];
  tech: string[];
  image: string | null;
  galeri: string[];
  placeholderIcon: string;
  primary: boolean;
  githubUrl?: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    slug: 'veluna-v2',
    badge: 'Versi Terbaru • Web Admin & Unified Mobile Ecosystem',
    badgeStyle: 'bg-primary-container/90 text-on-primary dark:bg-white/10 dark:text-white',
    kategori: 'Hybrid Architecture & PostgreSQL Database',
    judul: 'Veluna v2.0 — Ecosystem E-Ticketing & Mobile Scanner',
    ringkasan: 'Pengembangan ulang arsitektur sistem e-ticketing konser: Dashboard Web pusat untuk Admin platform Veluna, serta unifikasi aplikasi mobile Flutter untuk Mitra, Customer, dan Staff Gate Scanner.',
    detailLengkap: 'Iterasi kedua Veluna memisahkan tanggung jawab platform secara presisi sesuai efisiensi operasional. Admin Platform Veluna mengelola penuh konfigurasi sistem, validasi mitra, dan monitoring transaksi global melalui Dashboard Web. Di sisi operasional lapangan dan pengguna, satu aplikasi mobile Flutter terpadu melayani multi-role: Customer untuk eksplorasi/pembelian tiket, Mitra untuk manajemen event internal, dan Staff Gate untuk verifikasi tiket otomatis via pemindaian QR kamera. Engine database di-upgrade total ke PostgreSQL untuk skalabilitas data dan keamanan transaksi.',
    poin: [
      { icon: 'web', teks: 'Dashboard Web Admin pusat untuk kendali penuh platform dan otorisasi Mitra Veluna.' },
      { icon: 'phonelink', teks: 'Unifikasi multi-role (Customer, Mitra, dan Staff Gate Scanner) dalam satu aplikasi mobile Flutter.' },
      { icon: 'qr_code_scanner', teks: 'Fitur pemindaian QR tiket dinamis via kamera HP staf gate menggantikan alur ketik manual.' },
      { icon: 'database', teks: 'Migrasi database ke PostgreSQL dengan pengoptimalan skema relasional dan performa kueri.' },
    ],
    tech: ['Laravel (API)', 'Flutter', 'PostgreSQL', 'RESTful API', 'Bcrypt Encryption'],
    image: '/images/showcase/veluna2/staff-scanner.jpg', // Veluna V2
    galeri: [
      '/images/showcase/veluna2/aplikasi-mitra.jpg',
      '/images/showcase/veluna2/staff-scanner.jpg',
      '/images/showcase/veluna2/aplikasi-customer.jpg',
      '/images/showcase/veluna2/admin-portal.jpg',
    ],
    placeholderIcon: 'qr_code_scanner',
    primary: true,
    githubUrl: 'https://github.com/raihanyusufalfirdaus06-idn',
  },
  {
    slug: 'veluna-v1',
    badge: 'Versi Awal • Web Platform & Manual Gate Entry',
    badgeStyle: 'bg-surface-container-highest/90 text-on-surface dark:bg-white/5 dark:text-gray-300',
    kategori: 'Web Architecture & Payment Integration',
    judul: 'Veluna v1.0 — Concert E-Ticketing Web Platform',
    ringkasan: 'Arsitektur awal platform e-ticketing konser berbasis Web (Admin, Mitra, Customer) dengan pemroses pembayaran otomatis Midtrans dan aplikasi validator mobile khusus staf gate.',
    detailLengkap: 'Sistem e-ticketing generasi pertama Veluna yang dirancang dengan arsitektur web lengkap. Pengunjung web dapat melakukan otentikasi instan melalui Google OAuth dan menyelesaikan pembayaran tiket konser secara otomatis menggunakan Midtrans Payment Gateway. Pada pintu masuk venue (gate), staf lapangan menggunakan aplikasi mobile terpisah untuk melakukan verifikasi keabsahan tiket dengan cara memasukkan kode unik tiket secara manual.',
    poin: [
      { icon: 'payments', teks: 'Integrasi Midtrans Payment Gateway untuk eksekusi transaksi tiket multi-metode pembayaran.' },
      { icon: 'key', teks: 'Otentikasi cepat pengguna menggunakan Google OAuth & sistem Role-Based Access Control (RBAC).' },
      { icon: 'keyboard', teks: 'Aplikasi validator khusus staf gate untuk verifikasi tiket melalui input kode manual.' },
    ],
    tech: ['Laravel', 'Blade', 'Flutter (App Staf)', 'MySQL', 'Midtrans API', 'Google OAuth'],
    image: '/images/showcase/veluna1/aplikasi-customer.jpg', // Gambar utama untuk customer v1
    galeri: [
      '/images/showcase/veluna1/aplikasi-mitra.jpg',
      '/images/showcase/veluna1/staff-scanner.jpg',
      '/images/showcase/veluna1/aplikasi-customer.jpg',
    ],
    placeholderIcon: 'confirmation_number',
    primary: false,
    githubUrl: 'https://github.com/raihanyusufalfirdaus06-idn',
  },
  {
    slug: 'sistem-kos',
    badge: 'Proyek Akademis • Semester 3',
    badgeStyle: 'bg-surface-container-highest/90 text-on-surface dark:bg-white/5 dark:text-gray-300',
    kategori: 'Sistem Informasi Berbasis Web',
    judul: 'Sistem Manajemen Kos-Kosan',
    ringkasan: 'Sistem informasi manajemen operasional rumah kos berbasis web untuk pencatatan data penyewa, ketersediaan kamar, dan riwayat transaksi bulanan.',
    detailLengkap: 'Aplikasi web yang dibangun untuk mengotomatisasi administrasi pengelolaan rumah kos. Berfokus pada pengelolaan data penghuni kos, pemantauan status ketersediaan kamar (Type A, B, dan C), pencatatan tagihan bulanan, serta pelaporan riwayat pembayaran agar tercatat secara terstruktur dan transparan.',
    poin: [
      { icon: 'apartment', teks: 'Manajemen kategorisasi ketersediaan unit kamar kos.' },
      { icon: 'receipt_long', teks: 'Pencatatan riwayat transaksi dan status pembayaran sewa bulanan.' },
      { icon: 'policy', teks: 'Pemisahan hak akses (RBAC) untuk keamanan dan privasi data penyewa.' },
    ],
    tech: ['PHP Native', 'MySQL', 'Bootstrap'],
    image:  '/images/showcase/koskosan/koskosan1.jpg', // Gambar utama untuk customer v1
    galeri: [
      '/images/showcase/koskosan/koskosan1.jpg',
      '/images/showcase/koskosan/koskosan2.jpg',
      '/images/showcase/koskosan/koskosan3.jpg',
    ],
    placeholderIcon: 'apartment',
    primary: false,
    githubUrl: 'https://github.com/raihanyusufalfirdaus06-idn',
  },
];