import {
  BookOpen,
  Calendar,
  LayoutDashboard,
  LogOut,
  Menu,
  PiggyBank,
  Plus,
  Receipt,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AuthPages } from './components/AuthPages';
import { BudgetPlanner } from './components/BudgetPlanner';
import { ExpenseTracker } from './components/ExpenseTracker';
import { FinancialLiteracyLab } from './components/FinancialLiteracyLab';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { OverviewDashboard } from './components/OverviewDashboard';
import { PublicHeader } from './components/PublicHeader';
import { PublicLanding } from './components/PublicLanding';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import { QuickExpenseModal } from './components/QuickExpenseModal';
import { SavingsGoals } from './components/SavingsGoals';
import { LITERACY_CONCEPTS } from './data/literacyCurriculum';
import { useLanguage } from './i18n/LanguageContext';
import {
  AppTab,
  CurrencyCode,
  ExpenseEntry,
  LiteracyProgress,
  MonthlyBudget,
  PublicRoute,
  SavingsGoal,
  UserAccount,
  UserFinanceState,
} from './types/finance';
import { buildSmartBudgetLimits, CURRENCY_OPTIONS, getMonthKey } from './utils/financeMath';
import {
  ensureDemoAccountSeeded,
  getActiveSessionUser,
  loadUserFinanceState,
  loginAsDemo,
  saveUserFinanceState,
  setActiveSessionUserId,
  updateAccountCurrency,
} from './utils/storage';

