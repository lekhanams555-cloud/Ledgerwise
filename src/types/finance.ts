export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'INR' | 'CAD';

export type BudgetBucket = 'needs' | 'wants' | 'savings';

export type CategoryId =
  | 'housing'
  | 'groceries'
  | 'utilities'
  | 'transport'
  | 'healthcare'
  | 'dining'
  | 'personal'
  | 'debt'
  | 'savings';

export type PaymentMethod = 'Debit Card' | 'Credit Card' | 'Bank Transfer' | 'Cash' | 'UPI / Instant';

export interface CategoryDefinition {
  id: CategoryId;
  name: string;
  bucket: BudgetBucket;
  defaultShare: number;
  description: string;
}

export interface MonthlyBudget {
  month: string; // YYYY-MM
  income: number;
  limits: Record<CategoryId, number>;
}

export interface ExpenseEntry {
  id: string;
  date: string; // YYYY-MM-DD
  description: string;
  amount: number;
  category: CategoryId;
  paymentMethod: PaymentMethod;
  note?: string;
}

export type GoalCategory = 'Emergency' | 'Milestone' | 'Debt Payoff' | 'Education';

export interface SavingsGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string; // YYYY-MM-DD
  apy: number;
  category: GoalCategory;
}

export interface LiteracyProgress {
  completedConceptIds: string[];
  quizScores: Record<string, number>;
}

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  passwordHash: string;
  currency: CurrencyCode;
  createdAt: string;
}

export interface UserFinanceState {
  budgets: Record<string, MonthlyBudget>;
  expenses: ExpenseEntry[];
  goals: SavingsGoal[];
  literacy: LiteracyProgress;
}

export type PublicRoute = 'landing' | 'login' | 'register' | 'concepts';
export type AppTab = 'overview' | 'budget' | 'expenses' | 'goals' | 'learn';
