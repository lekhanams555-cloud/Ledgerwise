import { CheckCircle2, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { getLocalizedConcepts } from '../data/literacyCurriculum';
import { useLanguage } from '../i18n/LanguageContext';
import { CurrencyCode, LiteracyProgress } from '../types/finance';
import {
  DebtItem,
  formatMoney,
  simulateCompoundGrowth,
  simulateDebtPayoff,
} from '../utils/financeMath';
import { LanguageSwitcher } from './LanguageSwitcher';

interface FinancialLiteracyLabProps {
  currency: CurrencyCode;
  progress: LiteracyProgress;
  userMonthlyIncome?: number;
  onCompleteQuiz: (conceptId: string, score: number) => void;
  isPublicView?: boolean;
  onPromptSignUp?: () => void;
}

const SAMPLE_DEBTS: DebtItem[] = [
  { id: 'd1', name: 'Credit Card', balance: 3400, apr: 22.9, minPayment: 95 },
  { id: 'd2', name: 'Auto Loan', balance: 7200, apr: 6.4, minPayment: 210 },
  { id: 'd3', name: 'Store Financing', balance: 1100, apr: 14.5, minPayment: 45 },
];

export function FinancialLiteracyLab({
  currency,
  progress,
  userMonthlyIncome,
  onCompleteQuiz,
  isPublicView = false,
  onPromptSignUp,
}: FinancialLiteracyLabProps) {
  const { language, t } = useLanguage();
  const concepts = useMemo(() => getLocalizedConcepts(language), [language]);

  const [selectedId, setSelectedId] = useState(concepts[0].id);
  const activeConcept = concepts.find((c) => c.id === selectedId) || concepts[0];

  // 1. Compound Interest state
  const [ciInitial, setCiInitial] = useState(2500);
  const [ciMonthly, setCiMonthly] = useState(300);
  const [ciRate, setCiRate] = useState(7);
  const [ciYears, setCiYears] = useState(20);

  // 2. 50/30/20 state
  const [ruleIncome, setRuleIncome] = useState(userMonthlyIncome || 4800);
  const [needsPct, setNeedsPct] = useState(50);
  const [wantsPct, setWantsPct] = useState(30);

  // 3. Emergency Fund state
  const [efMonthlyBurn, setEfMonthlyBurn] = useState(2600);
  const [efTargetMonths, setEfTargetMonths] = useState(6);
  const [efSaved, setEfSaved] = useState(7800);

  // 4. Debt Payoff state
  const [debtExtra, setDebtExtra] = useState(250);

  // 5. Inflation state
  const [infAmount, setInfAmount] = useState(10000);
  const [infRate, setInfRate] = useState(3.2);
  const [infNominalYield, setInfNominalYield] = useState(1.5);
  const [infYears, setInfYears] = useState(15);

  // 6. Credit APR state
  const [crBalance, setCrBalance] = useState(3500);
  const [crApr, setCrApr] = useState(22);
  const [crPayment, setCrPayment] = useState(140);

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submittedQuizIds, setSubmittedQuizIds] = useState<Record<string, boolean>>({});

  const compoundPoints = useMemo(
    () => simulateCompoundGrowth(ciInitial, ciMonthly, ciRate, ciYears),
    [ciInitial, ciMonthly, ciRate, ciYears]
  );
  const lastCompound = compoundPoints[compoundPoints.length - 1];

  const avalancheSummary = useMemo(
    () => simulateDebtPayoff(SAMPLE_DEBTS, debtExtra, 'avalanche'),
    [debtExtra]
  );
  const snowballSummary = useMemo(
    () => simulateDebtPayoff(SAMPLE_DEBTS, debtExtra, 'snowball'),
    [debtExtra]
  );

  const inflationSeries = useMemo(() => {
    const rows = [];
    for (let y = 0; y <= infYears; y++) {
      const nominal = infAmount * Math.pow(1 + infNominalYield / 100, y);
      const real = nominal / Math.pow(1 + infRate / 100, y);
      rows.push({ year: y, nominal: Math.round(nominal), real: Math.round(real) });
    }
    return rows;
  }, [infAmount, infNominalYield, infRate, infYears]);
  const lastInf = inflationSeries[inflationSeries.length - 1];

  const creditSim = useMemo(() => {
    const monthlyRate = crApr / 100 / 12;
    const minMonthly = Math.max(25, Math.round(crBalance * 0.025));

    const simulateSingle = (payment: number) => {
      let bal = crBalance;
      let months = 0;
      let interestPaid = 0;
      while (bal > 0.01 && months < 360) {
        const interest = bal * monthlyRate;
        if (payment <= interest) {
          return { months: 360, interestPaid: Infinity, stalls: true };
        }
        interestPaid += interest;
        bal = bal + interest - payment;
        months++;
      }
      return { months, interestPaid: Math.round(interestPaid), stalls: false };
    };

    return {
      minPayment: minMonthly,
      minimumRun: simulateSingle(minMonthly),
      chosenRun: simulateSingle(crPayment),
    };
  }, [crBalance, crApr, crPayment]);

  const savingsPct = Math.max(0, 100 - needsPct - wantsPct);

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleGradeQuiz = () => {
    let score = 0;
    for (const q of activeConcept.quiz) {
      if (answers[q.id] === q.correctIndex) score++;
    }
    setSubmittedQuizIds((prev) => ({ ...prev, [activeConcept.id]: true }));
    onCompleteQuiz(activeConcept.id, score);
  };

  const handleResetQuiz = () => {
    const nextAnswers = { ...answers };
    for (const q of activeConcept.quiz) {
      delete nextAnswers[q.id];
    }
    setAnswers(nextAnswers);
    setSubmittedQuizIds((prev) => ({ ...prev, [activeConcept.id]: false }));
  };

  const isQuizSubmitted = Boolean(submittedQuizIds[activeConcept.id]);
  const allAnswered = activeConcept.quiz.every((q) => answers[q.id] !== undefined);
  const completedCount = progress.completedConceptIds.length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            {t.literacy.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.literacy.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          {isPublicView && <LanguageSwitcher variant="segmented" />}
          <span className="font-mono text-xs tabular-nums text-slate-600">
            {t.literacy.completed} <strong className="text-slate-900">{completedCount}</strong> /{' '}
            {concepts.length}
          </span>
          {isPublicView && onPromptSignUp && (
            <button
              type="button"
              onClick={onPromptSignUp}
              className="rounded-lg bg-teal-700 px-4 py-2 text-xs font-medium text-white hover:bg-teal-800 whitespace-nowrap"
            >
              {t.literacy.saveProgressBtn}
            </button>
          )}
        </div>
      </div>

      {/* Main Split: Concept List + Interactive Stage */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <aside className="rounded-xl border border-slate-200 bg-white lg:col-span-4">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="font-display text-sm font-semibold text-slate-900">
              {t.literacy.curriculumModules}
            </h2>
          </div>
          <div className="divide-y divide-slate-100">
            {concepts.map((concept) => {
              const isSelected = concept.id === activeConcept.id;
              const isDone = progress.completedConceptIds.includes(concept.id);
              const bestScore = progress.quizScores[concept.id];
              return (
                <button
                  key={concept.id}
                  type="button"
                  onClick={() => setSelectedId(concept.id)}
                  className={`flex w-full items-start justify-between gap-3 px-5 py-4 text-left transition-colors ${
                    isSelected ? 'bg-teal-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {concept.orderLabel} · {concept.readTime}
                    </p>
                    <p
                      className={`mt-1 text-sm font-semibold ${
                        isSelected ? 'text-teal-900' : 'text-slate-900'
                      }`}
                    >
                      {concept.title}
                    </p>
                  </div>

                  {isDone && (
                    <span
                      className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-emerald-700 shrink-0"
                      title={`Best quiz score: ${bestScore ?? 3}/3`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Concept Stage */}
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <p className="text-xs font-medium text-teal-800">
              {activeConcept.orderLabel} · {activeConcept.readTime}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900">
              {activeConcept.title}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">{activeConcept.subtitle}</p>

            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
              <p className="text-xs font-medium text-slate-500">{t.literacy.coreRelationship}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-slate-900">
                {activeConcept.formula}
              </p>
            </div>

            <div className="mt-5 space-y-3 text-sm leading-relaxed text-slate-700">
              {activeConcept.explanation.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <p className="mt-4 border-t border-slate-100 pt-4 text-xs font-medium text-slate-800">
              {t.literacy.keyTakeaway}{' '}
              <span className="font-normal text-slate-600">{activeConcept.keyTakeaway}</span>
            </p>
          </div>

          {/* Interactive Simulator Sandbox */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="border-b border-slate-200 pb-3">
              <h3 className="font-display text-base font-semibold text-slate-900">
                {t.literacy.simulatorTitle}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">{t.literacy.simulatorSub}</p>
            </div>

            {/* 1. Compound Interest */}
            {activeConcept.simulatorType === 'compound' && (
              <div className="mt-5 space-y-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="ci-init" className="font-medium text-slate-700">
                        {t.literacy.initialDeposit}
                      </label>
                      <span className="font-mono tabular-nums text-slate-900">
                        {formatMoney(ciInitial, currency)}
                      </span>
                    </div>
                    <input
                      id="ci-init"
                      type="range"
                      min="0"
                      max="25000"
                      step="500"
                      value={ciInitial}
                      onChange={(e) => setCiInitial(Number(e.target.value))}
                      className="mt-2 w-full accent-teal-700"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="ci-mo" className="font-medium text-slate-700">
                        {t.literacy.monthlyContribution}
                      </label>
                      <span className="font-mono tabular-nums text-slate-900">
                        {formatMoney(ciMonthly, currency)}/{t.goals.mo}
                      </span>
                    </div>
                    <input
                      id="ci-mo"
                      type="range"
                      min="50"
                      max="2500"
                      step="50"
                      value={ciMonthly}
                      onChange={(e) => setCiMonthly(Number(e.target.value))}
                      className="mt-2 w-full accent-teal-700"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="ci-rate" className="font-medium text-slate-700">
                        {t.literacy.annualReturnRate}
                      </label>
                      <span className="font-mono tabular-nums text-slate-900">{ciRate}% APY</span>
                    </div>
                    <input
                      id="ci-rate"
                      type="range"
                      min="1"
                      max="12"
                      step="0.5"
                      value={ciRate}
                      onChange={(e) => setCiRate(Number(e.target.value))}
                      className="mt-2 w-full accent-teal-700"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="ci-years" className="font-medium text-slate-700">
                        {t.literacy.timeHorizon}
                      </label>
                      <span className="font-mono tabular-nums text-slate-900">
                        {ciYears} {t.literacy.years}
                      </span>
                    </div>
                    <input
                      id="ci-years"
                      type="range"
                      min="3"
                      max="40"
                      step="1"
                      value={ciYears}
                      onChange={(e) => setCiYears(Number(e.target.value))}
                      className="mt-2 w-full accent-teal-700"
                    />
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <svg viewBox="0 0 600 180" className="h-44 w-full" role="img" aria-label={t.literacy.simulatorTitle}>
                    <line x1="30" y1="150" x2="585" y2="150" stroke="#CBD5E1" />
                    <line x1="30" y1="20" x2="30" y2="150" stroke="#CBD5E1" />
                    {(() => {
                      const maxVal = Math.max(1000, lastCompound.total);
                      const toX = (yr: number) => 30 + (yr / ciYears) * 550;
                      const toY = (val: number) => 150 - (val / maxVal) * 125;
                      const totalPath = compoundPoints
                        .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(p.year)} ${toY(p.total)}`)
                        .join(' ');
                      const principalPath = compoundPoints
                        .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(p.year)} ${toY(p.principal)}`)
                        .join(' ');
                      return (
                        <>
                          <path d={principalPath} fill="none" stroke="#64748B" strokeWidth="2" strokeDasharray="4 4" />
                          <path d={totalPath} fill="none" stroke="#0F766E" strokeWidth="3" />
                        </>
                      );
                    })()}
                  </svg>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-3 text-xs">
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="font-medium text-teal-800">{t.literacy.solidLine}</span>
                      <span className="font-medium text-slate-600">{t.literacy.dashedLine}</span>
                    </div>
                    <span className="font-mono text-slate-500">
                      0 → {ciYears} {t.literacy.years}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 divide-y divide-slate-200 rounded-lg border border-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  <div className="p-4">
                    <p className="text-xs text-slate-500">{t.literacy.projectedBalance}</p>
                    <p className="mt-1 font-mono text-lg font-bold tabular-nums text-teal-800">
                      {formatMoney(lastCompound.total, currency)}
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-slate-500">{t.literacy.totalPrincipal}</p>
                    <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900">
                      {formatMoney(lastCompound.principal, currency)}
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-slate-500">{t.literacy.interestEarned}</p>
                    <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-emerald-700">
                      {formatMoney(lastCompound.interest, currency)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 2. 50 / 30 / 20 Simulator */}
            {activeConcept.simulatorType === 'rule503020' && (
              <div className="mt-5 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="r-inc" className="font-medium text-slate-700">
                        {t.literacy.monthlyNetPay}
                      </label>
                      <span className="font-mono tabular-nums text-slate-900">
                        {formatMoney(ruleIncome, currency)}
                      </span>
                    </div>
                    <input
                      id="r-inc"
                      type="range"
                      min="1000"
                      max="15000"
                      step="100"
                      value={ruleIncome}
                      onChange={(e) => setRuleIncome(Number(e.target.value))}
                      className="mt-2 w-full accent-teal-700"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="r-needs" className="font-medium text-slate-700">
                        {t.literacy.needsShare}
                      </label>
                      <span className="font-mono tabular-nums text-slate-900">{needsPct}%</span>
                    </div>
                    <input
                      id="r-needs"
                      type="range"
                      min="25"
                      max="75"
                      step="5"
                      value={needsPct}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setNeedsPct(val);
                        if (val + wantsPct > 100) setWantsPct(Math.max(0, 100 - val));
                      }}
                      className="mt-2 w-full accent-teal-700"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="r-wants" className="font-medium text-slate-700">
                        {t.literacy.wantsShare}
                      </label>
                      <span className="font-mono tabular-nums text-slate-900">{wantsPct}%</span>
                    </div>
                    <input
                      id="r-wants"
                      type="range"
                      min="5"
                      max={Math.max(5, 100 - needsPct)}
                      step="5"
                      value={wantsPct}
                      onChange={(e) => setWantsPct(Number(e.target.value))}
                      className="mt-2 w-full accent-teal-700"
                    />
                  </div>
                </div>

                <div className="h-4 w-full overflow-hidden rounded-full bg-slate-100 flex">
                  <div className="bg-slate-800 h-full transition-all" style={{ width: `${needsPct}%` }} />
                  <div className="bg-amber-500 h-full transition-all" style={{ width: `${wantsPct}%` }} />
                  <div className="bg-teal-700 h-full transition-all" style={{ width: `${savingsPct}%` }} />
                </div>

                <div className="grid grid-cols-1 divide-y divide-slate-200 rounded-lg border border-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  <div className="p-4">
                    <p className="text-xs text-slate-500">
                      {t.buckets.needs} ({needsPct}%)
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900">
                      {formatMoney((ruleIncome * needsPct) / 100, currency)}
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-slate-500">
                      {t.buckets.wants} ({wantsPct}%)
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900">
                      {formatMoney((ruleIncome * wantsPct) / 100, currency)}
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-slate-500">
                      {t.buckets.savings} ({savingsPct}%)
                    </p>
                    <p
                      className={`mt-1 font-mono text-lg font-semibold tabular-nums ${
                        savingsPct < 15 ? 'text-amber-700' : 'text-teal-800'
                      }`}
                    >
                      {formatMoney((ruleIncome * savingsPct) / 100, currency)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 3. Emergency Runway Simulator */}
            {activeConcept.simulatorType === 'emergency' && (
              <div className="mt-5 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="ef-burn" className="font-medium text-slate-700">
                        {t.literacy.essentialBurn}
                      </label>
                      <span className="font-mono tabular-nums text-slate-900">
                        {formatMoney(efMonthlyBurn, currency)}
                      </span>
                    </div>
                    <input
                      id="ef-burn"
                      type="range"
                      min="800"
                      max="8000"
                      step="100"
                      value={efMonthlyBurn}
                      onChange={(e) => setEfMonthlyBurn(Number(e.target.value))}
                      className="mt-2 w-full accent-teal-700"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="ef-mo" className="font-medium text-slate-700">
                        {t.literacy.targetMonths}
                      </label>
                      <span className="font-mono tabular-nums text-slate-900">
                        {efTargetMonths} {t.literacy.months}
                      </span>
                    </div>
                    <input
                      id="ef-mo"
                      type="range"
                      min="3"
                      max="12"
                      step="1"
                      value={efTargetMonths}
                      onChange={(e) => setEfTargetMonths(Number(e.target.value))}
                      className="mt-2 w-full accent-teal-700"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="ef-saved" className="font-medium text-slate-700">
                        {t.literacy.liquidSavingsToday}
                      </label>
                      <span className="font-mono tabular-nums text-slate-900">
                        {formatMoney(efSaved, currency)}
                      </span>
                    </div>
                    <input
                      id="ef-saved"
                      type="range"
                      min="0"
                      max="50000"
                      step="250"
                      value={efSaved}
                      onChange={(e) => setEfSaved(Number(e.target.value))}
                      className="mt-2 w-full accent-teal-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 divide-y divide-slate-200 rounded-lg border border-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  <div className="p-4">
                    <p className="text-xs text-slate-500">{t.literacy.targetReserve}</p>
                    <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900">
                      {formatMoney(efMonthlyBurn * efTargetMonths, currency)}
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-slate-500">{t.literacy.currentRunway}</p>
                    <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-teal-800">
                      {(efSaved / Math.max(1, efMonthlyBurn)).toFixed(1)} {t.literacy.months}
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-slate-500">{t.literacy.remainingGap}</p>
                    <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900">
                      {formatMoney(Math.max(0, efMonthlyBurn * efTargetMonths - efSaved), currency)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 4. Debt Payoff Simulator */}
            {activeConcept.simulatorType === 'debt' && (
              <div className="mt-5 space-y-5">
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                        <th className="px-4 py-2.5">{t.literacy.sampleAccount}</th>
                        <th className="px-4 py-2.5 text-right">{t.literacy.balance}</th>
                        <th className="px-4 py-2.5 text-right">APR</th>
                        <th className="px-4 py-2.5 text-right">{t.literacy.minimum}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {SAMPLE_DEBTS.map((d) => (
                        <tr key={d.id}>
                          <td className="px-4 py-2 font-medium text-slate-900">{d.name}</td>
                          <td className="px-4 py-2 text-right font-mono tabular-nums">
                            {formatMoney(d.balance, currency)}
                          </td>
                          <td className="px-4 py-2 text-right font-mono tabular-nums">{d.apr}%</td>
                          <td className="px-4 py-2 text-right font-mono tabular-nums">
                            {formatMoney(d.minPayment, currency)}/{t.goals.mo}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div>
                  <div className="flex justify-between text-xs">
                    <label htmlFor="debt-extra" className="font-medium text-slate-700">
                      {t.literacy.extraMonthly}
                    </label>
                    <span className="font-mono font-semibold tabular-nums text-slate-900">
                      +{formatMoney(debtExtra, currency)}/{t.goals.mo}
                    </span>
                  </div>
                  <input
                    id="debt-extra"
                    type="range"
                    min="0"
                    max="800"
                    step="25"
                    value={debtExtra}
                    onChange={(e) => setDebtExtra(Number(e.target.value))}
                    className="mt-2 w-full accent-teal-700"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-semibold text-teal-800">{t.literacy.avalancheTitle}</p>
                    <p className="mt-2 font-mono text-xl font-bold tabular-nums text-slate-900">
                      {avalancheSummary.months} {t.literacy.months}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      {t.literacy.totalInterest}{' '}
                      <strong className="font-mono tabular-nums text-slate-900">
                        {formatMoney(avalancheSummary.totalInterest, currency)}
                      </strong>
                    </p>
                    <p className="mt-2 text-xs text-slate-500">
                      {t.literacy.order} {avalancheSummary.order.join(' → ')}
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-semibold text-slate-800">{t.literacy.snowballTitle}</p>
                    <p className="mt-2 font-mono text-xl font-bold tabular-nums text-slate-900">
                      {snowballSummary.months} {t.literacy.months}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      {t.literacy.totalInterest}{' '}
                      <strong className="font-mono tabular-nums text-slate-900">
                        {formatMoney(snowballSummary.totalInterest, currency)}
                      </strong>
                    </p>
                    <p className="mt-2 text-xs text-slate-500">
                      {t.literacy.order} {snowballSummary.order.join(' → ')}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 5. Inflation Simulator */}
            {activeConcept.simulatorType === 'inflation' && (
              <div className="mt-5 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="inf-amt" className="font-medium text-slate-700">
                        {t.literacy.cashToday}
                      </label>
                      <span className="font-mono tabular-nums text-slate-900">
                        {formatMoney(infAmount, currency)}
                      </span>
                    </div>
                    <input
                      id="inf-amt"
                      type="range"
                      min="1000"
                      max="50000"
                      step="1000"
                      value={infAmount}
                      onChange={(e) => setInfAmount(Number(e.target.value))}
                      className="mt-2 w-full accent-teal-700"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="inf-yrs" className="font-medium text-slate-700">
                        {t.literacy.yearsElapsed}
                      </label>
                      <span className="font-mono tabular-nums text-slate-900">
                        {infYears} {t.literacy.years}
                      </span>
                    </div>
                    <input
                      id="inf-yrs"
                      type="range"
                      min="5"
                      max="30"
                      step="1"
                      value={infYears}
                      onChange={(e) => setInfYears(Number(e.target.value))}
                      className="mt-2 w-full accent-teal-700"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="inf-rate" className="font-medium text-slate-700">
                        {t.literacy.annualInflation}
                      </label>
                      <span className="font-mono tabular-nums text-slate-900">{infRate}%</span>
                    </div>
                    <input
                      id="inf-rate"
                      type="range"
                      min="1"
                      max="8"
                      step="0.2"
                      value={infRate}
                      onChange={(e) => setInfRate(Number(e.target.value))}
                      className="mt-2 w-full accent-teal-700"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="inf-yield" className="font-medium text-slate-700">
                        {t.literacy.accountYield}
                      </label>
                      <span className="font-mono tabular-nums text-slate-900">{infNominalYield}%</span>
                    </div>
                    <input
                      id="inf-yield"
                      type="range"
                      min="0"
                      max="10"
                      step="0.5"
                      value={infNominalYield}
                      onChange={(e) => setInfNominalYield(Number(e.target.value))}
                      className="mt-2 w-full accent-teal-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 divide-y divide-slate-200 rounded-lg border border-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  <div className="p-4">
                    <p className="text-xs text-slate-500">
                      {t.literacy.nominalBalance} ({infYears} {t.literacy.years})
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900">
                      {formatMoney(lastInf.nominal, currency)}
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-slate-500">{t.literacy.realPower}</p>
                    <p
                      className={`mt-1 font-mono text-lg font-semibold tabular-nums ${
                        lastInf.real < infAmount ? 'text-amber-700' : 'text-emerald-700'
                      }`}
                    >
                      {formatMoney(lastInf.real, currency)}
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-slate-500">{t.literacy.approxRealRate}</p>
                    <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900">
                      {(infNominalYield - infRate).toFixed(1)}%
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 6. Credit Card APR Simulator */}
            {activeConcept.simulatorType === 'credit' && (
              <div className="mt-5 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="cr-bal" className="font-medium text-slate-700">
                        {t.literacy.statementBalance}
                      </label>
                      <span className="font-mono tabular-nums text-slate-900">
                        {formatMoney(crBalance, currency)}
                      </span>
                    </div>
                    <input
                      id="cr-bal"
                      type="range"
                      min="500"
                      max="15000"
                      step="250"
                      value={crBalance}
                      onChange={(e) => setCrBalance(Number(e.target.value))}
                      className="mt-2 w-full accent-teal-700"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="cr-apr" className="font-medium text-slate-700">
                        {t.literacy.cardApr}
                      </label>
                      <span className="font-mono tabular-nums text-slate-900">{crApr}%</span>
                    </div>
                    <input
                      id="cr-apr"
                      type="range"
                      min="10"
                      max="30"
                      step="1"
                      value={crApr}
                      onChange={(e) => setCrApr(Number(e.target.value))}
                      className="mt-2 w-full accent-teal-700"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <label htmlFor="cr-pay" className="font-medium text-slate-700">
                        {t.literacy.yourMonthlyPay}
                      </label>
                      <span className="font-mono tabular-nums text-slate-900">
                        {formatMoney(crPayment, currency)}/{t.goals.mo}
                      </span>
                    </div>
                    <input
                      id="cr-pay"
                      type="range"
                      min="50"
                      max="1000"
                      step="10"
                      value={crPayment}
                      onChange={(e) => setCrPayment(Number(e.target.value))}
                      className="mt-2 w-full accent-teal-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-medium text-slate-600">
                      {t.literacy.minPaymentLabel} ({formatMoney(creditSim.minPayment, currency)}/{t.goals.mo})
                    </p>
                    <p className="mt-2 font-mono text-lg font-bold tabular-nums text-red-700">
                      {creditSim.minimumRun.stalls
                        ? t.literacy.neverPaysOff
                        : `${creditSim.minimumRun.months} ${t.literacy.months}`}
                    </p>
                    {!creditSim.minimumRun.stalls && (
                      <p className="mt-1 text-xs text-slate-600">
                        {t.literacy.interestCost}{' '}
                        <strong className="font-mono tabular-nums">
                          {formatMoney(creditSim.minimumRun.interestPaid, currency)}
                        </strong>
                      </p>
                    )}
                  </div>

                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-medium text-teal-800">
                      {t.literacy.acceleratedPlan} ({formatMoney(crPayment, currency)}/{t.goals.mo})
                    </p>
                    <p className="mt-2 font-mono text-lg font-bold tabular-nums text-slate-900">
                      {creditSim.chosenRun.stalls
                        ? t.literacy.tooLow
                        : `${creditSim.chosenRun.months} ${t.literacy.months}`}
                    </p>
                    {!creditSim.chosenRun.stalls && (
                      <p className="mt-1 text-xs text-slate-600">
                        {t.literacy.interestCost}{' '}
                        <strong className="font-mono tabular-nums text-slate-900">
                          {formatMoney(creditSim.chosenRun.interestPaid, currency)}
                        </strong>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3-Question Knowledge Check */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900">
                  {t.literacy.knowledgeCheck}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">{t.literacy.knowledgeSub}</p>
              </div>
              {isQuizSubmitted && (
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {t.literacy.retake}
                </button>
              )}
            </div>

            <div className="mt-5 space-y-6">
              {activeConcept.quiz.map((q, qIdx) => {
                const chosen = answers[q.id];
                return (
                  <div key={q.id}>
                    <p className="text-sm font-medium text-slate-900">
                      {qIdx + 1}. {q.prompt}
                    </p>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = chosen === optIdx;
                        const isCorrectOpt = q.correctIndex === optIdx;

                        let borderClass = 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
                        if (!isQuizSubmitted && isPicked) {
                          borderClass = 'border-teal-700 bg-teal-50 text-teal-900 font-medium';
                        } else if (isQuizSubmitted) {
                          if (isCorrectOpt) {
                            borderClass = 'border-emerald-600 bg-emerald-50 text-emerald-900 font-medium';
                          } else if (isPicked && !isCorrectOpt) {
                            borderClass = 'border-red-500 bg-red-50 text-red-900';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={isQuizSubmitted}
                            onClick={() => handleSelectOption(q.id, optIdx)}
                            className={`rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors ${borderClass}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {isQuizSubmitted && (
                      <p className="mt-2 text-xs text-slate-600">{q.explanation}</p>
                    )}
                  </div>
                );
              })}
            </div>

            {!isQuizSubmitted && (
              <div className="mt-6 flex items-center justify-end">
                <button
                  type="button"
                  disabled={!allAnswered}
                  onClick={handleGradeQuiz}
                  className="rounded-lg bg-teal-700 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-800 disabled:opacity-50"
                >
                  {t.literacy.checkAnswers}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
