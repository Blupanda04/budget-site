// Page templates for DompetKu. Each render function takes the current
// state (from store.js) and returns the HTML for one hash route; app.js
// drops it into #view and wires the forms and buttons. All money math comes
// from store.js and calc.js, so a number is never typed twice.

import { rp, idNum, pct, esc } from './format.js';
import { donutChart, budgetBars, progressBar } from './charts.js';
import { CATEGORIES, HOUSEHOLD, GOALS } from './data.js';
import {
  totalIncome, spentByCategory, totalSpent, totalBudget, categoryOf,
  recentTransactions,
} from './store.js';
import { split503020, emergencyTarget } from './calc.js';

function summaryCards(state) {
  const income = totalIncome(state);
  const spent = totalSpent(state);
  const left = income - spent;
  const over = CATEGORIES.filter((c) => (spentByCategory(state)[c.id] ?? 0) > (state.budgets[c.id] ?? c.budget));
  return `
  <div class="cards">
    <div class="card"><h3>Pemasukan bulan ini</h3><div class="big">${rp(income)}</div><p class="note">${esc(state.income.map((i) => i.label.split(' (')[0]).join(' + '))}</p></div>
    <div class="card"><h3>Sudah terpakai</h3><div class="big">${rp(spent)}</div><p class="note">${pct(spent, income)} dari pemasukan · ${state.transactions.length} transaksi</p></div>
    <div class="card"><h3>Sisa di dompet</h3><div class="big ${left < 0 ? 'over' : ''}">${rp(left)}</div><p class="note">${over.length ? `<span class="over">${over.length} kategori lewat anggaran: ${over.map((c) => esc(c.name)).join(', ')}</span>` : '<span class="ok">Semua kategori masih dalam anggaran.</span>'}</p></div>
  </div>`;
}

export function renderHome(state) {
  const spent = spentByCategory(state);
  const slices = CATEGORIES.filter((c) => c.id !== 'tabungan' && (spent[c.id] ?? 0) > 0)
    .map((c) => ({ label: c.name, value: spent[c.id], color: c.color }))
    .sort((a, b) => b.value - a.value);
  const bars = CATEGORIES.map((c) => ({ label: c.name, budget: state.budgets[c.id] ?? c.budget, spent: spent[c.id] ?? 0 }));
  const biggest = slices[0]?.label ?? 'Rumah';
  const recent = recentTransactions(state, 8);
  return `
  <div class="hero">
    <h1>Dompet ${esc(HOUSEHOLD.month)}</h1>
    <p class="lede">${esc(HOUSEHOLD.name)} · ${esc(HOUSEHOLD.place)} · ${esc(HOUSEHOLD.members)}. Pemasukan ${rp(totalIncome(state))} sebulan — ini ke mana perginya, dan berapa sisanya.</p>
  </div>
  ${summaryCards(state)}
  <section>
    <h2>Ke mana uang pergi</h2>
    <p class="sub">Pengeluaran November, tanpa tabungan. ${esc(biggest)} adalah pos terbesar.</p>
    <div class="panel">${donutChart(slices, { aria: 'Grafik donat pengeluaran per kategori' })}</div>
  </section>
  <section>
    <h2>Anggaran vs kenyataan</h2>
    <p class="sub">Batang hijau = terpakai, batang krem = anggaran. Merah berarti lewat. <a href="#/anggaran">Ubah anggaran →</a></p>
    <div class="panel">${budgetBars(bars, { aria: 'Grafik batang anggaran per kategori' })}</div>
  </section>
  <section>
    <h2>Transaksi terakhir</h2>
    <div class="panel">
      <table class="data">
        <colgroup><col style="width:70px"><col><col style="width:170px"><col style="width:140px"></colgroup>
        <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead>
        <tbody>
          ${recent.map((t) => `<tr><td>${esc(t.date.slice(5))}</td><td>${esc(t.desc)}</td><td>${esc(categoryOf(t.cat).name)}</td><td class="num">${rp(t.amount)}</td></tr>`).join('')}
        </tbody>
      </table>
      <p class="chart-note"><a href="#/transaksi">Lihat semua ${state.transactions.length} transaksi →</a></p>
    </div>
  </section>`;
}

