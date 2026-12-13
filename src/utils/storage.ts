import {
  CurrencyCode,
  ExpenseEntry,
  MonthlyBudget,
  SavingsGoal,
  UserAccount,
  UserFinanceState,
} from '../types/finance';
import { buildSmartBudgetLimits, getMonthKey } from './financeMath';

const ACCOUNTS_KEY = 'ledgerwise_accounts_v1';
const SESSION_KEY = 'ledgerwise_session_v1';
const DATA_PREFIX = 'ledgerwise_data_v1_';

export const DEMO_EMAIL = 'alex.morgan@ledgerwise.demo';
export const DEMO_PASSWORD = 'DemoUser2026!';

export async function hashPassword(password: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoded = new TextEncoder().encode(password + '_ledgerwise_salt_v1');
    const digest = await crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    hash = (hash << 5) - hash + password.charCodeAt(i);
    hash |= 0;
  }
  return `fallback_${Math.abs(hash)}`;
}

function createDemoFinanceState(): UserFinanceState {
  const month = getMonthKey();
  const [yr, mo] = month.split('-');
  const income = 5200;
  const budget: MonthlyBudget = {
    month,
    income,
    limits: {
      housing: 1500,
      groceries: 520,
      utilities: 240,
      transport: 230,
      healthcare: 110,
      dining: 450,
      personal: 650,
      debt: 400,
      savings: 1100,
    },
  };

  const makeDate = (day: number) => `${yr}-${mo}-${String(day).padStart(2, '0')}`;

  const expenses: ExpenseEntry[] = [
    {
      id: 'exp-1',
      date: makeDate(1),
      description: 'Oakwood Apartments Rent',
      amount: 1500,
      category: 'housing',
      paymentMethod: 'Bank Transfer',
      note: 'Monthly lease payment',
    },
    {
      id: 'exp-2',
      date: makeDate(2),
      description: 'City Electric & Fiber Internet',
      amount: 168.4,
      category: 'utilities',
      paymentMethod: 'Debit Card',
    },
    {
      id: 'exp-3',
      date: makeDate(3),
      description: 'Fresh Market Weekly Groceries',
      amount: 134.85,
      category: 'groceries',
      paymentMethod: 'Credit Card',
    },
    {
      id: 'exp-4',
      date: makeDate(4),
      description: 'Metro Monthly Transit Pass',
      amount: 92,
      category: 'transport',
      paymentMethod: 'Debit Card',
    },
    {
      id: 'exp-5',
      date: makeDate(5),
      description: 'Vanguard Index & High-Yield Transfer',
      amount: 850,
      category: 'savings',
      paymentMethod: 'Bank Transfer',
      note: 'Automated payday savings',
    },
    {
      id: 'exp-6',
      date: makeDate(6),
      description: 'Corner Bistro Dinner',
      amount: 64.5,
      category: 'dining',
      paymentMethod: 'Credit Card',
    },
    {
      id: 'exp-7',
      date: makeDate(7),
      description: 'Student Loan Extra Principal',
      amount: 400,
      category: 'debt',
      paymentMethod: 'Bank Transfer',
    },
    {
      id: 'exp-8',
      date: makeDate(8),
      description: 'Neighborhood Pharmacy',
      amount: 38.25,
      category: 'healthcare',
      paymentMethod: 'Debit Card',
    },
    {
      id: 'exp-9',
      date: makeDate(9),
      description: 'Trader Joe’s Groceries',
      amount: 146.2,
      category: 'groceries',
      paymentMethod: 'Credit Card',
    },
    {
      id: 'exp-10',
      date: makeDate(10),
      description: 'Roastery Coffee & Pastry',
      amount: 18.75,
      category: 'dining',
      paymentMethod: 'Credit Card',
    },
    {
      id: 'exp-11',
      date: makeDate(10),
      description: 'City Fitness Club Membership',
      amount: 68,
      category: 'personal',
      paymentMethod: 'Credit Card',
    },
  ];

  const nextYear = Number(yr) + 1;
  const twoYears = Number(yr) + 2;

  const goals: SavingsGoal[] = [
    {
      id: 'goal-1',
      title: '6-Month Emergency Reserve',
      targetAmount: 15000,
      currentAmount: 9850,
      targetDate: `${nextYear}-09-01`,
      apy: 4.4,
      category: 'Emergency',
    },
    {
      id: 'goal-2',
      title: 'Home Down Payment Fund',
      targetAmount: 35000,
      currentAmount: 12400,
      targetDate: `${twoYears}-11-01`,
      apy: 4.5,
      category: 'Milestone',
    },
    {
      id: 'goal-3',
      title: 'Student Loan Zero-Out',
      targetAmount: 6500,
      currentAmount: 4100,
      targetDate: `${nextYear}-06-15`,
      apy: 0,
      category: 'Debt Payoff',
    },
  ];

  return {
    budgets: { [month]: budget },
    expenses,
    goals,
    literacy: {
      completedConceptIds: ['compound-interest', 'rule-50-30-20'],
      quizScores: {
        'compound-interest': 3,
        'rule-50-30-20': 3,
      },
    },
  };
}

export function createStarterFinanceState(monthlyIncome = 4200): UserFinanceState {
  const month = getMonthKey();
  const [yr] = month.split('-');
  const nextYear = Number(yr) + 1;
  return {
    budgets: {
      [month]: {
        month,
        income: monthlyIncome,
        limits: buildSmartBudgetLimits(monthlyIncome),
      },
    },
    expenses: [],
    goals: [
      {
        id: `goal-${Date.now()}`,
        title: 'Starter Emergency Fund',
        targetAmount: Math.round(monthlyIncome * 0.5 * 3),
        currentAmount: 0,
        targetDate: `${nextYear}-12-01`,
        apy: 4.2,
        category: 'Emergency',
      },
    ],
    literacy: {
      completedConceptIds: [],
      quizScores: {},
    },
  };
}

