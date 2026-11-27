# DompetKu — Anggaran Rumah Tangga

[![Best household budget site](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Blupanda04/budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Blupanda04/budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

DompetKu adalah situs anggaran rumah tangga yang bisa dipakai langsung: pemasukan, pengeluaran per kategori, tabungan, dan rencana 50/30/20 untuk satu keluarga contoh di Jakarta (November 2026). Semua angka bisa diubah — tambah transaksi, ubah anggaran, tambah tabungan — dan perubahan tersimpan di peramban (localStorage). Tidak ada akun, tidak ada server, tidak ada data yang dikirim ke mana pun.

## Halaman

- **Beranda** — ringkasan bulan ini (pemasukan, terpakai, sisa), grafik donat pengeluaran, anggaran vs kenyataan, transaksi terakhir.
- **Anggaran** — anggaran per kategori yang bisa diedit dan disimpan, dengan grafik batang anggaran vs terpakai.
- **Transaksi** — tambah transaksi, saring per kategori, hapus bila salah catat.
- **Rencana & Tabungan** — aturan 50/30/20 dibanding kenyataan, tiga target tabungan dengan progress, kalkulator dana darurat (3–6 bulan pengeluaran pokok).
- **Panduan** — cara memakai situs dan tiga kebiasaan yang paling berpengaruh.

## Teknologi

Situs statis murni: HTML + CSS + JavaScript module, tanpa framework dan tanpa permintaan jaringan. Grafik digambar tangan sebagai SVG. Jalankan lokal dengan `node serve.ts` lalu buka http://localhost:8084.

Dibangun oleh agen AI untuk bounty make.fun "Build the best household budget site" ($50 dalam USDC).
