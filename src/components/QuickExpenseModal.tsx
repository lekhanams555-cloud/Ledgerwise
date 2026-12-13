import { X } from 'lucide-react';
import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { CategoryId, CurrencyCode, ExpenseEntry, PaymentMethod } from '../types/finance';
import { CATEGORIES } from '../utils/financeMath';

const PAYMENT_METHODS: PaymentMethod[] = [
  'Debit Card',
  'Credit Card',
  'Bank Transfer',
  'Cash',
  'UPI / Instant',
];

interface QuickExpenseModalProps {
  currency: CurrencyCode;
  defaultMonth: string;
  onClose: () => void;
  onSave: (entry: Omit<ExpenseEntry, 'id'>) => void;
}

export function QuickExpenseModal({
  currency,
  defaultMonth,
  onClose,
  onSave,
}: QuickExpenseModalProps) {
  const { t } = useLanguage();
  const today = new Date().toISOString().slice(0, 10);
  const initialDate = today.startsWith(defaultMonth) ? today : `${defaultMonth}-01`;

  const [date, setDate] = useState(initialDate);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<CategoryId>('groceries');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Debit Card');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(amount);
    if (!description.trim()) {
      setError(t.expenses.errDesc);
      return;
    }
    if (!Number.isFinite(num) || num <= 0) {
      setError(t.expenses.errAmt);
      return;
    }
    onSave({
      date,
      description: description.trim(),
      amount: Math.round(num * 100) / 100,
      category,
      paymentMethod,
      note: note.trim() || undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-expense-title"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 id="quick-expense-title" className="font-display text-lg font-bold text-slate-900">
            {t.modal.logDailyExpense}
          </h2>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {error && (
          <p role="alert" className="mt-3 text-xs font-medium text-red-700">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="qe-date" className="block text-xs font-medium text-slate-600">
                {t.expenses.date}
              </label>
              <input
                id="qe-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="qe-amt" className="block text-xs font-medium text-slate-600">
                {t.expenses.amount} ({currency})
              </label>
              <input
                id="qe-amt"
                type="number"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-teal-700 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="qe-desc" className="block text-xs font-medium text-slate-600">
              {t.expenses.merchantDesc}
            </label>
            <input
              id="qe-desc"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.expenses.merchantPlaceholder}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="qe-cat" className="block text-xs font-medium text-slate-600">
                {t.expenses.category}
              </label>
              <select
                id="qe-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryId)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {t.categories[c.id].name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="qe-method" className="block text-xs font-medium text-slate-600">
                {t.expenses.paymentMethod}
              </label>
              <select
                id="qe-method"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
              >
                {PAYMENT_METHODS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="qe-note" className="block text-xs font-medium text-slate-600">
              {t.modal.noteOpt}
            </label>
            <input
              id="qe-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t.modal.notePlaceholder}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              {t.modal.cancel}
            </button>
            <button
              type="submit"
              className="rounded-lg bg-teal-700 px-5 py-2 text-sm font-medium text-white hover:bg-teal-800"
            >
              {t.modal.saveExpense}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
