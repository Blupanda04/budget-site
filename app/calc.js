// Budget math for DompetKu: the 50/30/20 split and the emergency-fund
// target. Both are computed from the household's own numbers, so the advice
// on the Rencana page always matches the budget on the Anggaran page.

import { CATEGORIES, RULE_503020 } from './data.js';
import { totalIncome, spentByCategory } from './store.js';

// Actual spending split, by group, as a share of take-home pay. Tabungan
// counts as the savings group; anything unspent is "belum dialokasikan".
export function split503020(state) {
  const income = totalIncome(state);
  const spent = spentByCategory(state);
  const groups = { kebutuhan: 0, keinginan: 0, tabungan: 0 };
  for (const c of CATEGORIES) groups[c.group] += spent[c.id] ?? 0;
  const unallocated = Math.max(0, income - groups.kebutuhan - groups.keinginan - groups.tabungan);
  const share = (v) => (income ? (v / income) * 100 : 0);
  return {
    income,
    groups: [
      { key: 'kebutuhan', label: 'Kebutuhan', target: RULE_503020.kebutuhan, actual: share(groups.kebutuhan), amount: groups.kebutuhan },
      { key: 'keinginan', label: 'Keinginan', target: RULE_503020.keinginan, actual: share(groups.keinginan), amount: groups.keinginan },
      { key: 'tabungan', label: 'Tabungan', target: RULE_503020.tabungan, actual: share(groups.tabungan), amount: groups.tabungan },
      { key: 'sisa', label: 'Belum dialokasikan', target: 0, actual: share(unallocated), amount: unallocated },
    ],
  };
}

// Emergency fund: 6 months of essential (kebutuhan) spending, from the
// household's own budgets, not a round number.
export function emergencyTarget(state) {
  const essential = CATEGORIES.filter((c) => c.group === 'kebutuhan')
    .reduce((s, c) => s + (state.budgets[c.id] ?? c.budget), 0);
  return { monthly: essential, threeMonths: essential * 3, sixMonths: essential * 6 };
}
