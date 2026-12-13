import { Download, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { CategoryId, CurrencyCode, ExpenseEntry, PaymentMethod } from '../types/finance';
import {
  CATEGORIES,
  formatMoney,
  formatMonthLabel,
  getMonthExpenses,
} from '../utils/financeMath';
import { exportExpensesToCsv } from '../utils/storage';

const PAYMENT_METHODS: PaymentMethod[] = [
  'Debit Card',
  'Credit Card',
  'Bank Transfer',
  'Cash',
  'UPI / Instant',
];

interface ExpenseTrackerProps {
  currency: CurrencyCode;
  selectedMonth: string;
  expenses: ExpenseEntry[];
  onAddExpense: (entry: Omit<ExpenseEntry, 'id'>) => void;
  onUpdateExpense: (entry: ExpenseEntry) => void;
  onDeleteExpense: (id: string) => void;
}

export function ExpenseTracker({
  currency,
  selectedMonth,
  expenses,
  onAddExpense,
  onUpdateExpense,
  onDeleteExpense,
}: ExpenseTrackerProps) {
  const { language, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | CategoryId>('all');
  const [showAllMonths, setShowAllMonths] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<CategoryId>('groceries');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Debit Card');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const baseList = useMemo(() => {
    if (showAllMonths) {
      return [...expenses].sort((a, b) => b.date.localeCompare(a.date));
    }
    return getMonthExpenses(expenses, selectedMonth);
  }, [expenses, selectedMonth, showAllMonths]);

  const filteredList = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return baseList.filter((item) => {
      const catOk = categoryFilter === 'all' || item.category === categoryFilter;
      const qOk =
        !q ||
        item.description.toLowerCase().includes(q) ||
        (item.note || '').toLowerCase().includes(q) ||
        (t.categories[item.category]?.name || '').toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [baseList, categoryFilter, searchTerm, t.categories]);

  const filteredTotal = filteredList.reduce((sum, item) => sum + item.amount, 0);

  const resetForm = () => {
    setEditingId(null);
    setDescription('');
    setAmount('');
    setNote('');
    setFormError(null);
  };

  const startEdit = (entry: ExpenseEntry) => {
    setEditingId(entry.id);
    setDate(entry.date);
    setDescription(entry.description);
    setAmount(String(entry.amount));
    setCategory(entry.category);
    setPaymentMethod(entry.paymentMethod);
    setNote(entry.note || '');
    setFormError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const num = Number(amount);
    if (!description.trim()) {
      setFormError(t.expenses.errDesc);
      return;
    }
    if (!Number.isFinite(num) || num <= 0) {
      setFormError(t.expenses.errAmt);
      return;
    }
    if (!date) {
      setFormError(t.expenses.errDate);
      return;
    }

    if (editingId) {
      onUpdateExpense({
        id: editingId,
        date,
        description: description.trim(),
        amount: Math.round(num * 100) / 100,
        category,
        paymentMethod,
        note: note.trim() || undefined,
      });
    } else {
      onAddExpense({
        date,
        description: description.trim(),
        amount: Math.round(num * 100) / 100,
        category,
        paymentMethod,
        note: note.trim() || undefined,
      });
    }
    resetForm();
  };

  const monthLabel = formatMonthLabel(selectedMonth, language);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            {t.expenses.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.expenses.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() =>
            exportExpensesToCsv(
              filteredList,
              showAllMonths ? 'all-months' : formatMonthLabel(selectedMonth, 'en')
            )
          }
          disabled={filteredList.length === 0}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 disabled:opacity-50 whitespace-nowrap shrink-0"
        >
          <Download className="h-4 w-4" />
          {t.expenses.downloadCsv}
        </button>
      </div>

      {/* Entry Form Panel */}
      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-200 bg-white p-6"
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="font-display text-base font-semibold text-slate-900">
            {editingId ? t.expenses.editTitle : t.expenses.addTitle}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900"
            >
              <X className="h-3.5 w-3.5" />
              {t.expenses.cancelEdit}
            </button>
          )}
        </div>

        {formError && (
          <p role="alert" className="mt-3 text-xs font-medium text-red-700">
            {formError}
          </p>
        )}

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          <div>
            <label htmlFor="exp-date" className="block text-xs font-medium text-slate-600">
              {t.expenses.date}
            </label>
            <input
              id="exp-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="exp-desc" className="block text-xs font-medium text-slate-600">
              {t.expenses.merchantDesc}
            </label>
            <input
              id="exp-desc"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.expenses.merchantPlaceholder}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="exp-cat" className="block text-xs font-medium text-slate-600">
              {t.expenses.category}
            </label>
            <select
              id="exp-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value as CategoryId)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {t.categories[c.id].name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="exp-method" className="block text-xs font-medium text-slate-600">
              {t.expenses.paymentMethod}
            </label>
            <select
              id="exp-method"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            >
              {PAYMENT_METHODS.map((pm) => (
                <option key={pm} value={pm}>
                  {pm}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="exp-amt" className="block text-xs font-medium text-slate-600">
              {t.expenses.amount} ({currency})
            </label>
            <input
              id="exp-amt"
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor="exp-note" className="block text-xs font-medium text-slate-600">
              {t.expenses.optionalNote}
            </label>
            <input
              id="exp-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t.expenses.notePlaceholder}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" />
            {editingId ? t.expenses.saveChanges : t.expenses.addExpense}
          </button>
        </div>
      </form>

      {/* Filter Toolbar & Ledger Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 px-6 py-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t.expenses.searchPlaceholder}
                aria-label={t.expenses.searchPlaceholder}
                className="w-60 rounded-lg border border-slate-300 bg-white py-1.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
              />
            </div>

            <select
              aria-label={t.expenses.category}
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as 'all' | CategoryId)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 focus:border-teal-700 focus:outline-none"
            >
              <option value="all">{t.expenses.allCategories}</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {t.categories[c.id].name}
                </option>
              ))}
            </select>

            <div className="inline-flex items-center rounded-lg bg-slate-100 p-1 text-xs font-medium">
              <button
                type="button"
                onClick={() => setShowAllMonths(false)}
                className={`rounded-md px-3 py-1 transition-colors whitespace-nowrap ${
                  !showAllMonths ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {monthLabel}
              </button>
              <button
                type="button"
                onClick={() => setShowAllMonths(true)}
                className={`rounded-md px-3 py-1 transition-colors whitespace-nowrap ${
                  showAllMonths ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.expenses.allHistory}
              </button>
            </div>
          </div>

          <div className="text-sm text-slate-600">
            {t.expenses.showing}{' '}
            <span className="font-mono font-medium tabular-nums">{filteredList.length}</span>{' '}
            {t.expenses.entries} · {t.expenses.total}{' '}
            <span className="font-mono font-semibold tabular-nums text-slate-900">
              {formatMoney(filteredTotal, currency)}
            </span>
          </div>
        </div>

        {filteredList.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm font-medium text-slate-800">
              {baseList.length === 0 ? t.expenses.emptyMonth : t.expenses.emptyFilter}
            </p>
            <p className="mt-1 text-xs text-slate-500">{t.expenses.emptyHint}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                  <th className="px-6 py-3">{t.expenses.date}</th>
                  <th className="px-4 py-3">{t.overview.description}</th>
                  <th className="px-4 py-3">{t.expenses.category}</th>
                  <th className="px-4 py-3">{t.expenses.colMethod}</th>
                  <th className="px-4 py-3 text-right">{t.expenses.amount}</th>
                  <th className="px-6 py-3 text-right">{t.expenses.colActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredList.map((entry) => (
                  <tr key={entry.id} className="hover:bg-slate-50/80">
                    <td className="px-6 py-2.5 font-mono text-xs tabular-nums text-slate-500 whitespace-nowrap">
                      {entry.date}
                    </td>
                    <td className="px-4 py-2.5">
                      <p className="font-medium text-slate-900">{entry.description}</p>
                      {entry.note && <p className="text-xs text-slate-500">{entry.note}</p>}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-slate-600 whitespace-nowrap">
                      {t.categories[entry.category]?.name || entry.category}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-slate-500 whitespace-nowrap">
                      {entry.paymentMethod}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-sm font-semibold tabular-nums text-slate-900 whitespace-nowrap">
                      {formatMoney(entry.amount, currency)}
                    </td>
                    <td className="px-6 py-2.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          aria-label={`Edit ${entry.description}`}
                          onClick={() => startEdit(entry)}
                          className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${entry.description}`}
                          onClick={() => onDeleteExpense(entry.id)}
                          className="rounded p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
