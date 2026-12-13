import { ArrowRight, BookOpen, Calendar, PiggyBank, Receipt, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { PublicRoute } from '../types/finance';
import { PWAInstallButton } from './PWAInstallButton';

interface PublicLandingProps {
  onNavigate: (route: PublicRoute) => void;
  onDemoLogin: () => void;
}

export function PublicLanding({ onNavigate, onDemoLogin }: PublicLandingProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [conceptImgFailed, setConceptImgFailed] = useState(false);

  return (
    <div className="bg-slate-50 text-slate-900">
      {/* Hero Split */}
      <section className="mx-auto max-w-7xl px-6 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-teal-800">
                Personal Finance &amp; Literacy Workspace
              </p>
              <h1
                className="mt-4 font-display font-bold tracking-tight text-slate-900 text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
              >
                Plan every month, track daily spending, and master how money grows.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
                Ledgerwise brings structured 50/30/20 monthly budgeting, daily expense logging,
                goal timelines, and interactive financial concept labs together in one calm,
                practical workspace.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('register')}
                  className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  Start Your Budget
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onDemoLogin}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
                >
                  Open Demo Workspace
                </button>
              </div>
            </div>

            <div className="mt-10 flex items-center gap-6 border-t border-slate-200 pt-6 text-xs text-slate-500">
              <span>50 / 30 / 20 Rule Engine</span>
              <span aria-hidden="true">·</span>
              <span>CSV Ledger Export</span>
              <span aria-hidden="true">·</span>
              <span>6 Interactive Concept Labs</span>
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
                    Monthly Ledger &amp; Goal Planner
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
              <span className="text-xs font-medium text-slate-500">01. Monthly Budget</span>
              <Calendar className="h-4 w-4 text-teal-700" />
            </div>
            <p className="mt-3 font-display text-lg font-semibold text-slate-900">
              50 / 30 / 20 Structure
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Set monthly category limits against take-home pay and spot overspending early.
            </p>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">02. Daily Expenses</span>
              <Receipt className="h-4 w-4 text-teal-700" />
            </div>
            <p className="mt-3 font-display text-lg font-semibold text-slate-900">
              Line-Item Ledger
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Record daily transactions by payment method, search history, and export CSVs anytime.
            </p>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">03. Savings Goals</span>
              <PiggyBank className="h-4 w-4 text-teal-700" />
            </div>
            <p className="mt-3 font-display text-lg font-semibold text-slate-900">
              Target Date Pacing
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Calculate required monthly deposits with APY compounding for emergencies or milestones.
            </p>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">04. Concept Lab</span>
              <BookOpen className="h-4 w-4 text-teal-700" />
            </div>
            <p className="mt-3 font-display text-lg font-semibold text-slate-900">
              Interactive Simulators
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Experiment with compound curves, debt avalanche vs. snowball, and real returns.
            </p>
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
                    Financial Literacy Lab
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-teal-800">Public Financial Literacy Curriculum</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Understand the mechanics behind every dollar decision.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Instead of dry textbook definitions, every concept in our library pairs a crisp
              formula with live interactive sliders and a 3-question check so you can test scenarios
              in real time.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Compound Interest &amp; Inflation</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Compare nominal balances against inflation-adjusted purchasing power over 30 years.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Avalanche vs. Snowball</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Simulate how extra monthly payments reduce total interest and months to debt freedom.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('concepts')}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                Explore Concept Lab
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="text-sm font-medium text-teal-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Sign in to save your progress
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
                Your ledger stays in your browser, with instant portability
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-slate-600">
                Create a personal local account or test immediately with our pre-loaded demo
                profile. Export transactions to CSV anytime.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <PWAInstallButton variant="outline" />
            <button
              type="button"
              onClick={() => onNavigate('register')}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0"
            >
              Create Account
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs text-slate-500 sm:flex-row">
          <span>Ledgerwise · Personal Financial Literacy &amp; Budget Planner</span>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => onNavigate('concepts')} className="hover:text-slate-800">
              Concept Library
            </button>
            <button type="button" onClick={() => onNavigate('login')} className="hover:text-slate-800">
              Sign In
            </button>
            <button type="button" onClick={() => onNavigate('register')} className="hover:text-slate-800">
              Create Account
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
