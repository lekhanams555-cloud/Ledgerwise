import { ArrowRight, BookOpen, Calendar, PiggyBank, Receipt, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { PublicRoute } from '../types/finance';
import { LanguageSwitcher } from './LanguageSwitcher';
import { PWAInstallButton } from './PWAInstallButton';

interface PublicLandingProps {
  onNavigate: (route: PublicRoute) => void;
  onDemoLogin: () => void;
}

export function PublicLanding({ onNavigate, onDemoLogin }: PublicLandingProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [conceptImgFailed, setConceptImgFailed] = useState(false);
  const { t } = useLanguage();

  return (
    <div className="bg-slate-50 text-slate-900">
      {/* Hero Split */}
      <section className="mx-auto max-w-7xl px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-medium text-teal-800">{t.landing.kicker}</p>
                <LanguageSwitcher variant="segmented" />
              </div>
              <h1
                className="mt-4 font-display font-bold tracking-tight text-slate-900 text-balance"
                style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.35rem)', lineHeight: 1.12 }}
              >
                {t.landing.heroTitle}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
                {t.landing.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('register')}
                  className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  {t.landing.ctaPrimary}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onDemoLogin}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
                >
                  {t.landing.ctaDemo}
                </button>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500">
              <span>{t.landing.metaRule}</span>
              <span aria-hidden="true">·</span>
              <span>{t.landing.metaCsv}</span>
              <span aria-hidden="true">·</span>
              <span>{t.landing.metaLab}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[320px] overflow-hidden rounded-xl border border-slate-200 bg-slate-200">
              {!heroImgFailed ? (
                <img
                  src="/src/assets/images/hero_financial_desk_1796908175482.jpg"
                  alt="Clean pale oak desk with a linen-bound financial ledger and brass pen in morning daylight"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
                  <Calendar className="h-10 w-10 text-teal-700" />
                  <p className="mt-3 font-display text-lg font-semibold text-slate-800">
                    {t.landing.cap1Title}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Capability Strip */}
        <div
          id="planner-capabilities"
          className="mt-12 grid grid-cols-1 border border-slate-200 bg-white rounded-xl sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200"
        >
          <div className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">{t.landing.cap1Kicker}</span>
              <Calendar className="h-4 w-4 text-teal-700" />
            </div>
            <p className="mt-3 font-display text-lg font-semibold text-slate-900">
              {t.landing.cap1Title}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t.landing.cap1Desc}</p>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">{t.landing.cap2Kicker}</span>
              <Receipt className="h-4 w-4 text-teal-700" />
            </div>
            <p className="mt-3 font-display text-lg font-semibold text-slate-900">
              {t.landing.cap2Title}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t.landing.cap2Desc}</p>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">{t.landing.cap3Kicker}</span>
              <PiggyBank className="h-4 w-4 text-teal-700" />
            </div>
            <p className="mt-3 font-display text-lg font-semibold text-slate-900">
              {t.landing.cap3Title}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t.landing.cap3Desc}</p>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">{t.landing.cap4Kicker}</span>
              <BookOpen className="h-4 w-4 text-teal-700" />
            </div>
            <p className="mt-3 font-display text-lg font-semibold text-slate-900">
              {t.landing.cap4Title}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t.landing.cap4Desc}</p>
          </div>
        </div>
      </section>

      {/* Financial Literacy Feature Split */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!conceptImgFailed ? (
                <img
                  src="/src/assets/images/literacy_compound_curves_1796908175629.jpg"
                  alt="Rising stepped limestone blocks with brushed brass inlay representing steady financial compounding"
                  referrerPolicy="no-referrer"
                  onError={() => setConceptImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center p-8 text-center">
                  <BookOpen className="h-10 w-10 text-teal-700" />
                  <p className="mt-3 font-display text-lg font-semibold text-slate-800">
                    {t.landing.exploreLab}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-teal-800">{t.landing.litKicker}</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 text-balance">
              {t.landing.litTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">{t.landing.litDesc}</p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">{t.landing.litCard1Title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {t.landing.litCard1Desc}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">{t.landing.litCard2Title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {t.landing.litCard2Desc}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('concepts')}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                {t.landing.exploreLab}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="text-sm font-medium text-teal-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                {t.landing.signInSave}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy & Ownership Section */}
      <section className="border-t border-slate-200 bg-slate-50 py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-teal-700">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-slate-900">
                {t.landing.privacyTitle}
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-slate-600">{t.landing.privacyDesc}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <PWAInstallButton variant="outline" />
            <button
              type="button"
              onClick={() => onNavigate('register')}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0"
            >
              {t.nav.createAccount}
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs text-slate-500 sm:flex-row">
          <span>{t.landing.footerTagline}</span>
          <div className="flex flex-wrap items-center gap-6">
            <button type="button" onClick={() => onNavigate('concepts')} className="hover:text-slate-800">
              {t.landing.conceptLibrary}
            </button>
            <button type="button" onClick={() => onNavigate('login')} className="hover:text-slate-800">
              {t.nav.signIn}
            </button>
            <button type="button" onClick={() => onNavigate('register')} className="hover:text-slate-800">
              {t.nav.createAccount}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
