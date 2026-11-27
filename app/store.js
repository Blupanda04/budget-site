// State for DompetKu. The seed data in data.js is the starting point;
// every change (new transaction, edited budget, savings added) is saved to
// localStorage, so the household's budget survives a reload. Nothing leaves
// the browser: there is no account and no server.

import { CATEGORIES, TRANSACTIONS, GOALS, HOUSEHOLD } from './data.js';

const KEY = 'dompetku-v1';

function seed() {
  return {
    income: HOUSEHOLD.income.map((i) => ({ ...i })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    goals: GOALS.map((g) => ({ ...g })),
    nextId: TRANSACTIONS.length + 1,
  };
}

export function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return seed();
    return parsed;
  } catch {
    return seed();
  }
}

export function save(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable: the page keeps working for this visit.
  }
}

export function reset() {
  localStorage.removeItem(KEY);
  return seed();
}

// ---- Derived numbers, all computed from the state, never typed twice ----

export function totalIncome(state) {
  return state.income.reduce((s, i) => s + i.amount, 0);
}

export function spentByCategory(state) {
  const spent = {};
  for (const t of state.transactions) spent[t.cat] = (spent[t.cat] ?? 0) + t.amount;
  return spent;
}

export function totalSpent(state) {
  return state.transactions.reduce((s, t) => s + t.amount, 0);
}

export function totalBudget(state) {
  return Object.values(state.budgets).reduce((s, b) => s + b, 0);
}

export function categoryOf(id) {
  return CATEGORIES.find((c) => c.id === id) ?? { id, name: id, color: '#718096', group: 'lain-lain' };
}

export function recentTransactions(state, n = 8) {
  return [...state.transactions].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id).slice(0, n);
}
