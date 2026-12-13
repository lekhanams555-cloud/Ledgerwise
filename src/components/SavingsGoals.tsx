import { CheckCircle2, Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { CurrencyCode, GoalCategory, SavingsGoal } from '../types/finance';
import { calculateGoalMetrics, formatMoney } from '../utils/financeMath';

const GOAL_CATEGORIES: GoalCategory[] = ['Emergency', 'Milestone', 'Debt Payoff', 'Education'];

interface SavingsGoalsProps {
  currency: CurrencyCode;
  goals: SavingsGoal[];
  onAddGoal: (goal: Omit<SavingsGoal, 'id'>) => void;
  onContributeGoal: (goalId: string, amount: number, recordExpense: boolean) => void;
  onDeleteGoal: (goalId: string) => void;
}

export function SavingsGoals({
  currency,
  goals,
  onAddGoal,
  onContributeGoal,
  onDeleteGoal,
}: SavingsGoalsProps) {
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GoalCategory>('Milestone');
  const [targetAmount, setTargetAmount] = useState('5000');
  const [currentAmount, setCurrentAmount] = useState('500');
  const [targetDate, setTargetDate] = useState(() => {
    const d = new Date();
    d.setFullYear(d.getFullYear() + 1);
    return d.toISOString().slice(0, 10);
  });
  const [apy, setApy] = useState('4.2');
  const [formError, setFormError] = useState<string | null>(null);

  const [activeDepositId, setActiveDepositId] = useState<string | null>(null);
  const [depositValue, setDepositValue] = useState('150');
  const [recordAsExpense, setRecordAsExpense] = useState(true);

  const totalSaved = goals.reduce((s, g) => s + g.currentAmount, 0);
  const totalTarget = goals.reduce((s, g) => s + g.targetAmount, 0);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const tAmt = Number(targetAmount);
    const cAmt = Number(currentAmount) || 0;
    const rate = Number(apy) || 0;
    if (!title.trim()) {
      setFormError('Give your savings goal a clear name.');
      return;
    }
    if (!Number.isFinite(tAmt) || tAmt <= 0) {
      setFormError('Target amount must be greater than zero.');
      return;
    }
    if (!targetDate) {
      setFormError('Select a target completion date.');
      return;
    }
    onAddGoal({
      title: title.trim(),
      category,
      targetAmount: tAmt,
      currentAmount: Math.max(0, cAmt),
      targetDate,
      apy: Math.max(0, rate),
    });
    setTitle('');
    setShowCreate(false);
  };

  const handleDepositSubmit = (goalId: string) => {
    const val = Number(depositValue);
    if (!Number.isFinite(val) || val <= 0) return;
    onContributeGoal(goalId, val, recordAsExpense);
    setActiveDepositId(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Savings Goals Planner
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Set target milestones, factor in high-yield APY, and log incremental deposits.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreate((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0"
        >
          <Plus className="h-4 w-4" />
          {showCreate ? 'Close Form' : 'New Savings Goal'}
        </button>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Active Goals</p>
          <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-slate-900">
            {goals.length}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Total Saved Across Goals</p>
          <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-slate-900">
            {formatMoney(totalSaved, currency)}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Combined Target</p>
          <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-slate-900">
            {formatMoney(totalTarget, currency)}
          </p>
        </div>
      </div>

      {/* Create Goal Form */}
      {showCreate && (
        <form onSubmit={handleCreate} className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-base font-semibold text-slate-900">
            Create a New Savings Goal
          </h2>
          {formError && (
            <p role="alert" className="mt-2 text-xs font-medium text-red-700">
              {formError}
            </p>
          )}

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            <div className="lg:col-span-2">
              <label htmlFor="goal-title" className="block text-xs font-medium text-slate-600">
                Goal Name
              </label>
              <input
                id="goal-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., 6-Month Emergency Reserve"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="goal-cat" className="block text-xs font-medium text-slate-600">
                Type
              </label>
              <select
                id="goal-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as GoalCategory)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
              >
                {GOAL_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="goal-target" className="block text-xs font-medium text-slate-600">
                Target ({currency})
              </label>
              <input
                id="goal-target"
                type="number"
                min="1"
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-teal-700 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="goal-current" className="block text-xs font-medium text-slate-600">
                Starting Saved
              </label>
              <input
                id="goal-current"
                type="number"
                min="0"
                value={currentAmount}
                onChange={(e) => setCurrentAmount(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-teal-700 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="goal-date" className="block text-xs font-medium text-slate-600">
                Target Date
              </label>
              <input
                id="goal-date"
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div className="w-40">
              <label htmlFor="goal-apy" className="block text-xs font-medium text-slate-600">
                Expected APY (%)
              </label>
              <input
                id="goal-apy"
                type="number"
                min="0"
                max="20"
                step="0.1"
                value={apy}
                onChange={(e) => setApy(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-teal-700 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-800"
            >
              Save Goal
            </button>
          </div>
        </form>
      )}

      {/* Goals Grid */}
      {goals.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
          <p className="text-sm font-medium text-slate-900">No savings goals configured</p>
          <p className="mt-1 text-xs text-slate-500">
            Create an emergency fund, milestone savings target, or debt payoff plan to calculate
            your monthly pace.
          </p>
          <button
            type="button"
            onClick={() => setShowCreate(true)}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-medium text-white hover:bg-teal-800"
          >
            <Plus className="h-3.5 w-3.5" />
            Create First Goal
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {goals.map((goal) => {
            const metrics = calculateGoalMetrics(
              goal.targetAmount,
              goal.currentAmount,
              goal.targetDate,
              goal.apy
            );
            const isDepositing = activeDepositId === goal.id;

            return (
              <div
                key={goal.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        {goal.category} · Target {goal.targetDate} · {goal.apy}% APY
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-slate-900">
                        {goal.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      aria-label={`Delete ${goal.title}`}
                      onClick={() => onDeleteGoal(goal.id)}
                      className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-5 flex items-baseline justify-between">
                    <span className="font-mono text-xl font-semibold tabular-nums text-slate-900">
                      {formatMoney(goal.currentAmount, currency)}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-slate-500">
                      of {formatMoney(goal.targetAmount, currency)} ({Math.round(metrics.progressPct)}%)
                    </span>
                  </div>

                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-teal-700 transition-all"
                      style={{ width: `${metrics.progressPct}%` }}
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs text-slate-600">
                    {metrics.isComplete ? (
                      <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Goal reached
                      </span>
                    ) : (
                      <span>
                        Required pace:{' '}
                        <strong className="font-mono tabular-nums text-slate-900">
                          {formatMoney(metrics.requiredMonthly, currency)}/mo
                        </strong>{' '}
                        for {metrics.monthsRemaining} mo
                      </span>
                    )}
                    <span className="font-mono tabular-nums">
                      {formatMoney(metrics.remaining, currency)} left
                    </span>
                  </div>
                </div>

                {/* Deposit Controls */}
                <div className="mt-6 border-t border-slate-100 pt-4">
                  {isDepositing ? (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="number"
                          min="1"
                          step="10"
                          aria-label="Deposit amount"
                          value={depositValue}
                          onChange={(e) => setDepositValue(e.target.value)}
                          className="w-28 rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-sm tabular-nums text-slate-900 focus:border-teal-700 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleDepositSubmit(goal.id)}
                          className="rounded-lg bg-teal-700 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-teal-800"
                        >
                          Confirm Deposit
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveDepositId(null)}
                          className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
                        >
                          Cancel
                        </button>
                      </div>
                      <label className="flex items-center gap-2 text-xs text-slate-600">
                        <input
                          type="checkbox"
                          checked={recordAsExpense}
                          onChange={(e) => setRecordAsExpense(e.target.checked)}
                          className="rounded border-slate-300 text-teal-700 focus:ring-teal-700"
                        />
                        Also record in monthly Savings / Debt ledger
                      </label>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {[50, 100, 250].map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => onContributeGoal(goal.id, preset, false)}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs tabular-nums text-slate-700 hover:bg-slate-100"
                          >
                            +{formatMoney(preset, currency)}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveDepositId(goal.id)}
                        className="text-xs font-medium text-teal-800 hover:underline underline-offset-4"
                      >
                        Custom deposit
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
