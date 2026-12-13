import {
  BudgetBucket,
  CategoryDefinition,
  CategoryId,
  CurrencyCode,
  ExpenseEntry,
  MonthlyBudget,
} from '../types/finance';

export const CURRENCY_OPTIONS: { code: CurrencyCode; label: string; symbol: string }[] = [
  { code: 'USD', label: 'US Dollar ($)', symbol: '$' },
  { code: 'EUR', label: 'Euro (€)', symbol: '€' },
  { code: 'GBP', label: 'British Pound (£)', symbol: '£' },
  { code: 'INR', label: 'Indian Rupee (₹)', symbol: '₹' },
  { code: 'CAD', label: 'Canadian Dollar (CA$)', symbol: 'CA$' },
];

export const CATEGORIES: CategoryDefinition[] = [
  {
    id: 'housing',
    name: 'Housing & Rent',
    bucket: 'needs',
    defaultShare: 0.28,
    description: 'Rent, mortgage, property tax, or home insurance.',
  },
  {
    id: 'groceries',
    name: 'Groceries & Essentials',
    bucket: 'needs',
    defaultShare: 0.1,
    description: 'Supermarket staples and household supplies.',
  },
  {
    id: 'utilities',
    name: 'Utilities & Bills',
    bucket: 'needs',
    defaultShare: 0.05,
    description: 'Electricity, water, internet, and mobile plans.',
  },
  {
    id: 'transport',
    name: 'Transportation',
    bucket: 'needs',
    defaultShare: 0.05,
    description: 'Transit passes, fuel, maintenance, and parking.',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    bucket: 'needs',
    defaultShare: 0.02,
    description: 'Insurance co-pays, pharmacy, and checkups.',
  },
  {
    id: 'dining',
    name: 'Dining & Coffee',
    bucket: 'wants',
    defaultShare: 0.12,
    description: 'Restaurants, cafes, takeout, and social outings.',
  },
  {
    id: 'personal',
    name: 'Personal & Leisure',
    bucket: 'wants',
    defaultShare: 0.18,
    description: 'Subscriptions, hobbies, fitness, and clothing.',
  },
  {
    id: 'debt',
    name: 'Debt Repayment',
    bucket: 'savings',
    defaultShare: 0.08,
    description: 'Extra principal payments on loans or cards.',
  },
  {
    id: 'savings',
    name: 'Savings & Investing',
    bucket: 'savings',
    defaultShare: 0.12,
    description: 'Emergency reserve, index funds, and goal transfers.',
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryDefinition> = CATEGORIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<CategoryId, CategoryDefinition>
);

export const BUCKET_LABELS: Record<BudgetBucket, { label: string; targetPct: number }> = {
  needs: { label: 'Needs', targetPct: 50 },
  wants: { label: 'Wants', targetPct: 30 },
  savings: { label: 'Savings & Debt', targetPct: 20 },
};

export function formatMoney(amount: number, currency: CurrencyCode, compact = false): string {
  const safeValue = Number.isFinite(amount) ? amount : 0;
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      notation: compact && Math.abs(safeValue) >= 10000 ? 'compact' : 'standard',
      maximumFractionDigits: compact && Math.abs(safeValue) >= 10000 ? 1 : 2,
    }).format(safeValue);
  } catch {
    return `$${safeValue.toFixed(2)}`;
  }
}

export function buildSmartBudgetLimits(income: number): Record<CategoryId, number> {
  const safeIncome = Math.max(0, income);
  const limits = {} as Record<CategoryId, number>;
  for (const cat of CATEGORIES) {
    limits[cat.id] = Math.round(safeIncome * cat.defaultShare);
  }
  return limits;
}

export function getMonthKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

export function formatMonthLabel(monthKey: string, language: 'en' | 'kn' | 'hi' = 'en'): string {
  const [yearStr, monthStr] = monthKey.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  if (!year || !month) return monthKey;
  const locale = language === 'kn' ? 'kn-IN' : language === 'hi' ? 'hi-IN' : 'en-US';
  return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(
    new Date(year, month - 1, 1)
  );
}

export function shiftMonth(monthKey: string, delta: number): string {
  const [y, m] = monthKey.split('-').map(Number);
  const d = new Date(y, (m || 1) - 1 + delta, 1);
  return getMonthKey(d);
}

