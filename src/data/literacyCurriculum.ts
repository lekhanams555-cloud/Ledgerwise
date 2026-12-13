export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LiteracyConcept {
  id: string;
  orderLabel: string;
  title: string;
  subtitle: string;
  readTime: string;
  formula: string;
  keyTakeaway: string;
  explanation: string[];
  simulatorType: 'compound' | 'rule503020' | 'emergency' | 'debt' | 'inflation' | 'credit';
  quiz: QuizQuestion[];
}

export const LITERACY_CONCEPTS: LiteracyConcept[] = [
  {
    id: 'compound-interest',
    orderLabel: '01. Time & Growth',
    title: 'Compound Interest & Time Horizon',
    subtitle: 'Why starting early outperforms larger contributions made later.',
    readTime: '4 min interactive',
    formula: 'A = P(1 + r/n)^(nt)',
    keyTakeaway:
      'Compounding earns returns on both your original deposits and previously earned interest, creating exponential growth in later years.',
    explanation: [
      'Simple interest grows linearly because you only earn on your original deposit. Compound interest reinvests each period’s earnings so the base grows continuously.',
      'Time is the dominant exponent in the formula. Doubling your investing horizon often creates more wealth than doubling your monthly deposit.',
    ],
    simulatorType: 'compound',
    quiz: [
      {
        id: 'ci-1',
        prompt: 'Which variable sits in the exponent of the compound interest formula and drives exponential growth?',
        options: ['Initial deposit (P)', 'Time horizon (t)', 'Monthly fee', 'Tax rate'],
        correctIndex: 1,
        explanation: 'Time (t) sits in the exponent, meaning extra years accelerate growth dramatically.',
      },
      {
        id: 'ci-2',
        prompt: 'If you earn 7% annually with monthly compounding, what grows faster in year 20 compared to year 2?',
        options: [
          'Only your monthly paycheck deposits',
          'Interest earned on prior accumulated interest',
          'Inflation fees',
          'Principal stays identical to interest',
        ],
        correctIndex: 1,
        explanation: 'By year 20, accumulated interest generates its own compounding returns every month.',
      },
      {
        id: 'ci-3',
        prompt: 'What is the most reliable way to maximize compounding without taking extreme risk?',
        options: [
          'Wait until income triples before saving',
          'Start consistently as early as possible',
          'Withdraw earnings every December',
          'Ignore contribution frequency',
        ],
        correctIndex: 1,
        explanation: 'Starting early gives your contributions the maximum number of compounding periods.',
      },
    ],
  },
  {
    id: 'rule-50-30-20',
    orderLabel: '02. Cash Flow Structure',
    title: 'The 50 / 30 / 20 Budgeting Framework',
    subtitle: 'A practical allocation blueprint balancing essentials, lifestyle, and future security.',
    readTime: '3 min interactive',
    formula: 'Net Income = 50% Needs + 30% Wants + 20% Savings & Debt',
    keyTakeaway:
      'Capping fixed essential obligations near 50% preserves flexibility so unexpected expenses do not derail savings.',
    explanation: [
      'Needs cover non-negotiable living costs: housing, groceries, utilities, basic transportation, and healthcare.',
      'Wants represent discretionary lifestyle choices like dining out, travel, and entertainment. Savings & Debt includes emergency reserves, retirement investing, and extra debt principal.',
    ],
    simulatorType: 'rule503020',
    quiz: [
      {
        id: 'r-1',
        prompt: 'Under the 50/30/20 framework, where does a minimum rent or mortgage payment belong?',
        options: ['Wants (30%)', 'Needs (50%)', 'Savings (20%)', 'Unallocated surplus'],
        correctIndex: 1,
        explanation: 'Essential shelter is a core Need inside the 50% bucket.',
      },
      {
        id: 'r-2',
        prompt: 'If fixed Needs climb to 70% of take-home pay, what is the primary financial risk?',
        options: [
          'Savings and emergency resilience get squeezed out',
          'Tax refunds automatically disappear',
          'Compound interest stops working on existing accounts',
          'Grocery prices double',
        ],
        correctIndex: 0,
        explanation: 'High fixed commitments leave little buffer for savings or unexpected bills.',
      },
      {
        id: 'r-3',
        prompt: 'Paying extra principal above the minimum on a high-interest loan counts toward which bucket?',
        options: ['Needs (50%)', 'Wants (30%)', 'Savings & Debt (20%)', 'Discretionary dining'],
        correctIndex: 2,
        explanation: 'Accelerating debt payoff builds net worth and belongs in the 20% Savings & Debt bucket.',
      },
    ],
  },
  {
    id: 'emergency-runway',
    orderLabel: '03. Resilience Buffer',
    title: 'Emergency Fund & Cash Runway',
    subtitle: 'Sizing a liquid reserve based on essential monthly burn rather than total income.',
    readTime: '3 min interactive',
    formula: 'Target Reserve = Essential Monthly Burn × Target Months (3–6)',
    keyTakeaway:
      'Your emergency fund only needs to cover essential Needs during an interruption, not discretionary Wants.',
    explanation: [
      'Calculating runway from essential monthly expenses (rent, food, utilities, insurance) makes the target achievable faster than using gross income.',
      'Keep emergency cash in an accessible, liquid high-yield savings account rather than volatile equities so it is intact when needed.',
    ],
    simulatorType: 'emergency',
    quiz: [
      {
        id: 'ef-1',
        prompt: 'Which monthly number should you multiply by 3 to 6 months when sizing an emergency fund?',
        options: [
          'Gross pre-tax salary',
          'Essential monthly living expenses (Needs)',
          'Last month’s dining and travel spending',
          'Annual bonus',
        ],
        correctIndex: 1,
        explanation: 'During a cash crunch you pause discretionary spending and cover essential Needs.',
      },
      {
        id: 'ef-2',
        prompt: 'Where is the best place to hold a 4-month emergency reserve?',
        options: [
          'Liquid high-yield savings account',
          'Illiquid real estate equity',
          'Single speculative stock',
          'Locked 10-year bond',
        ],
        correctIndex: 0,
        explanation: 'Emergency cash must be both safe from market drops and immediately accessible.',
      },
      {
        id: 'ef-3',
        prompt: 'Who typically needs a larger 6-to-9-month runway instead of 3 months?',
        options: [
          'Someone with variable freelance income or a single-income household',
          'Someone with zero fixed expenses',
          'Someone carrying 24% credit card debt',
          'Someone with two fully funded pensions',
        ],
        correctIndex: 0,
        explanation: 'Variable income or single-earner households face higher income-gap risk.',
      },
    ],
  },
  {
    id: 'debt-strategies',
    orderLabel: '04. Liability Strategy',
    title: 'Debt Payoff: Avalanche vs. Snowball',
    subtitle: 'Compare interest savings against behavioral momentum when eliminating multiple balances.',
    readTime: '4 min interactive',
    formula: 'Avalanche: Highest APR First  |  Snowball: Smallest Balance First',
    keyTakeaway:
      'Debt Avalanche mathematically minimizes total interest paid; Debt Snowball eliminates small accounts fastest for psychological wins.',
    explanation: [
      'In both methods, you pay minimums on every account and direct every extra dollar toward one target debt. Once cleared, its minimum payment rolls into the next debt.',
      'Choose Avalanche when high-APR balances carry steep interest charges; choose Snowball if clearing a quick win keeps you consistent.',
    ],
    simulatorType: 'debt',
    quiz: [
      {
        id: 'ds-1',
        prompt: 'Which strategy always results in the lowest total interest paid across identical starting debts?',
        options: ['Debt Snowball', 'Debt Avalanche', 'Minimum payments only', 'Paying largest balance first regardless of APR'],
        correctIndex: 1,
        explanation: 'Targeting the highest APR first cuts the most expensive interest accrual immediately.',
      },
      {
        id: 'ds-2',
        prompt: 'What happens to the minimum payment of a debt once you pay its balance down to zero?',
        options: [
          'It rolls forward into the extra payment for the next target debt',
          'It is canceled and cannot be redirected',
          'It resets other loans to 0% APR',
          'It must be spent on discretionary wants',
        ],
        correctIndex: 0,
        explanation: 'Rolling freed minimums forward creates the accelerating "snowball" or "avalanche" effect.',
      },
      {
        id: 'ds-3',
        prompt: 'Why do many planners still recommend Debt Snowball for beginners?',
        options: [
          'It lowers your tax bracket',
          'Quick account payoffs build momentum and reduce drop-off',
          'Lenders waive interest on small balances',
          'It avoids paying minimums',
        ],
        correctIndex: 1,
        explanation: 'Consistent adherence beats an optimal spreadsheet that gets abandoned.',
      },
    ],
  },
  {
    id: 'inflation-purchasing-power',
    orderLabel: '05. Real Returns',
    title: 'Inflation & Real Purchasing Power',
    subtitle: 'Why cash sitting idle loses buying power and how real return is measured.',
    readTime: '3 min interactive',
    formula: 'Real Return ≈ Nominal Return − Inflation Rate',
    keyTakeaway:
      'If your cash earns 1% while prices rise 3% per year, your real purchasing power shrinks by roughly 2% every year.',
    explanation: [
      'Inflation measures the steady rise in prices for goods and services over time. A dollar ten years from now buys fewer groceries than a dollar today.',
      'Evaluating savings and investments in "real" (inflation-adjusted) terms keeps long-term goals realistic.',
    ],
    simulatorType: 'inflation',
    quiz: [
      {
        id: 'inf-1',
        prompt: 'If a savings account pays 4% APY and annual inflation is 3%, what is the approximate real return?',
        options: ['7%', '4%', '1%', '-1%'],
        correctIndex: 2,
        explanation: 'Real return is roughly nominal return minus inflation: 4% − 3% = 1%.',
      },
      {
        id: 'inf-2',
        prompt: 'What happens to $10,000 kept in a 0% checking account during 3% annual inflation over 15 years?',
        options: [
          'Its nominal dollar figure drops to $6,400',
          'Its nominal balance stays $10,000, but its purchasing power drops by roughly 36%',
          'It automatically adjusts with CPI',
          'It beats stock market returns',
        ],
        correctIndex: 1,
        explanation: 'The dollar count remains $10,000, while rising prices erode what it can actually buy.',
      },
      {
        id: 'inf-3',
        prompt: 'Why should long-term retirement or education goals target returns above inflation?',
        options: [
          'To preserve and expand actual purchasing power in the future',
          'To avoid bank statement fees',
          'Because inflation only affects luxury goods',
          'To guarantee zero market fluctuation',
        ],
        correctIndex: 0,
        explanation: 'Outpacing inflation ensures future savings cover future living costs.',
      },
    ],
  },
  {
    id: 'credit-apr',
    orderLabel: '06. Cost of Borrowing',
    title: 'Credit Utilization & APR Cost',
    subtitle: 'See how paying only the minimum extends payoff timelines and multiplies interest cost.',
    readTime: '3 min interactive',
    formula: 'Monthly Interest ≈ Balance × (APR / 12)',
    keyTakeaway:
      'Keeping credit utilization below 30% (ideally under 10%) protects credit scores, and paying balances in full avoids steep revolving APR.',
    explanation: [
      'Credit cards charge daily or monthly compounding interest on any unpaid statement balance after the grace period.',
      'Minimum payments are typically 2%–3% of the balance, meaning most of an early payment goes strictly toward interest rather than principal.',
    ],
    simulatorType: 'credit',
    quiz: [
      {
        id: 'cr-1',
        prompt: 'How do you avoid paying any revolving interest on a standard credit card?',
        options: [
          'Pay the full statement balance before the due date every month',
          'Pay only the minimum payment on time',
          'Keep utilization at 95%',
          'Split purchases across five cards',
        ],
        correctIndex: 0,
        explanation: 'Paying the full statement balance each cycle preserves your interest-free grace period.',
      },
      {
        id: 'cr-2',
        prompt: 'What credit utilization ratio is commonly recommended to keep credit scores healthy?',
        options: ['Under 30% (and ideally under 10%)', 'Between 60% and 80%', 'Exactly 100%', 'Over 50%'],
        correctIndex: 0,
        explanation: 'Low utilization signals low credit strain to scoring models.',
      },
      {
        id: 'cr-3',
        prompt: 'On a $3,000 balance at 24% APR, roughly how much interest accrues in the very first month?',
        options: ['$6', '$60', '$240', '$720'],
        correctIndex: 1,
        explanation: '24% annual ÷ 12 months = 2% per month; 2% of $3,000 is $60 in month one.',
      },
    ],
  },
];
