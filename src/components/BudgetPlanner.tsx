import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { useMemo } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { CategoryId, CurrencyCode, ExpenseEntry, MonthlyBudget } from '../types/finance';
import {
  BUCKET_LABELS,
  CATEGORIES,
  buildSmartBudgetLimits,
  formatMoney,
  formatMonthLabel,
  getMonthExpenses,
  shiftMonth,
  summarizeBudget,
} from '../utils/financeMath';

interface BudgetPlannerProps {
  currency: CurrencyCode;
  selectedMonth: string;
  onChangeMonth: (month: string) => void;
  budget: MonthlyBudget;
  expenses: ExpenseEntry[];
  onUpdateBudget: (next: MonthlyBudget) => void;
}

export function BudgetPlanner({
  currency,
  selectedMonth,
  onChangeMonth,
  budget,
  expenses,
  onUpdateBudget,
}: BudgetPlannerProps) {
  const { language, t } = useLanguage();

  const monthExpenses = useMemo(
    () => getMonthExpenses(expenses, selectedMonth),
    [expenses, selectedMonth]
  );
  const summary = useMemo(() => summarizeBudget(budget, monthExpenses), [budget, monthExpenses]);

  const handleIncomeChange = (val: string) => {
    const parsed = Math.max(0, Number(val) || 0);
    onUpdateBudget({
      ...budget,
      income: parsed,
    });
  };

  const handleLimitChange = (categoryId: CategoryId, val: string) => {
    const parsed = Math.max(0, Number(val) || 0);
    onUpdateBudget({
      ...budget,
      limits: {
        ...budget.limits,
        [categoryId]: parsed,
      },
    });
  };

  const handleApply503020 = () => {
    onUpdateBudget({
      ...budget,
      limits: buildSmartBudgetLimits(budget.income),
    });
  };

  const monthLabel = formatMonthLabel(selectedMonth, language);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            {t.budget.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.budget.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => onChangeMonth(shiftMonth(selectedMonth, -1))}
              className="p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-3 text-sm font-medium text-slate-800 whitespace-nowrap">
              {monthLabel}
            </span>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => onChangeMonth(shiftMonth(selectedMonth, 1))}
              className="p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleApply503020}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
          >
            <Sparkles className="h-4 w-4 text-teal-700" />
            {t.budget.applyTemplate}
          </button>
        </div>
      </div>

      {/* Income & Bucket Summary Strip */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <label htmlFor="monthly-income-input" className="block text-xs font-medium text-slate-500">
            {t.budget.incomeLabel} ({currency})
          </label>
          <input
            id="monthly-income-input"
            type="number"
            min="0"
            step="50"
            value={budget.income}
            onChange={(e) => handleIncomeChange(e.target.value)}
            className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-mono text-xl font-semibold tabular-nums text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
          />

          <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-200 pt-4 text-xs">
            <div>
              <p className="text-slate-500">{t.budget.totalPlanned}</p>
              <p className="mt-1 font-mono text-base font-semibold tabular-nums text-slate-900">
                {formatMoney(summary.totalPlanned, currency)}
              </p>
            </div>
            <div>
              <p className="text-slate-500">
                {summary.unallocatedIncome >= 0 ? t.budget.unallocated : t.budget.overAllocated}
              </p>
              <p
                className={`mt-1 font-mono text-base font-semibold tabular-nums ${
                  summary.unallocatedIncome < 0 ? 'text-red-700' : 'text-emerald-700'
                }`}
              >
                {formatMoney(Math.abs(summary.unallocatedIncome), currency)}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:col-span-7">
          {(['needs', 'wants', 'savings'] as const).map((bucket) => {
            const meta = BUCKET_LABELS[bucket];
            const stats = summary.buckets[bucket];
            return (
              <div key={bucket} className="flex flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {t.buckets[bucket]} · {t.buckets.target} {meta.targetPct}%
                  </p>
                  <p className="mt-2 font-mono text-xl font-semibold tabular-nums text-slate-900">
                    {formatMoney(stats.planned, currency)}
                  </p>
                  <p className="mt-1 font-mono text-xs tabular-nums text-slate-500">
                    {Math.round(stats.plannedPct)}% {t.budget.ofIncomePlanned}
                  </p>
                </div>
                <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-600">
                  {t.budget.spent}:{' '}
                  <span className="font-mono font-medium tabular-nums text-slate-900">
                    {formatMoney(stats.spent, currency)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Category Limits Ledger Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="font-display text-base font-semibold text-slate-900">
            {t.budget.tableTitle}
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                <th className="px-6 py-3">{t.budget.colCategory}</th>
                <th className="px-4 py-3">{t.budget.colBucket}</th>
                <th className="px-4 py-3 text-right">{t.budget.colLimit}</th>
                <th className="px-4 py-3 text-right">{t.budget.colSpent}</th>
                <th className="px-4 py-3 text-right">{t.budget.colRemaining}</th>
                <th className="px-6 py-3">{t.budget.colStatus}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {CATEGORIES.map((cat) => {
                const limit = budget.limits[cat.id] || 0;
                const spent = summary.spentByCategory[cat.id] || 0;
                const remaining = limit - spent;
                const ratio = limit > 0 ? spent / limit : spent > 0 ? 1.1 : 0;

                const status =
                  ratio > 1
                    ? { label: t.status.overBudget, cls: 'text-red-700', Icon: AlertCircle }
                    : ratio >= 0.85
                      ? { label: t.status.nearLimit, cls: 'text-amber-700', Icon: AlertTriangle }
                      : { label: t.status.onTrack, cls: 'text-emerald-700', Icon: CheckCircle2 };

                const Icon = status.Icon;
                const catText = t.categories[cat.id];

                return (
                  <tr key={cat.id} className="hover:bg-slate-50/80">
                    <td className="px-6 py-3.5">
                      <p className="font-medium text-slate-900">{catText.name}</p>
                      <p className="text-xs text-slate-500">{catText.desc}</p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600 whitespace-nowrap">
                      {t.buckets[cat.bucket]}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <input
                        type="number"
                        min="0"
                        step="10"
                        aria-label={`${catText.name} ${t.budget.colLimit}`}
                        value={limit}
                        onChange={(e) => handleLimitChange(cat.id, e.target.value)}
                        className="w-28 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-right font-mono text-sm tabular-nums text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
                      />
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-sm tabular-nums text-slate-700 whitespace-nowrap">
                      {formatMoney(spent, currency)}
                    </td>
                    <td
                      className={`px-4 py-3.5 text-right font-mono text-sm font-medium tabular-nums whitespace-nowrap ${
                        remaining < 0 ? 'text-red-700' : 'text-slate-900'
                      }`}
                    >
                      {formatMoney(remaining, currency)}
                    </td>
                    <td className="px-6 py-3.5 whitespace-nowrap">
                      <div className={`inline-flex items-center gap-1.5 text-xs font-medium ${status.cls}`}>
                        <Icon className="h-3.5 w-3.5" />
                        <span>{status.label}</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