export function renderBudget(state) {
  const spent = spentByCategory(state);
  const income = totalIncome(state);
  const budgetTotal = totalBudget(state);
  const rows = CATEGORIES.map((c) => {
    const s = spent[c.id] ?? 0;
    const b = state.budgets[c.id] ?? c.budget;
    const left = b - s;
    return `<tr><td><span class="dot" style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${c.color};margin-right:8px"></span>${esc(c.name)}</td>
      <td class="num"><input type="text" inputmode="numeric" value="${idNum(b)}" data-budget="${c.id}" aria-label="Anggaran ${esc(c.name)}" style="width:130px;padding:6px 8px;border:1px solid #cbb894;border-radius:6px;font:14px -apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;text-align:right"></td>
      <td class="num">${rp(s)}</td>
      <td class="num ${left < 0 ? 'over' : 'ok'}">${left < 0 ? '−' : ''}${rp(Math.abs(left))}</td></tr>`;
  }).join('');
  return `
  <div class="hero">
    <h1>Anggaran</h1>
    <p class="lede">Setiap rupiah punya tugas sebelum bulan dimulai. Total anggaran ${rp(budgetTotal)} dari pemasukan ${rp(income)} — ${rp(income - budgetTotal)} belum dialokasikan.</p>
  </div>
  <section>
    <h2>Anggaran per kategori</h2>
    <p class="sub">Ubah angka anggaran lalu tekan Simpan. Perubahan langsung tersimpan di peramban Anda.</p>
    <div class="panel">
      <form id="budget-form">
        <table class="data">
          <caption>Anggaran dan realisasi November 2026.</caption>
          <thead><tr><th>Kategori</th><th class="num">Anggaran</th><th class="num">Terpakai</th><th class="num">Sisa</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
        <p style="margin:16px 0 0"><button class="btn" type="submit">Simpan anggaran</button>
        <button class="btn ghost" type="button" id="reset-data">Reset ke contoh</button></p>
      </form>
    </div>
  </section>
  <section>
    <h2>Anggaran vs kenyataan</h2>
    <div class="panel">${budgetBars(CATEGORIES.map((c) => ({ label: c.name, budget: state.budgets[c.id] ?? c.budget, spent: spent[c.id] ?? 0 })), { aria: 'Grafik batang anggaran per kategori' })}</div>
  </section>
  <div class="callout"><p><strong>Aturan praktis:</strong> sisihkan tabungan di awal gajian, bukan dari sisa. Di anggaran ini tabungan ${rp(state.budgets.tabungan ?? 2000000)} (16% pemasukan) dipindah tanggal 1 — sebelum belanja apa pun.</p></div>`;
}

export function renderTransactions(state, filter = 'semua') {
  const spent = spentByCategory(state);
  const cats = CATEGORIES;
  const list = [...state.transactions]
    .filter((t) => filter === 'semua' || t.cat === filter)
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  const total = list.reduce((s, t) => s + t.amount, 0);
  return `
  <div class="hero">
    <h1>Transaksi</h1>
    <p class="lede">${state.transactions.length} transaksi di November 2026, total ${rp(totalSpent(state))}. Tambah yang baru di bawah — langsung masuk ke anggaran dan grafik.</p>
  </div>
  <section>
    <h2>Tambah transaksi</h2>
    <div class="panel">
      <form class="add" id="add-form">
        <label>Tanggal<input type="text" inputmode="numeric" name="date" value="27/11/2026" placeholder="27/11/2026" pattern="\\d{1,2}/\\d{1,2}/\\d{4}" required></label>
        <label>Keterangan<input type="text" name="desc" placeholder="cth. Belanja pasar" maxlength="60" required></label>
        <label>Kategori<select name="cat">${cats.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></label>
        <label>Jumlah (Rp)<input type="text" inputmode="numeric" name="amount" placeholder="150.000" required></label>
        <span class="full"><button class="btn" type="submit">Tambah transaksi</button></span>
      </form>
    </div>
  </section>
  <section>
    <h2>Daftar transaksi</h2>
    <div class="pill-row" role="group" aria-label="Saring per kategori">
      <button class="pill" data-filter="semua" aria-pressed="${filter === 'semua'}">Semua (${state.transactions.length})</button>
      ${cats.map((c) => `<button class="pill" data-filter="${c.id}" aria-pressed="${filter === c.id}">${esc(c.name)} (${state.transactions.filter((t) => t.cat === c.id).length})</button>`).join('')}
    </div>
    <div class="panel">
      <table class="data">
        <colgroup><col style="width:110px"><col><col style="width:170px"><col style="width:140px"><col style="width:80px"></colgroup>
        <caption>${list.length} transaksi · total ${rp(total)}.</caption>
        <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th><th></th></tr></thead>
        <tbody>
          ${list.map((t) => `<tr><td>${esc(t.date)}</td><td>${esc(t.desc)}</td><td>${esc(categoryOf(t.cat).name)}</td><td class="num">${rp(t.amount)}</td><td><button class="btn danger small" type="button" data-delete="${t.id}">Hapus</button></td></tr>`).join('') || '<tr><td colspan="5">Belum ada transaksi di kategori ini.</td></tr>'}
        </tbody>
      </table>
    </div>
  </section>`;
}

