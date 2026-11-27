// Seed data for DompetKu: one example household's November 2026 budget.
// The figures are a realistic worked example for a Jakarta family of three
// (two salaries, rent, groceries, school fees) — they are the household's
// own numbers, editable in the site, not national statistics. Every amount
// is in rupiah. The site stores changes in localStorage; "Reset ke contoh"
// restores exactly this data.

export const HOUSEHOLD = {
  name: 'Keluarga Budi Santoso',
  place: 'Jakarta',
  members: '2 dewasa + 1 anak',
  month: 'November 2026',
  income: [
    { label: 'Gaji Budi (25 Nov)', amount: 8500000 },
    { label: 'Gaji Sari (25 Nov)', amount: 4000000 },
  ],
};

export const CATEGORIES = [
  { id: 'rumah', name: 'Rumah', budget: 3000000, color: '#b4552d', group: 'kebutuhan', tip: 'Sewa, listrik, air, internet.' },
  { id: 'belanja', name: 'Belanja harian', budget: 2500000, color: '#2e7d5b', group: 'kebutuhan', tip: 'Pasar, supermarket, sayur.' },
  { id: 'transport', name: 'Transportasi', budget: 1200000, color: '#2b6cb0', group: 'kebutuhan', tip: 'Bensin, tol, ojek, parkir.' },
  { id: 'anak', name: 'Anak & sekolah', budget: 900000, color: '#805ad5', group: 'kebutuhan', tip: 'SPP, buku, les, jajan.' },
  { id: 'kesehatan', name: 'Kesehatan', budget: 400000, color: '#c53030', group: 'kebutuhan', tip: 'Obat, dokter, vitamin.' },
  { id: 'makan', name: 'Makan di luar', budget: 800000, color: '#d69e2e', group: 'keinginan', tip: 'Restoran, kopi, jajan.' },
  { id: 'hiburan', name: 'Hiburan', budget: 500000, color: '#dd6b20', group: 'keinginan', tip: 'Streaming, bioskop, mainan.' },
  { id: 'lain', name: 'Lain-lain', budget: 300000, color: '#718096', group: 'keinginan', tip: 'Pulsa, laundry, tak terduga kecil.' },
  { id: 'tabungan', name: 'Tabungan', budget: 2000000, color: '#276749', group: 'tabungan', tip: 'Disisihkan di awal gajian.' },
];

export const TRANSACTIONS = [
  { id: 1, date: '2026-11-01', desc: 'Sewa kos', cat: 'rumah', amount: 2200000 },
  { id: 2, date: '2026-11-01', desc: 'SPP sekolah anak', cat: 'anak', amount: 600000 },
  { id: 3, date: '2026-11-01', desc: 'Netflix', cat: 'hiburan', amount: 65000 },
  { id: 4, date: '2026-11-01', desc: 'Spotify', cat: 'hiburan', amount: 55000 },
  { id: 5, date: '2026-11-01', desc: 'Transfer ke tabungan', cat: 'tabungan', amount: 2000000 },
  { id: 6, date: '2026-11-02', desc: 'Belanja Pasar Minggu', cat: 'belanja', amount: 385000 },
  { id: 7, date: '2026-11-03', desc: 'Internet IndiHome', cat: 'rumah', amount: 200000 },
  { id: 8, date: '2026-11-03', desc: 'Warteg makan siang', cat: 'makan', amount: 45000 },
  { id: 9, date: '2026-11-04', desc: 'Bensin Pertalite', cat: 'transport', amount: 200000 },
  { id: 10, date: '2026-11-05', desc: 'Listrik PLN', cat: 'rumah', amount: 432000 },
  { id: 11, date: '2026-11-05', desc: 'Pulsa', cat: 'lain', amount: 50000 },
  { id: 12, date: '2026-11-06', desc: 'Super Indo', cat: 'belanja', amount: 612000 },
  { id: 13, date: '2026-11-06', desc: 'Apotek — obat flu', cat: 'kesehatan', amount: 120000 },
  { id: 14, date: '2026-11-07', desc: 'Air PAM', cat: 'rumah', amount: 148000 },
  { id: 15, date: '2026-11-07', desc: 'KFC keluarga', cat: 'makan', amount: 120000 },
  { id: 16, date: '2026-11-08', desc: 'Tol dalam kota', cat: 'transport', amount: 150000 },
  { id: 17, date: '2026-11-08', desc: 'Bioskop', cat: 'hiburan', amount: 150000 },
  { id: 18, date: '2026-11-09', desc: 'Sayur keliling', cat: 'belanja', amount: 145000 },
  { id: 19, date: '2026-11-09', desc: 'Buku & alat tulis', cat: 'anak', amount: 150000 },
  { id: 20, date: '2026-11-10', desc: 'Gojek ke kantor', cat: 'transport', amount: 85000 },
  { id: 21, date: '2026-11-11', desc: 'Alfamart', cat: 'belanja', amount: 98000 },
  { id: 22, date: '2026-11-12', desc: 'Bakso malam', cat: 'makan', amount: 60000 },
  { id: 23, date: '2026-11-12', desc: 'Laundry', cat: 'lain', amount: 75000 },
  { id: 24, date: '2026-11-13', desc: 'Jajan anak', cat: 'anak', amount: 25000 },
  { id: 25, date: '2026-11-14', desc: 'Belanja pasar', cat: 'belanja', amount: 420000 },
  { id: 26, date: '2026-11-15', desc: 'Bensin Pertalite', cat: 'transport', amount: 200000 },
  { id: 27, date: '2026-11-15', desc: 'Restoran keluarga', cat: 'makan', amount: 280000 },
  { id: 28, date: '2026-11-16', desc: 'Les renang anak', cat: 'anak', amount: 200000 },
  { id: 29, date: '2026-11-17', desc: 'Parkir mall', cat: 'transport', amount: 45000 },
  { id: 30, date: '2026-11-18', desc: 'Kopi', cat: 'makan', amount: 35000 },
  { id: 31, date: '2026-11-19', desc: 'Super Indo', cat: 'belanja', amount: 530000 },
  { id: 32, date: '2026-11-20', desc: 'Dokter gigi', cat: 'kesehatan', amount: 250000 },
  { id: 33, date: '2026-11-21', desc: 'Gojek pulang', cat: 'transport', amount: 120000 },
  { id: 34, date: '2026-11-21', desc: 'Mainan anak', cat: 'hiburan', amount: 250000 },
  { id: 35, date: '2026-11-22', desc: 'Sate ayam', cat: 'makan', amount: 100000 },
  { id: 36, date: '2026-11-23', desc: 'Sayur keliling', cat: 'belanja', amount: 120000 },
  { id: 37, date: '2026-11-25', desc: 'Bensin Pertalite', cat: 'transport', amount: 180000 },
];

export const GOALS = [
  { id: 'darurat', name: 'Dana darurat', target: 15000000, saved: 9250000, note: 'Target 6 bulan pengeluaran pokok.' },
  { id: 'liburan', name: 'Liburan ke Bandung', target: 5000000, saved: 2100000, note: 'Berangkat saat libur sekolah.' },
  { id: 'laptop', name: 'Laptop untuk anak', target: 7500000, saved: 1800000, note: 'Untuk belajar dan tugas sekolah.' },
];

// The 50/30/20 rule, as percentages of take-home pay.
export const RULE_503020 = { kebutuhan: 50, keinginan: 30, tabungan: 20 };