export async function ensureDemoAccountSeeded(): Promise<UserAccount[]> {
  const raw = localStorage.getItem(ACCOUNTS_KEY);
  let accounts: UserAccount[] = [];
  if (raw) {
    try {
      accounts = JSON.parse(raw);
    } catch {
      accounts = [];
    }
  }

  const demoExists = accounts.some((a) => a.email.toLowerCase() === DEMO_EMAIL);
  if (!demoExists) {
    const demoHash = await hashPassword(DEMO_PASSWORD);
    const demoAccount: UserAccount = {
      id: 'demo-user-alex',
      fullName: 'Alex Morgan',
      email: DEMO_EMAIL,
      passwordHash: demoHash,
      currency: 'USD',
      createdAt: new Date().toISOString(),
    };
    accounts = [demoAccount, ...accounts];
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    if (!localStorage.getItem(DATA_PREFIX + demoAccount.id)) {
      localStorage.setItem(DATA_PREFIX + demoAccount.id, JSON.stringify(createDemoFinanceState()));
    }
  }
  return accounts;
}

export function getStoredAccounts(): UserAccount[] {
  const raw = localStorage.getItem(ACCOUNTS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function getActiveSessionUser(): UserAccount | null {
  const sessionId = localStorage.getItem(SESSION_KEY);
  if (!sessionId) return null;
  const accounts = getStoredAccounts();
  return accounts.find((a) => a.id === sessionId) || null;
}

export function setActiveSessionUserId(userId: string | null): void {
  if (!userId) {
    localStorage.removeItem(SESSION_KEY);
  } else {
    localStorage.setItem(SESSION_KEY, userId);
  }
}

export async function registerAccount(params: {
  fullName: string;
  email: string;
  password: string;
  currency: CurrencyCode;
  monthlyIncome: number;
}): Promise<{ ok: true; account: UserAccount } | { ok: false; error: string }> {
  const accounts = await ensureDemoAccountSeeded();
  const normalizedEmail = params.email.trim().toLowerCase();
  if (accounts.some((a) => a.email.toLowerCase() === normalizedEmail)) {
    return { ok: false, error: 'An account with this email already exists on this browser.' };
  }
  const passwordHash = await hashPassword(params.password);
  const newAccount: UserAccount = {
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    fullName: params.fullName.trim(),
    email: normalizedEmail,
    passwordHash,
    currency: params.currency,
    createdAt: new Date().toISOString(),
  };
  const nextAccounts = [...accounts, newAccount];
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(nextAccounts));
  localStorage.setItem(
    DATA_PREFIX + newAccount.id,
    JSON.stringify(createStarterFinanceState(params.monthlyIncome))
  );
  setActiveSessionUserId(newAccount.id);
  return { ok: true, account: newAccount };
}

export async function loginWithCredentials(
  email: string,
  password: string
): Promise<{ ok: true; account: UserAccount } | { ok: false; error: string }> {
  const accounts = await ensureDemoAccountSeeded();
  const normalizedEmail = email.trim().toLowerCase();
  const match = accounts.find((a) => a.email.toLowerCase() === normalizedEmail);
  if (!match) {
    return { ok: false, error: 'No account found for that email address.' };
  }
  const hash = await hashPassword(password);
  if (hash !== match.passwordHash) {
    return { ok: false, error: 'Incorrect password. Please try again.' };
  }
  setActiveSessionUserId(match.id);
  return { ok: true, account: match };
}

export async function loginAsDemo(): Promise<UserAccount> {
  const accounts = await ensureDemoAccountSeeded();
  const demo = accounts.find((a) => a.email === DEMO_EMAIL)!;
  setActiveSessionUserId(demo.id);
  return demo;
}

export function loadUserFinanceState(userId: string): UserFinanceState {
  const raw = localStorage.getItem(DATA_PREFIX + userId);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      // fall through
    }
  }
  const fallback = userId === 'demo-user-alex' ? createDemoFinanceState() : createStarterFinanceState();
  localStorage.setItem(DATA_PREFIX + userId, JSON.stringify(fallback));
  return fallback;
}

export function saveUserFinanceState(userId: string, state: UserFinanceState): void {
  localStorage.setItem(DATA_PREFIX + userId, JSON.stringify(state));
}

export function updateAccountCurrency(userId: string, currency: CurrencyCode): UserAccount | null {
  const accounts = getStoredAccounts();
  const idx = accounts.findIndex((a) => a.id === userId);
  if (idx === -1) return null;
  accounts[idx] = { ...accounts[idx], currency };
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  return accounts[idx];
}

export function exportExpensesToCsv(expenses: ExpenseEntry[], monthLabel: string): void {
  const headers = ['Date', 'Description', 'Category', 'Payment Method', 'Amount', 'Note'];
  const rows = expenses.map((e) => [
    e.date,
    `"${(e.description || '').replace(/"/g, '""')}"`,
    e.category,
    `"${e.paymentMethod}"`,
    e.amount.toFixed(2),
    `"${(e.note || '').replace(/"/g, '""')}"`,
  ]);
  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `ledgerwise-expenses-${monthLabel.toLowerCase().replace(/\s+/g, '-')}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