export function renderGoals(state) {
  const split = split503020(state);
  const em = emergencyTarget(state);
  const goal = GOALS.find((g) => g.id === 'darurat');
  const saved = state.goals.find((g) => g.id === 'darurat')?.saved ?? goal.saved;
  return `
  <div class="hero">
    <h1>Rencana &amp; Tabungan</h1>
    <p class="lede">Aturan 50/30/20 dibanding kenyataan keluarga ini — plus tiga target tabungan dan dana darurat yang dihitung dari pengeluaran pokok sendiri.</p>
  </div>
  <section>
    <h2>50/30/20 — target vs kenyataan</h2>
    <p class="sub">Persentase dari pemasukan ${rp(split.income)}. Keluarga ini memakai ${idNum(split.groups[0].actual, 1)}% untuk kebutuhan — di atas target 50% — karena sewa dan belanja di Jakarta mahal.</p>
    <div class="panel">
      <ul class="key-list">
        ${split.groups.map((g) => `<li><span>${esc(g.label)} — target ${g.target ? g.target + '%' : '—'}</span><b>${idNum(g.actual, 1)}% · ${rp(g.amount)}</b></li>`).join('')}
      </ul>
      <p class="chart-note">Kebutuhan: rumah, belanja, transport, anak, kesehatan. Keinginan: makan di luar, hiburan, lain-lain.</p>
    </div>
  </section>
  <section>
    <h2>Target tabungan</h2>
    <div class="panel">
      ${state.goals.map((g) => `
      <div class="goal">
        <h4>${esc(g.name)}</h4>
        <p>${rp(g.saved)} dari ${rp(g.target)} · ${idNum((g.saved / g.target) * 100, 0)}% · ${esc(g.note)}</p>
        ${progressBar(g.saved / g.target)}
        <form class="add-saving" data-goal="${g.id}">
          <label class="visually-hidden" for="save-${g.id}">Tambah tabungan ${esc(g.name)}</label>
          <input id="save-${g.id}" type="text" inputmode="numeric" placeholder="Tambah Rp…" required>
          <button class="btn small" type="submit">Tambah</button>
        </form>
      </div>`).join('')}
    </div>
  </section>
  <section>
    <h2>Kalkulator dana darurat</h2>
    <p class="sub">Dana darurat yang sehat = 3–6 bulan pengeluaran pokok. Dari anggaran keluarga ini, pengeluaran pokok sebulan ${rp(em.monthly)}.</p>
    <div class="panel">
      <ul class="key-list">
        <li><span>Pengeluaran pokok sebulan</span><b>${rp(em.monthly)}</b></li>
        <li><span>Target 3 bulan</span><b>${rp(em.threeMonths)}</b></li>
        <li><span>Target 6 bulan</span><b>${rp(em.sixMonths)}</b></li>
        <li><span>Sudah terkumpul</span><b>${rp(saved)} (${idNum((saved / em.sixMonths) * 100, 0)}% dari target 6 bulan)</b></li>
      </ul>
      <p class="chart-note">Ubah anggaran di halaman Anggaran dan target ini ikut berubah — dihitung dari angka Anda sendiri.</p>
    </div>
  </section>`;
}

export function renderGuide() {
  return `
  <div class="hero">
    <h1>Panduan</h1>
    <p class="lede">Cara memakai DompetKu, dan tiga aturan sederhana yang dipakai keluarga contoh di situs ini.</p>
  </div>
  <section>
    <h2>Cara memakai</h2>
    <div class="panel">
      <ul class="key-list">
        <li><span>1. Lihat Beranda</span><b>Ringkasan bulan ini</b></li>
        <li><span>2. Atur Anggaran</span><b>Ubah angka per kategori, lalu Simpan</b></li>
        <li><span>3. Catat Transaksi</span><b>Tambah setiap belanja; hapus bila salah catat</b></li>
        <li><span>4. Cek Rencana</span><b>50/30/20, target tabungan, dana darurat</b></li>
      </ul>
      <p class="chart-note">Semua perubahan tersimpan di peramban Anda (localStorage). Tidak ada akun, tidak ada data yang dikirim ke mana pun. Tombol "Reset ke contoh" di halaman Anggaran mengembalikan data contoh November 2026.</p>
    </div>
  </section>
  <section>
    <h2>Aturan 50/30/20</h2>
    <div class="panel">
      <p>Bagi penghasilan bersih menjadi tiga: <b>50% kebutuhan</b> (rumah, makan, transport, sekolah, kesehatan), <b>30% keinginan</b> (makan di luar, hiburan), <b>20% tabungan dan utang</b>. Ini patokan, bukan hukum — keluarga dengan sewa mahal wajar di atas 50% kebutuhan, asal tabungan tetap jalan.</p>
    </div>
  </section>
  <section>
    <h2>Tiga kebiasaan yang paling berpengaruh</h2>
    <div class="panel">
      <ul class="key-list">
        <li><span>Tabung di awal gajian</span><b>Pindah tanggal 1, bukan dari sisa</b></li>
        <li><span>Catat setiap hari</span><b>5 menit malam hari cukup</b></li>
        <li><span>Satu pos darurat</span><b>3–6 bulan pengeluaran pokok</b></li>
      </ul>
    </div>
  </section>
  <div class="callout"><p><strong>Contoh nyata:</strong> keluarga di situs ini menabung ${rp(2000000)} (16%) dari ${rp(12500000)} — di bawah target 20%, tapi konsisten tiap bulan sejak Januari. Konsisten mengalahkan besar tapi bolong-bolong.</p></div>`;
}
