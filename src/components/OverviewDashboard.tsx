import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Plus,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  AppTab,
  CurrencyCode,
  ExpenseEntry,
  MonthlyBudget,
  SavingsGoal,
} from '../types/finance';
import {
  BUCKET_LABELS,
  CATEGORIES,
  CATEGORY_MAP,
  calculateGoalMetrics,
  formatMoney,
  formatMonthLabel,
  getMonthExpenses,
  shiftMonth,
  summarizeBudget,
} from '../utils/financeMath';

interface OverviewDashboardProps {
  currency: CurrencyCode;
  selectedMonth: string;
  onChangeMonth: (month: string) => void;
  budget: MonthlyBudget;
  expenses: ExpenseEntry[];
  goals: SavingsGoal[];
  completedConceptCount: number;
  totalConcepts: number;
  onNavigateTab: (tab: AppTab) => void;
  onOpenQuickExpense: () => void;
}

export function OverviewDashboard({
  currency,
  selectedMonth,
  onChangeMonth,
  budget,
  expenses,
  goals,
  completedConceptCount,
  totalConcepts,
  onNavigateTab,
  onOpenQuickExpense,
}: OverviewDashboardProps) {
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  const monthExpenses = useMemo(
    () => getMonthExpenses(expenses, selectedMonth),
    [expenses, selectedMonth]
  );
  const summary = useMemo(() => summarizeBudget(budget, monthExpenses), [budget, monthExpenses]);

  const totalGoalSaved = goals.reduce((sum, g) => sum + g.currentAmount, 0);
  const totalGoalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);

  // Build daily spending totals for the selected month
  const dailySeries = useMemo(() => {
    const [y, m] = selectedMonth.split('-').map(Number);
    const daysInMonth = y && m ? new Date(y, m, 0).getDate() : 30;
    const totals = Array.from({ length: daysInMonth }, (_, idx) => ({
      day: idx + 1,
      amount: 0,
    }));
    for (const exp of monthExpenses) {
      const dayNum = Number(exp.date.split('-')[2]);
      if (dayNum >= 1 && dayNum <= daysInMonth) {
        totals[dayNum - 1].amount += exp.amount;
      }
    }
    return totals;
  }, [monthExpenses, selectedMonth]);

  const maxDailyAmount = Math.max(100, ...dailySeries.map((d) => d.amount));

  const spendRatio = summary.totalPlanned > 0 ? summary.totalSpent / summary.totalPlanned : 0;
  const budgetStatus =
    spendRatio > 1
      ? { label: 'Over Budget', colorClass: 'text-red-700', Icon: AlertCircle }
      : spendRatio >= 0.85
        ? { label: 'Approaching Limit', colorClass: 'text-amber-700', Icon: AlertTriangle }
        : { label: 'On Track', colorClass: 'text-emerald-700', Icon: CheckCircle2 };

  const StatusIcon = budgetStatus.Icon;

  return (
    <div className="space-y-8">
      {/* Month Bar & Summary Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Financial Overview
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Monthly cash flow, daily spending pace, and goal progress for{' '}
            <span className="font-medium text-slate-900">{formatMonthLabel(selectedMonth)}</span>.
          </p>
        </div>

        <div className="flex items-center gap-2">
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
              {formatMonthLabel(selectedMonth)}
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
            onClick={onOpenQuickExpense}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" />
            Log Expense
          </button>
        </div>
      </div>

      {/* 4-Column KPI Strip (single hairline surface) */}
      <div className="grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Monthly Take-Home</p>
          <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-slate-900">
            {formatMoney(budget.income, currency)}
          </p>
          <p className="mt-1.5 text-xs text-slate-500">
            Planned: <span className="font-mono tabular-nums">{formatMoney(summary.totalPlanned, currency)}</span>
          </p>
        </div>

        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Month-to-Date Spent</p>
          <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-slate-900">
            {formatMoney(summary.totalSpent, currency)}
          </p>
          <div className={`mt-1.5 flex items-center gap-1.5 text-xs font-medium ${budgetStatus.colorClass}`}>
            <StatusIcon className="h-3.5 w-3.5" />
            <span>{budgetStatus.label}</span>
            <span className="text-slate-400">·</span>
            <span className="font-mono tabular-nums text-slate-600">
              {Math.round(spendRatio * 100)}% used
            </span>
          </div>
        </div>

        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Remaining Budget</p>
          <p
            className={`mt-2 font-mono text-2xl font-semibold tabular-nums ${
              summary.remainingBudget < 0 ? 'text-red-700' : 'text-slate-900'
            }`}
          >
            {formatMoney(summary.remainingBudget, currency)}
          </p>
          <p className="mt-1.5 text-xs text-slate-500">
            {monthExpenses.length} {monthExpenses.length === 1 ? 'transaction' : 'transactions'} logged
          </p>
        </div>

        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Savings Goals Funded</p>
          <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-slate-900">
            {formatMoney(totalGoalSaved, currency, true)}
          </p>
          <p className="mt-1.5 text-xs text-slate-500">
            Of {formatMoney(totalGoalTarget, currency, true)} target · {completedConceptCount}/{totalConcepts} concepts
          </p>
        </div>
      </div>

      {/* Main 2-Column Analytics Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Daily Spending Bar Chart */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900">
                Daily Expense Distribution
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Hover any day to inspect daily outflows across {formatMonthLabel(selectedMonth)}.
              </p>
            </div>
            {hoveredDay !== null && (
              <div className="text-right">
                <p className="text-xs text-slate-500">Day {hoveredDay}</p>
                <p className="font-mono text-sm font-semibold tabular-nums text-slate-900">
                  {formatMoney(dailySeries[hoveredDay - 1]?.amount || 0, currency)}
                </p>
              </div>
            )}
          </div>

          <div className="mt-6">
            <svg
              viewBox={`0 0 ${dailySeries.length * 18} 160`}
              className="h-44 w-full overflow-visible"
              role="img"
              aria-label="Daily expense bar chart"
            >
              {/* Horizontal baseline gridlines */}
              <line x1="0" y1="20" x2={dailySeries.length * 18} y2="20" stroke="#E2E8F0" strokeDasharray="3 3" />
              <line x1="0" y1="80" x2={dailySeries.length * 18} y2="80" stroke="#E2E8F0" strokeDasharray="3 3" />
              <line x1="0" y1="140" x2={dailySeries.length * 18} y2="140" stroke="#CBD5E1" />

              {dailySeries.map((d, index) => {
                const barHeight = d.amount > 0 ? Math.max(4, (d.amount / maxDailyAmount) * 116) : 2;
                const x = index * 18 + 3;
                const y = 140 - barHeight;
                const isHovered = hoveredDay === d.day;
                return (
                  <g
                    key={d.day}
                    onMouseEnter={() => setHoveredDay(d.day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={x}
                      y={y}
                      width="11"
                      height={barHeight}
                      rx="2"
                      fill={
                        d.amount === 0
                          ? '#E2E8F0'
                          : isHovered
                            ? '#0F766E'
                            : '#0D9488'
                      }
                    />
                    {(d.day === 1 || d.day % 5 === 0 || d.day === dailySeries.length) && (
                      <text
                        x={x + 5.5}
                        y="156"
                        textAnchor="middle"
                        className="fill-slate-400 font-mono text-[9px]"
                      >
                        {d.day}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* 50 / 30 / 20 Rule Alignment */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-slate-900">
                50 / 30 / 20 Alignment
              </h2>
              <button
                type="button"
                onClick={() => onNavigateTab('budget')}
                className="inline-flex items-center gap-1 text-xs font-medium text-teal-800 hover:underline underline-offset-4"
              >
                Adjust plan
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Share of take-home income spent vs. benchmark targets.
            </p>

            <div className="mt-6 space-y-5">
              {(['needs', 'wants', 'savings'] as const).map((bucket) => {
                const meta = BUCKET_LABELS[bucket];
                const stats = summary.buckets[bucket];
                const barWidth = Math.min(100, stats.spentPct);
                const overTarget = bucket !== 'savings' && stats.spentPct > meta.targetPct + 5;
                return (
                  <div key={bucket}>
                    <div className="flex items-baseline justify-between text-xs">
                      <span className="font-medium text-slate-800">
                        {meta.label}{' '}
                        <span className="text-slate-400">· Target {meta.targetPct}%</span>
                      </span>
                      <span className="font-mono tabular-nums text-slate-700">
                        {Math.round(stats.spentPct)}% ({formatMoney(stats.spent, currency)})
                      </span>
                    </div>
                    <div className="relative mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full transition-all ${
                          overTarget ? 'bg-amber-600' : 'bg-teal-700'
                        }`}
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-600">
            {summary.unallocatedIncome >= 0 ? (
              <span>
                Unallocated income buffer:{' '}
                <strong className="font-mono tabular-nums text-slate-900">
                  {formatMoney(summary.unallocatedIncome, currency)}
                </strong>
              </span>
            ) : (
              <span className="font-medium text-red-700">
                Planned category limits exceed income by{' '}
                <strong className="font-mono tabular-nums">
                  {formatMoney(Math.abs(summary.unallocatedIncome), currency)}
                </strong>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Split: Recent Expenses + Savings Goals */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Recent Daily Expenses */}
        <div className="rounded-xl border border-slate-200 bg-white lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Recent Expenses
            </h2>
            <button
              type="button"
              onClick={() => onNavigateTab('expenses')}
              className="inline-flex items-center gap-1 text-xs font-medium text-teal-800 hover:underline underline-offset-4"
            >
              View full ledger
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {monthExpenses.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm font-medium text-slate-800">
                No expenses recorded for {formatMonthLabel(selectedMonth)}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Log your first daily transaction to see category pacing in real time.
              </p>
              <button
                type="button"
                onClick={onOpenQuickExpense}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-medium text-white hover:bg-teal-800"
              >
                <Plus className="h-3.5 w-3.5" />
                Log First Expense
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                    <th className="px-6 py-3">Date</th>
                    <th className="px-4 py-3">Description</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-6 py-3 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {monthExpenses.slice(0, 6).map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="px-6 py-2.5 font-mono text-xs tabular-nums text-slate-500 whitespace-nowrap">
                        {item.date}
                      </td>
                      <td className="px-4 py-2.5 font-medium text-slate-900">
                        {item.description}
                      </td>
                      <td className="px-4 py-2.5 text-xs text-slate-600 whitespace-nowrap">
                        {CATEGORY_MAP[item.category]?.name || item.category}
                      </td>
                      <td className="px-6 py-2.5 text-right font-mono text-sm font-medium tabular-nums text-slate-900 whitespace-nowrap">
                        {formatMoney(item.amount, currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Active Savings Goals */}
        <div className="rounded-xl border border-slate-200 bg-white lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Savings Goals
            </h2>
            <button
              type="button"
              onClick={() => onNavigateTab('goals')}
              className="inline-flex items-center gap-1 text-xs font-medium text-teal-800 hover:underline underline-offset-4"
            >
              Manage goals
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {goals.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm font-medium text-slate-800">No savings goals added yet</p>
              <button
                type="button"
                onClick={() => onNavigateTab('goals')}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
              >
                Create Savings Goal
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {goals.slice(0, 4).map((goal) => {
                const metrics = calculateGoalMetrics(
                  goal.targetAmount,
                  goal.currentAmount,
                  goal.targetDate,
                  goal.apy
                );
                return (
                  <div key={goal.id} className="px-6 py-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="text-sm font-semibold text-slate-900 truncate">{goal.title}</p>
                      <span className="font-mono text-xs tabular-nums text-slate-700 shrink-0">
                        {Math.round(metrics.progressPct)}%
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-teal-700"
                        style={{ width: `${metrics.progressPct}%` }}
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                      <span className="font-mono tabular-nums">
                        {formatMoney(goal.currentAmount, currency, true)} /{' '}
                        {formatMoney(goal.targetAmount, currency, true)}
                      </span>
                      <span className="font-mono tabular-nums">
                        {metrics.isComplete
                          ? 'Target reached'
                          : `${formatMoney(metrics.requiredMonthly, currency)}/mo`}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Category Watchlist Bar */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900">
              Category Health Snapshot
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Categories ranked by utilization against your monthly limits.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('budget')}
            className="text-xs font-medium text-teal-800 hover:underline underline-offset-4"
          >
            Edit all limits
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-3">
          {CATEGORIES.slice(0, 6).map((cat) => {
            const limit = budget.limits[cat.id] || 0;
            const spent = summary.spentByCategory[cat.id] || 0;
            const pct = limit > 0 ? Math.min(100, (spent / limit) * 100) : spent > 0 ? 100 : 0;
            const over = spent > limit && limit > 0;
            return (
              <div key={cat.id}>
                <div className="flex items-baseline justify-between text-xs">
                  <span className="font-medium text-slate-800">{cat.name}</span>
                  <span
                    className={`font-mono tabular-nums ${
                      over ? 'font-semibold text-red-700' : 'text-slate-600'
                    }`}
                  >
                    {formatMoney(spent, currency)} / {formatMoney(limit, currency)}
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${over ? 'bg-red-600' : 'bg-teal-700'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
