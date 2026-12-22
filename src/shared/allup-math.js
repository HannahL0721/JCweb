export const ALLUP_FORMULAS = {
  2: ["2X1", "2X3"],
  3: ["3X1", "3X3", "3X4", "3X6", "3X7"],
  4: ["4X1", "4X4", "4X5", "4X6", "4X10", "4X11", "4X14", "4X15"],
  5: ["5X1", "5X5", "5X6", "5X10", "5X15", "5X16", "5X20", "5X25", "5X26", "5X30", "5X31"],
  6: [
    "6X1", "6X6", "6X7", "6X15", "6X20", "6X21", "6X22",
    "6X35", "6X41", "6X42", "6X50", "6X56", "6X57", "6X62", "6X63",
  ],
};

// Exact HKJC All-Up component leg sizes for every standard formula
export const ALLUP_FORMULA_SIZES = {
  "2X1": [2],
  "2X3": [1, 2],

  "3X1": [3],
  "3X3": [2],
  "3X4": [2, 3],
  "3X6": [1, 2],
  "3X7": [1, 2, 3],

  "4X1": [4],
  "4X4": [3],
  "4X5": [3, 4],
  "4X6": [2],
  "4X10": [2, 3],
  "4X11": [2, 3, 4],
  "4X14": [1, 2, 3],
  "4X15": [1, 2, 3, 4],

  "5X1": [5],
  "5X5": [4],
  "5X6": [4, 5],
  "5X10": [2],
  "5X15": [1, 2],
  "5X16": [3, 4, 5],
  "5X20": [2, 3],
  "5X25": [1, 2, 3],
  "5X26": [2, 3, 4, 5],
  "5X30": [1, 2, 3, 4],
  "5X31": [1, 2, 3, 4, 5],

  "6X1": [6],
  "6X6": [5],
  "6X7": [5, 6],
  "6X15": [2],
  "6X20": [3],
  "6X21": [1, 2],
  "6X22": [4, 5, 6],
  "6X35": [2, 3],
  "6X41": [1, 2, 3],
  "6X42": [3, 4, 5, 6],
  "6X50": [2, 3, 4],
  "6X56": [1, 2, 3, 4],
  "6X57": [2, 3, 4, 5, 6],
  "6X62": [1, 2, 3, 4, 5],
  "6X63": [1, 2, 3, 4, 5, 6],
};

export function getAvailableFormulas(legCount) {
  const n = Math.floor(Number(legCount) || 0);
  if (n < 2) return [];
  const capped = Math.min(n, 6);
  return (ALLUP_FORMULAS[capped] || []).slice();
}

export function getFormulaSizes(formula) {
  const key = String(formula || "").toUpperCase().trim();
  return ALLUP_FORMULA_SIZES[key] ? ALLUP_FORMULA_SIZES[key].slice() : [];
}

function roundMoney(val) {
  return Math.round((Number(val) + Number.EPSILON) * 100) / 100;
}

function combineProducts(odds, k, start, currentProd, out) {
  if (k === 0) {
    out.push(currentProd);
    return;
  }
  for (let i = start; i <= odds.length - k; i += 1) {
    combineProducts(odds, k - 1, i + 1, currentProd * odds[i], out);
  }
}

export function calculateAllUp({ oddsList = [], formula = "", unitStake = 0 } = {}) {
  const cleanOdds = oddsList
    .map((v) => Number(v))
    .filter((v) => Number.isFinite(v) && v > 0);
  const stake = Number(unitStake);
  const safeStake = Number.isFinite(stake) && stake > 0 ? stake : 0;
  const sizes = getFormulaSizes(formula);

  if (cleanOdds.length < 2 || sizes.length === 0) {
    return {
      formula: String(formula || ""),
      legCount: cleanOdds.length,
      betCount: 0,
      totalStake: 0,
      maxPayout: 0,
      maxNetReturn: 0,
    };
  }

  const maxNeeded = Math.max(...sizes);
  if (cleanOdds.length < maxNeeded) {
    return {
      formula: String(formula || ""),
      legCount: cleanOdds.length,
      betCount: 0,
      totalStake: 0,
      maxPayout: 0,
      maxNetReturn: 0,
    };
  }

  const products = [];
  for (const k of sizes) {
    combineProducts(cleanOdds, k, 0, 1, products);
  }

  const betCount = products.length;
  const totalStake = roundMoney(betCount * safeStake);
  let maxPayout = 0;
  if (safeStake > 0) {
    for (const prod of products) {
      maxPayout += prod * safeStake;
    }
    maxPayout = roundMoney(maxPayout);
  }
  const maxNetReturn = safeStake > 0 ? roundMoney(maxPayout - totalStake) : 0;

  return {
    formula: String(formula || "").toUpperCase(),
    legCount: cleanOdds.length,
    betCount,
    totalStake,
    maxPayout,
    maxNetReturn,
  };
}

export function formatHkDollar(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) return "--";
  return (
    "$" +
    num.toLocaleString("en-HK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}
