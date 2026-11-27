// DompetKu — router and wiring. Hash routes: #/ (beranda), #/anggaran,
// #/transaksi, #/rencana, #/panduan. The state lives in store.js (seeded
// from data.js, kept in localStorage); every form below mutates it, saves
// it, and re-renders the page. Nothing here loads over the network.

import { load, save, reset, categoryOf } from './store.js';
import { renderHome, renderBudget, renderTransactions, renderGoals, renderGuide } from './views.js';
import { idNum } from './format.js';

// Money fields show Indonesian grouping (3.000.000) and are read back by
// stripping everything but digits. Dates are typed DD/MM/YYYY (the native
// date input shows MM/DD/YYYY in an en-US browser) and stored as ISO.
function parseMoney(raw) {
  const digits = String(raw ?? '').replace(/\D/g, '');
  return digits ? Number(digits) : NaN;
}

function parseDateID(raw) {
  const m = String(raw ?? '').trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return null;
  const [, d, mo, y] = m.map(Number);
  if (d < 1 || d > 31 || mo < 1 || mo > 12 || y < 2000 || y > 2100) return null;
  return `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

const view = document.getElementById('view');
const nav = document.getElementById('site-nav');
const menuButton = document.getElementById('menu-button');
let state = load();
let txFilter = 'semua';

function route() {
  const hash = location.hash.replace(/^#\/?/, '');
  const [page] = hash.split('?');
  for (const link of nav.querySelectorAll('a')) {
    link.classList.toggle('active', (link.dataset.route ?? '') === page);
  }
  switch (page) {
    case 'anggaran': view.innerHTML = renderBudget(state); break;
    case 'transaksi': view.innerHTML = renderTransactions(state, txFilter); break;
    case 'rencana': view.innerHTML = renderGoals(state); break;
    case 'panduan': view.innerHTML = renderGuide(); break;
    default: view.innerHTML = renderHome(state);
  }
  window.scrollTo({ top: 0 });
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

window.addEventListener('hashchange', route);

// One delegated listener for everything the views render: the add form,
// the budget form, the per-goal saving forms, filter pills, delete buttons
// and the reset button. Re-render after every change.
view.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.id === 'add-form') {
    const data = new FormData(form);
    const amount = parseMoney(data.get('amount'));
    const date = parseDateID(data.get('date')) ?? '2026-11-27';
    if (!Number.isFinite(amount) || amount <= 0) return;
    state.transactions.push({
      id: state.nextId++,
      date,
      desc: String(data.get('desc') || '').trim().slice(0, 60) || 'Transaksi',
      cat: String(data.get('cat') || 'lain'),
      amount: Math.round(amount),
    });
  } else if (form.id === 'budget-form') {
    for (const input of form.querySelectorAll('[data-budget]')) {
      const value = parseMoney(input.value);
      if (Number.isFinite(value) && value >= 0) state.budgets[input.dataset.budget] = Math.round(value);
    }
  } else if (form.dataset.goal) {
    const amount = parseMoney(form.querySelector('input').value);
    const goal = state.goals.find((g) => g.id === form.dataset.goal);
    if (goal && Number.isFinite(amount) && amount > 0) goal.saved += Math.round(amount);
  }
  save(state);
  // Re-group digits in money fields when the user leaves one, so what they
// typed comes back as 3.000.000 instead of 3000000.
view.addEventListener('focusout', (event) => {
  const input = event.target;
  if (input.matches('[data-budget]') || (input.closest('#add-form') && input.name === 'amount') || input.closest('[data-goal]')) {
    const value = parseMoney(input.value);
    if (Number.isFinite(value) && value > 0) input.value = idNum(value);
  }
});

route();
});

view.addEventListener('click', (event) => {
  const filterButton = event.target.closest('[data-filter]');
  if (filterButton) {
    txFilter = filterButton.dataset.filter;
    route();
    return;
  }
  const deleteButton = event.target.closest('[data-delete]');
  if (deleteButton) {
    state.transactions = state.transactions.filter((t) => t.id !== Number(deleteButton.dataset.delete));
    save(state);
    route();
    return;
  }
  if (event.target.id === 'reset-data') {
    state = reset();
    txFilter = 'semua';
    save(state);
    route();
  }
});

route();