export default function App() {
  const { t } = useLanguage();
  const [ready, setReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [publicRoute, setPublicRoute] = useState<PublicRoute>('landing');
  const [activeTab, setActiveTab] = useState<AppTab>('overview');
  const [selectedMonth, setSelectedMonth] = useState<string>(() => getMonthKey());
  const [financeState, setFinanceState] = useState<UserFinanceState | null>(null);
  const [publicLiteracy, setPublicLiteracy] = useState<LiteracyProgress>({
    completedConceptIds: [],
    quizScores: {},
  });
  const [quickExpenseOpen, setQuickExpenseOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    let mounted = true;
    ensureDemoAccountSeeded()
      .then(() => {
        if (!mounted) return;
        const user = getActiveSessionUser();
        if (user) {
          setCurrentUser(user);
          setFinanceState(loadUserFinanceState(user.id));
        }
        setReady(true);
      })
      .catch(() => {
        if (mounted) setReady(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const persistState = (next: UserFinanceState) => {
    setFinanceState(next);
    if (currentUser) {
      saveUserFinanceState(currentUser.id, next);
    }
  };

  const activeBudget: MonthlyBudget = useMemo(() => {
    if (!financeState) {
      return {
        month: selectedMonth,
        income: 4500,
        limits: buildSmartBudgetLimits(4500),
      };
    }
    if (financeState.budgets[selectedMonth]) {
      return financeState.budgets[selectedMonth];
    }
    const existingKeys = Object.keys(financeState.budgets).sort();
    const latest = existingKeys.length
      ? financeState.budgets[existingKeys[existingKeys.length - 1]]
      : null;
    const baseIncome = latest ? latest.income : 4500;
    return {
      month: selectedMonth,
      income: baseIncome,
      limits: latest ? { ...latest.limits } : buildSmartBudgetLimits(baseIncome),
    };
  }, [financeState, selectedMonth]);

  const handleAuthenticated = (user: UserAccount) => {
    setCurrentUser(user);
    setFinanceState(loadUserFinanceState(user.id));
    setActiveTab('overview');
  };

  const handleDemoLogin = async () => {
    const user = await loginAsDemo();
    handleAuthenticated(user);
  };

  const handleSignOut = () => {
    setActiveSessionUserId(null);
    setCurrentUser(null);
    setFinanceState(null);
    setPublicRoute('landing');
    setMobileSidebarOpen(false);
  };

  const handleUpdateBudget = (nextBudget: MonthlyBudget) => {
    if (!financeState) return;
    persistState({
      ...financeState,
      budgets: {
        ...financeState.budgets,
        [nextBudget.month]: nextBudget,
      },
    });
  };

  const handleAddExpense = (entry: Omit<ExpenseEntry, 'id'>) => {
    if (!financeState) return;
    const newEntry: ExpenseEntry = {
      ...entry,
      id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    persistState({
      ...financeState,
      expenses: [newEntry, ...financeState.expenses],
    });
  };

  const handleUpdateExpense = (updated: ExpenseEntry) => {
    if (!financeState) return;
    persistState({
      ...financeState,
      expenses: financeState.expenses.map((item) => (item.id === updated.id ? updated : item)),
    });
  };

  const handleDeleteExpense = (id: string) => {
    if (!financeState) return;
    persistState({
      ...financeState,
      expenses: financeState.expenses.filter((item) => item.id !== id),
    });
  };

  const handleAddGoal = (goal: Omit<SavingsGoal, 'id'>) => {
    if (!financeState) return;
    const newGoal: SavingsGoal = {
      ...goal,
      id: `goal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    persistState({
      ...financeState,
      goals: [...financeState.goals, newGoal],
    });
  };

  const handleContributeGoal = (goalId: string, amount: number, recordExpense: boolean) => {
    if (!financeState) return;
    const targetGoal = financeState.goals.find((g) => g.id === goalId);
    const updatedGoals = financeState.goals.map((g) =>
      g.id === goalId ? { ...g, currentAmount: g.currentAmount + amount } : g
    );
    let nextExpenses = financeState.expenses;
    if (recordExpense && targetGoal) {
      const today = new Date().toISOString().slice(0, 10);
      const dateStr = today.startsWith(selectedMonth) ? today : `${selectedMonth}-01`;
      nextExpenses = [
        {
          id: `exp-${Date.now()}-goal`,
          date: dateStr,
          description: `Deposit: ${targetGoal.title}`,
          amount,
          category: targetGoal.category === 'Debt Payoff' ? 'debt' : 'savings',
          paymentMethod: 'Bank Transfer',
          note: 'Goal contribution',
        },
        ...financeState.expenses,
      ];
    }
    persistState({
      ...financeState,
      goals: updatedGoals,
      expenses: nextExpenses,
    });
  };

  const handleDeleteGoal = (goalId: string) => {
    if (!financeState) return;
    persistState({
      ...financeState,
      goals: financeState.goals.filter((g) => g.id !== goalId),
    });
  };

  const handleCompleteQuiz = (conceptId: string, score: number) => {
    if (!financeState) {
      setPublicLiteracy((prev) => ({
        completedConceptIds: prev.completedConceptIds.includes(conceptId)
          ? prev.completedConceptIds
          : [...prev.completedConceptIds, conceptId],
        quizScores: {
          ...prev.quizScores,
          [conceptId]: Math.max(prev.quizScores[conceptId] || 0, score),
        },
      }));
      return;
    }

    const prevCompleted = financeState.literacy.completedConceptIds;
    const nextCompleted = prevCompleted.includes(conceptId)
      ? prevCompleted
      : [...prevCompleted, conceptId];

    persistState({
      ...financeState,
      literacy: {
        completedConceptIds: nextCompleted,
        quizScores: {
          ...financeState.literacy.quizScores,
          [conceptId]: Math.max(financeState.literacy.quizScores[conceptId] || 0, score),
        },
      },
    });
  };

  const handleCurrencyChange = (currency: CurrencyCode) => {
    if (!currentUser) return;
    const updated = updateAccountCurrency(currentUser.id, currency);
    if (updated) setCurrentUser(updated);
  };

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
        Loading workspace...
      </div>
    );
  }

  // Public / Unauthenticated Experience
  if (!currentUser || !financeState) {
    return (
      <div className="min-h-screen bg-slate-50">
        <PublicHeader currentRoute={publicRoute} onNavigate={setPublicRoute} />

        {publicRoute === 'landing' && (
          <PublicLanding onNavigate={setPublicRoute} onDemoLogin={handleDemoLogin} />
        )}

        {publicRoute === 'concepts' && (
          <main className="mx-auto max-w-7xl px-6 py-10">
            <FinancialLiteracyLab
              currency="USD"
              progress={publicLiteracy}
              onCompleteQuiz={handleCompleteQuiz}
              isPublicView
              onPromptSignUp={() => setPublicRoute('register')}
            />
          </main>
        )}

        {(publicRoute === 'login' || publicRoute === 'register') && (
          <AuthPages
            mode={publicRoute}
            onSwitchMode={setPublicRoute}
            onAuthenticated={handleAuthenticated}
          />
        )}

        <OfflineIndicator />
      </div>
    );
  }

  const navItems: { id: AppTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: t.nav.overview, icon: LayoutDashboard },
    { id: 'budget', label: t.nav.monthlyBudget, icon: Calendar },
    { id: 'expenses', label: t.nav.dailyExpenses, icon: Receipt },
    { id: 'goals', label: t.nav.savingsGoals, icon: PiggyBank },
    { id: 'learn', label: t.nav.concepts, icon: BookOpen },
  ];

  const activeNavMeta = navItems.find((n) => n.id === activeTab) || navItems[0];

  // Authenticated Workspace Layout
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Desktop Left Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-slate-200 bg-white lg:flex">
        <div>
          <div className="flex h-16 items-center border-b border-slate-200 px-6">
            <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap">
              {t.brand}
            </span>
          </div>

          <nav aria-label="Workspace navigation" className="space-y-1 p-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-teal-50 text-teal-900'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-teal-700' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-slate-200 p-4 space-y-3">
          <div>
            <p className="text-sm font-semibold text-slate-900 truncate">{currentUser.fullName}</p>
            <p className="text-xs text-slate-500 truncate">{currentUser.email}</p>
          </div>

          <div>
            <label htmlFor="workspace-currency" className="sr-only">
              Currency
            </label>
            <select
              id="workspace-currency"
              value={currentUser.currency}
              onChange={(e) => handleCurrencyChange(e.target.value as CurrencyCode)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-teal-700 focus:outline-none"
            >
              {CURRENCY_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <LanguageSwitcher variant="select" />

          <PWAInstallButton variant="sidebar" />

          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{t.nav.signOut}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <aside className="relative z-10 flex w-64 flex-col justify-between bg-white">
            <div>
              <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
                <span className="font-display text-lg font-bold text-slate-900">{t.brand}</span>
                <button
                  type="button"
                  aria-label="Close sidebar"
                  onClick={() => setMobileSidebarOpen(false)}
                  className="rounded p-1.5 text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="space-y-1 p-4">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileSidebarOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                        isActive
                          ? 'bg-teal-50 text-teal-900'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
            <div className="border-t border-slate-200 p-4 space-y-3">
              <p className="text-xs font-medium text-slate-700 truncate">{currentUser.fullName}</p>
              <LanguageSwitcher variant="select" />
              <PWAInstallButton variant="sidebar" />
              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{t.nav.signOut}</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Workspace Header */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileSidebarOpen(true)}
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">{t.nav.workspace}</span>
              <span aria-hidden="true" className="text-slate-300">/</span>
              <span className="font-medium text-slate-900">{activeNavMeta.label}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setQuickExpenseOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0"
          >
            <Plus className="h-3.5 w-3.5" />
            {t.nav.logExpense}
          </button>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
          {activeTab === 'overview' && (
            <OverviewDashboard
              currency={currentUser.currency}
              selectedMonth={selectedMonth}
              onChangeMonth={setSelectedMonth}
              budget={activeBudget}
              expenses={financeState.expenses}
              goals={financeState.goals}
              completedConceptCount={financeState.literacy.completedConceptIds.length}
              totalConcepts={LITERACY_CONCEPTS.length}
              onNavigateTab={setActiveTab}
              onOpenQuickExpense={() => setQuickExpenseOpen(true)}
            />
          )}

          {activeTab === 'budget' && (
            <BudgetPlanner
              currency={currentUser.currency}
              selectedMonth={selectedMonth}
              onChangeMonth={setSelectedMonth}
              budget={activeBudget}
              expenses={financeState.expenses}
              onUpdateBudget={handleUpdateBudget}
            />
          )}

          {activeTab === 'expenses' && (
            <ExpenseTracker
              currency={currentUser.currency}
              selectedMonth={selectedMonth}
              expenses={financeState.expenses}
              onAddExpense={handleAddExpense}
              onUpdateExpense={handleUpdateExpense}
              onDeleteExpense={handleDeleteExpense}
            />
          )}

          {activeTab === 'goals' && (
            <SavingsGoals
              currency={currentUser.currency}
              goals={financeState.goals}
              onAddGoal={handleAddGoal}
              onContributeGoal={handleContributeGoal}
              onDeleteGoal={handleDeleteGoal}
            />
          )}

          {activeTab === 'learn' && (
            <FinancialLiteracyLab
              currency={currentUser.currency}
              progress={financeState.literacy}
              userMonthlyIncome={activeBudget.income}
              onCompleteQuiz={handleCompleteQuiz}
            />
          )}
        </main>
      </div>

      {quickExpenseOpen && (
        <QuickExpenseModal
          currency={currentUser.currency}
          defaultMonth={selectedMonth}
          onClose={() => setQuickExpenseOpen(false)}
          onSave={handleAddExpense}
        />
      )}

      <OfflineIndicator />
    </div>
  );
}
