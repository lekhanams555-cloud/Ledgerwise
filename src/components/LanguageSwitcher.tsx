import { Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGE_OPTIONS, LanguageCode } from '../i18n/translations';

interface LanguageSwitcherProps {
  variant?: 'segmented' | 'select';
  className?: string;
}

export function LanguageSwitcher({ variant = 'segmented', className = '' }: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage();

  if (variant === 'select') {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <Globe className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
        <label htmlFor="language-select" className="sr-only">
          {t.nav.language}
        </label>
        <select
          id="language-select"
          value={language}
          onChange={(e) => setLanguage(e.target.value as LanguageCode)}
          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-teal-700 focus:outline-none"
        >
          {LANGUAGE_OPTIONS.map((opt) => (
            <option key={opt.code} value={opt.code}>
              {opt.nativeLabel} ({opt.label})
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={`inline-flex items-center rounded-lg bg-slate-100 p-1 ${className}`}
    >
      {LANGUAGE_OPTIONS.map((opt) => {
        const active = language === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLanguage(opt.code)}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              active
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {opt.nativeLabel}
          </button>
        );
      })}
    </div>
  );
}