export function getMonthExpenses(expenses: ExpenseEntry[], monthKey: string): ExpenseEntry[] {
  return expenses
    .filter((e) => e.date.startsWith(monthKey))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function summarizeBudget(budget: MonthlyBudget, monthExpenses: ExpenseEntry[]) {
  const spentByCategory = {} as Record<CategoryId, number>;
  for (const cat of CATEGORIES) {
    spentByCategory[cat.id] = 0;
  }
  for (const exp of monthExpenses) {
    spentByCategory[exp.category] = (spentByCategory[exp.category] || 0) + exp.amount;
  }

  const totalPlanned = CATEGORIES.reduce((sum, cat) => sum + (budget.limits[cat.id] || 0), 0);
  const totalSpent = monthExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remainingBudget = totalPlanned - totalSpent;
  const unallocatedIncome = budget.income - totalPlanned;

  const buckets: Record<BudgetBucket, { planned: number; spent: number; plannedPct: number; spentPct: number }> = {
    needs: { planned: 0, spent: 0, plannedPct: 0, spentPct: 0 },
    wants: { planned: 0, spent: 0, plannedPct: 0, spentPct: 0 },
    savings: { planned: 0, spent: 0, plannedPct: 0, spentPct: 0 },
  };

  for (const cat of CATEGORIES) {
    buckets[cat.bucket].planned += budget.limits[cat.id] || 0;
    buckets[cat.bucket].spent += spentByCategory[cat.id] || 0;
  }

  const denominator = budget.income > 0 ? budget.income : Math.max(totalPlanned, 1);
  (['needs', 'wants', 'savings'] as BudgetBucket[]).forEach((b) => {
    buckets[b].plannedPct = (buckets[b].planned / denominator) * 100;
    buckets[b].spentPct = (buckets[b].spent / denominator) * 100;
  });

  return {
    spentByCategory,
    totalPlanned,
    totalSpent,
    remainingBudget,
    unallocatedIncome,
    buckets,
  };
}

export function calculateGoalMetrics(
  targetAmount: number,
  currentAmount: number,
  targetDate: string,
  apy: number
) {
  const remaining = Math.max(0, targetAmount - currentAmount);
  const progressPct = targetAmount > 0 ? Math.min(100, (currentAmount / targetAmount) * 100) : 0;

  const now = new Date();
  const target = new Date(targetDate + 'T00:00:00');
  const monthsDiff = Math.max(
    1,
    (target.getFullYear() - now.getFullYear()) * 12 + (target.getMonth() - now.getMonth())
  );

  const monthlyRate = Math.max(0, apy) / 100 / 12;
  let requiredMonthly = remaining / monthsDiff;

  if (monthlyRate > 0 && remaining > 0) {
    const futureOfCurrent = currentAmount * Math.pow(1 + monthlyRate, monthsDiff);
    const netTarget = Math.max(0, targetAmount - futureOfCurrent);
    const factor = (Math.pow(1 + monthlyRate, monthsDiff) - 1) / monthlyRate;
    requiredMonthly = factor > 0 ? netTarget / factor : remaining / monthsDiff;
  }

  return {
    remaining,
    progressPct,
    monthsRemaining: monthsDiff,
    requiredMonthly: Math.max(0, requiredMonthly),
    isComplete: currentAmount >= targetAmount && targetAmount > 0,
  };
}

export interface CompoundPoint {
  year: number;
  principal: number;
  interest: number;
  total: number;
}

export function simulateCompoundGrowth(
  initialDeposit: number,
  monthlyContribution: number,
  annualRatePct: number,
  years: number
): CompoundPoint[] {
  const points: CompoundPoint[] = [];
  const r = annualRatePct / 100 / 12;
  let balance = initialDeposit;
  let principal = initialDeposit;

  points.push({
    year: 0,
    principal: Math.round(principal),
    interest: 0,
    total: Math.round(balance),
  });

  for (let yr = 1; yr <= years; yr++) {
    for (let m = 0; m < 12; m++) {
      balance = balance * (1 + r) + monthlyContribution;
      principal += monthlyContribution;
    }
    points.push({
      year: yr,
      principal: Math.round(principal),
      interest: Math.max(0, Math.round(balance - principal)),
      total: Math.round(balance),
    });
  }

  return points;
}

export interface DebtItem {
  id: string;
  name: string;
  balance: number;
  apr: number;
  minPayment: number;
}

export interface PayoffSummary {
  months: number;
  totalInterest: number;
  totalPaid: number;
  order: string[];
}

export function simulateDebtPayoff(
  debts: DebtItem[],
  extraMonthlyPayment: number,
  strategy: 'avalanche' | 'snowball'
): PayoffSummary {
  const working = debts
    .filter((d) => d.balance > 0)
    .map((d) => ({ ...d }));

  if (working.length === 0) {
    return { months: 0, totalInterest: 0, totalPaid: 0, order: [] };
  }

  working.sort((a, b) =>
    strategy === 'avalanche' ? b.apr - a.apr : a.balance - b.balance
  );

  const order = working.map((d) => d.name);
  let months = 0;
  let totalInterest = 0;
  let totalPaid = 0;
  const maxMonths = 360;

  while (working.some((d) => d.balance > 0.01) && months < maxMonths) {
    months++;
    let availableExtra = extraMonthlyPayment;

    // Accrue monthly interest first
    for (const d of working) {
      if (d.balance <= 0) continue;
      const interest = (d.balance * (d.apr / 100)) / 12;
      d.balance += interest;
      totalInterest += interest;
    }

    // Pay minimum payments; freed-up minimums roll into availableExtra
    for (const d of working) {
      if (d.balance <= 0) {
        availableExtra += d.minPayment;
        continue;
      }
      const pay = Math.min(d.balance, d.minPayment);
      d.balance -= pay;
      totalPaid += pay;
      if (d.balance <= 0.01) {
        availableExtra += Math.max(0, d.minPayment - pay);
        d.balance = 0;
      }
    }

    // Apply extra snowball/avalanche payment in priority order
    for (const d of working) {
      if (d.balance <= 0 || availableExtra <= 0) continue;
      const pay = Math.min(d.balance, availableExtra);
      d.balance -= pay;
      availableExtra -= pay;
      totalPaid += pay;
      if (d.balance <= 0.01) d.balance = 0;
    }
  }

  return {
    months,
    totalInterest: Math.round(totalInterest),
    totalPaid: Math.round(totalPaid),
    order,
  };
}
