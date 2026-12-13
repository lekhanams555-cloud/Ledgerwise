import { LanguageCode } from '../i18n/translations';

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

const KN_CONCEPTS: LiteracyConcept[] = [
  {
    id: 'compound-interest',
    orderLabel: '01. ಸಮಯ ಮತ್ತು ಬೆಳವಣಿಗೆ',
    title: 'ಚಕ್ರಬಡ್ಡಿ ಮತ್ತು ಸಮಯದ ಅವಧಿ',
    subtitle: 'ತಡವಾಗಿ ದೊಡ್ಡ ಮೊತ್ತ ಉಳಿಸುವುದಕ್ಕಿಂತ ಬೇಗನೆ ಪ್ರಾರಂಭಿಸುವುದು ಏಕೆ ಹೆಚ್ಚು ಲಾಭದಾಯಕ.',
    readTime: '4 ನಿಮಿಷದ ಪ್ರಯೋಗ',
    formula: 'A = P(1 + r/n)^(nt)',
    keyTakeaway:
      'ಚಕ್ರಬಡ್ಡಿಯು ನಿಮ್ಮ ಮೂಲ ಹೂಡಿಕೆ ಮತ್ತು ಹಿಂದೆ ಗಳಿಸಿದ ಬಡ್ಡಿ ಎರಡರ ಮೇಲೂ ಆದಾಯ ನೀಡುತ್ತದೆ, ಇದರಿಂದ ದೀರ್ಘಾವಧಿಯಲ್ಲಿ ವೇಗದ ಬೆಳವಣಿಗೆಯಾಗುತ್ತದೆ.',
    explanation: [
      'ಸರಳ ಬಡ್ಡಿಯು ಕೇವಲ ಅಸಲಿನ ಮೇಲೆ ಮಾತ್ರ ಬರುತ್ತದೆ. ಆದರೆ ಚಕ್ರಬಡ್ಡಿಯಲ್ಲಿ ಪ್ರತಿ ಅವಧಿಯ ಲಾಭವೂ ಅಸಲಿಗೆ ಸೇರಿ ಮತ್ತೆ ಬಡ್ಡಿ ಗಳಿಸುತ್ತದೆ.',
      'ಈ ಸೂತ್ರದಲ್ಲಿ ಸಮಯ (t) ಘಾತಾಂಕದಲ್ಲಿರುವುದರಿಂದ ಹೂಡಿಕೆಯ ವರ್ಷಗಳನ್ನು ಹೆಚ್ಚಿಸುವುದು ತಿಂಗಳ ಮೊತ್ತವನ್ನು ದ್ವಿಗುಣಗೊಳಿಸುವುದಕ್ಕಿಂತ ಹೆಚ್ಚು ಪರಿಣಾಮಕಾರಿ.',
    ],
    simulatorType: 'compound',
    quiz: [
      {
        id: 'ci-1',
        prompt: 'ಚಕ್ರಬಡ್ಡಿ ಸೂತ್ರದಲ್ಲಿ ಘಾತಾಂಕದಲ್ಲಿದ್ದು ವೇಗದ ಬೆಳವಣಿಗೆಗೆ ಕಾರಣವಾಗುವ ಅಂಶ ಯಾವುದು?',
        options: ['ಆರಂಭಿಕ ಠೇವಣಿ (P)', 'ಸಮಯದ ಅವಧಿ (t)', 'ತಿಂಗಳ ಶುಲ್ಕ', 'ತೆರಿಗೆ ದರ'],
        correctIndex: 1,
        explanation: 'ಸಮಯ (t) ಘಾತಾಂಕದಲ್ಲಿರುವುದರಿಂದ ಹೆಚ್ಚುವರಿ ವರ್ಷಗಳು ಹಣವನ್ನು ವೇಗವಾಗಿ ಬೆಳೆಸುತ್ತವೆ.',
      },
      {
        id: 'ci-2',
        prompt: 'ವಾರ್ಷಿಕ 7% ಚಕ್ರಬಡ್ಡಿಯಲ್ಲಿ 2ನೇ ವರ್ಷಕ್ಕಿಂತ 20ನೇ ವರ್ಷದಲ್ಲಿ ಯಾವುದು ಹೆಚ್ಚು ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ?',
        options: [
          'ಕೇವಲ ನಿಮ್ಮ ತಿಂಗಳ ಸಂಬಳದ ಠೇವಣಿ',
          'ಹಿಂದಿನ ಬಡ್ಡಿಯ ಮೇಲೆ ಬರುವ ಬಡ್ಡಿ',
          'ಹಣದುಬ್ಬರ ಶುಲ್ಕ',
          'ಅಸಲು ಮತ್ತು ಬಡ್ಡಿ ಒಂದೇ ಆಗಿರುತ್ತವೆ',
        ],
        correctIndex: 1,
        explanation: '20ನೇ ವರ್ಷದ ವೇಳೆಗೆ ಸಂಗ್ರಹವಾದ ಬಡ್ಡಿಯೇ ಪ್ರತಿ ತಿಂಗಳು ಹೊಸ ಬಡ್ಡಿಯನ್ನು ಸೃಷ್ಟಿಸುತ್ತದೆ.',
      },
      {
        id: 'ci-3',
        prompt: 'ಹೆಚ್ಚಿನ ಅಪಾಯವಿಲ್ಲದೆ ಚಕ್ರಬಡ್ಡಿಯ ಪೂರ್ಣ ಲಾಭ ಪಡೆಯಲು ಉತ್ತಮ ಮಾರ್ಗ ಯಾವುದು?',
        options: [
          'ಆದಾಯ ಮೂರು ಪಟ್ಟು ಹೆಚ್ಚಾಗುವವರೆಗೆ ಕಾಯುವುದು',
          'ಸಾಧ್ಯವಾದಷ್ಟು ಬೇಗನೆ ನಿಯಮಿತವಾಗಿ ಉಳಿತಾಯ ಪ್ರಾರಂಭಿಸುವುದು',
          'ಪ್ರತಿ ವರ್ಷ ಗಳಿಕೆಯನ್ನು ತೆಗೆದುಬಿಡುವುದು',
          'ಉಳಿತಾಯದ ಅವಧಿಯನ್ನು ಕಡೆಗಣಿಸುವುದು',
        ],
        correctIndex: 1,
        explanation: 'ಬೇಗನೆ ಪ್ರಾರಂಭಿಸುವುದರಿಂದ ಹಣಕ್ಕೆ ಬೆಳೆಯಲು ಗರಿಷ್ಠ ಸಮಯ ಸಿಗುತ್ತದೆ.',
      },
    ],
  },
  {
    id: 'rule-50-30-20',
    orderLabel: '02. ಹಣದ ಹರಿವಿನ ವಿನ್ಯಾಸ',
    title: '50 / 30 / 20 ಬಜೆಟ್ ನಿಯಮ',
    subtitle: 'ಅಗತ್ಯ ಖರ್ಚು, ಜೀವನಶೈಲಿ ಮತ್ತು ಭವಿಷ್ಯದ ಉಳಿತಾಯದ ನಡುವೆ ಸಮತೋಲನ.',
    readTime: '3 ನಿಮಿಷದ ಪ್ರಯೋಗ',
    formula: 'ನಿವ್ವಳ ಆದಾಯ = 50% ಅಗತ್ಯಗಳು + 30% ಬಯಕೆಗಳು + 20% ಉಳಿತಾಯ ಮತ್ತು ಸಾಲ',
    keyTakeaway:
      'ಮೂಲಭೂತ ಅಗತ್ಯ ವೆಚ್ಚಗಳನ್ನು 50% ಹತ್ತಿರ ಮಿತಿಗೊಳಿಸುವುದರಿಂದ ಅನಿರೀಕ್ಷಿತ ವೆಚ್ಚಗಳು ಉಳಿತಾಯಕ್ಕೆ ಅಡ್ಡಿಯಾಗುವುದಿಲ್ಲ.',
    explanation: [
      'ಅಗತ್ಯಗಳು ಎಂದರೆ ಮನೆ ಬಾಡಿಗೆ, ದಿನಸಿ, ವಿದ್ಯುತ್/ನೀರು ಬಿಲ್, ಪ್ರಯಾಣ ಮತ್ತು ಆರೋಗ್ಯ ವೆಚ್ಚಗಳು.',
      'ಬಯಕೆಗಳು ಎಂದರೆ ಹೊರಗಿನ ಊಟ, ಪ್ರವಾಸ ಮತ್ತು ಮನರಂಜನೆ. ಉಳಿದ 20% ತುರ್ತು ನಿಧಿ, ಹೂಡಿಕೆ ಮತ್ತು ಹೆಚ್ಚುವರಿ ಸಾಲ ತೀರಿಸಲು ಬಳಸಬೇಕು.',
    ],
    simulatorType: 'rule503020',
    quiz: [
      {
        id: 'r-1',
        prompt: '50/30/20 ನಿಯಮದಲ್ಲಿ ಮನೆ ಬಾಡಿಗೆ ಅಥವಾ ಗೃಹ ಸಾಲದ ಕನಿಷ್ಠ ಪಾವತಿ ಯಾವ ವಿಭಾಗಕ್ಕೆ ಸೇರುತ್ತದೆ?',
        options: ['ಬಯಕೆಗಳು (30%)', 'ಅಗತ್ಯಗಳು (50%)', 'ಉಳಿತಾಯ (20%)', 'ಹೆಚ್ಚುವರಿ ಆದಾಯ'],
        correctIndex: 1,
        explanation: 'ವಸತಿ ಎಂಬುದು 50% ಅಗತ್ಯಗಳ ವಿಭಾಗದ ಪ್ರಮುಖ ಭಾಗವಾಗಿದೆ.',
      },
      {
        id: 'r-2',
        prompt: 'ಸ್ಥಿರ ಅಗತ್ಯ ವೆಚ್ಚಗಳು ಆದಾಯದ 70% ಕ್ಕೆ ಏರಿದರೆ ಮುಖ್ಯ ಅಪಾಯವೇನು?',
        options: [
          'ಉಳಿತಾಯ ಮತ್ತು ತುರ್ತು ನಿಧಿಗೆ ಹಣ ಉಳಿಯುವುದಿಲ್ಲ',
          'ತೆರಿಗೆ ಮರುಪಾವತಿ ನಿಂತುಹೋಗುತ್ತದೆ',
          'ಬ್ಯಾಂಕ್ ಖಾತೆಯಲ್ಲಿ ಬಡ್ಡಿ ನಿಲ್ಲುತ್ತದೆ',
          'ದಿನಸಿ ಬೆಲೆ ದ್ವಿಗುಣವಾಗುತ್ತದೆ',
        ],
        correctIndex: 0,
        explanation: 'ಹೆಚ್ಚಿನ ಸ್ಥಿರ ವೆಚ್ಚಗಳು ಉಳಿತಾಯ ಮತ್ತು ಆರ್ಥಿಕ ಭದ್ರತೆಯನ್ನು ಕುಗ್ಗಿಸುತ್ತವೆ.',
      },
      {
        id: 'r-3',
        prompt: 'ಹೆಚ್ಚಿನ ಬಡ್ಡಿಯ ಸಾಲಕ್ಕೆ ಕನಿಷ್ಠಕ್ಕಿಂತ ಹೆಚ್ಚು ಅಸಲು ಕಟ್ಟುವುದು ಯಾವ ವಿಭಾಗಕ್ಕೆ ಸೇರುತ್ತದೆ?',
        options: ['ಅಗತ್ಯಗಳು (50%)', 'ಬಯಕೆಗಳು (30%)', 'ಉಳಿತಾಯ ಮತ್ತು ಸಾಲ (20%)', 'ಮನರಂಜನೆ'],
        correctIndex: 2,
        explanation: 'ಸಾಲವನ್ನು ವೇಗವಾಗಿ ತೀರಿಸುವುದು ನಿವ್ವಳ ಆಸ್ತಿಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ ಮತ್ತು 20% ವಿಭಾಗಕ್ಕೆ ಸೇರುತ್ತದೆ.',
      },
    ],
  },
  {
    id: 'emergency-runway',
    orderLabel: '03. ತುರ್ತು ಸುರಕ್ಷತೆ',
    title: 'ತುರ್ತು ನಿಧಿ ಮತ್ತು ನಗದು ಭದ್ರತೆ',
    subtitle: 'ಒಟ್ಟು ಆದಾಯದ ಬದಲು ಅಗತ್ಯ ಮಾಸಿಕ ವೆಚ್ಚದ ಆಧಾರದಲ್ಲಿ ತುರ್ತು ನಿಧಿಯನ್ನು ಅಳೆಯುವುದು.',
    readTime: '3 ನಿಮಿಷದ ಪ್ರಯೋಗ',
    formula: 'ಗುರಿ ನಿಧಿ = ತಿಂಗಳ ಅಗತ್ಯ ವೆಚ್ಚ × ಗುರಿ ತಿಂಗಳುಗಳು (3–6)',
    keyTakeaway:
      'ಆದಾಯ ನಿಂತ ಸಮಯದಲ್ಲಿ ತುರ್ತು ನಿಧಿಯು ಕೇವಲ ನಿಮ್ಮ ಅಗತ್ಯ ವೆಚ್ಚಗಳನ್ನು ಮಾತ್ರ ಭರಿಸಿದರೆ ಸಾಕು, ವಿಲಾಸಿ ವೆಚ್ಚಗಳನ್ನಲ್ಲ.',
    explanation: [
      'ಬಾಡಿಗೆ, ಆಹಾರ, ಬಿಲ್‌ಗಳು ಮತ್ತು ವಿಮೆಯಂತಹ ಅಗತ್ಯ ವೆಚ್ಚಗಳಿಂದ ಲೆಕ್ಕಹಾಕಿದರೆ ಗುರಿ ತಲುಪುವುದು ಸುಲಭವಾಗುತ್ತದೆ.',
      'ತುರ್ತು ಹಣವನ್ನು ಷೇರು ಮಾರುಕಟ್ಟೆಯ ಬದಲು ತಕ್ಷಣ ಪಡೆಯಬಹುದಾದ ಸುರಕ್ಷಿತ ಉಳಿತಾಯ ಖಾತೆಯಲ್ಲಿ ಇಡಬೇಕು.',
    ],
    simulatorType: 'emergency',
    quiz: [
      {
        id: 'ef-1',
        prompt: 'ತುರ್ತು ನಿಧಿಯನ್ನು ಲೆಕ್ಕಹಾಕುವಾಗ 3 ರಿಂದ 6 ತಿಂಗಳಿಗೆ ಯಾವ ಮೊತ್ತವನ್ನು ಗುಣಿಸಬೇಕು?',
        options: [
          'ತೆರಿಗೆಗೂ ಮುನ್ನ ಇರುವ ಒಟ್ಟು ಸಂಬಳ',
          'ತಿಂಗಳ ಅಗತ್ಯ ಜೀವನ ವೆಚ್ಚಗಳು (Needs)',
          'ಪ್ರವಾಸ ಮತ್ತು ಹೋಟೆಲ್ ಖರ್ಚು',
          'ವಾರ್ಷಿಕ ಬೋನಸ್',
        ],
        correctIndex: 1,
        explanation: 'ಸಂಕಷ್ಟದ ಸಮಯದಲ್ಲಿ ಐಚ್ಛಿಕ ಖರ್ಚುಗಳನ್ನು ನಿಲ್ಲಿಸಿ ಅಗತ್ಯ ವೆಚ್ಚಗಳನ್ನು ಮಾತ್ರ ನಿಭಾಯಿಸಲಾಗುತ್ತದೆ.',
      },
      {
        id: 'ef-2',
        prompt: '4 ತಿಂಗಳ ತುರ್ತು ನಿಧಿಯನ್ನು ಇಡಲು ಅತ್ಯಂತ ಸುರಕ್ಷಿತ ಸ್ಥಳ ಯಾವುದು?',
        options: [
          'ತಕ್ಷಣ ಹಣ ತೆಗೆಯಬಹುದಾದ ಉಳಿತಾಯ ಖಾತೆ',
          'ಮಾರಲು ಕಷ್ಟವಾಗುವ ರಿಯಲ್ ಎಸ್ಟೇಟ್',
          'ಒಂದೇ ಕಂಪನಿಯ ಅಪಾಯಕಾರಿ ಷೇರು',
          '10 ವರ್ಷ ಲಾಕ್ ಆದ ಬಾಂಡ್',
        ],
        correctIndex: 0,
        explanation: 'ತುರ್ತು ಹಣವು ಸುರಕ್ಷಿತವಾಗಿರಬೇಕು ಮತ್ತು ಅಗತ್ಯವಿದ್ದಾಗ ತಕ್ಷಣ ಸಿಗುವಂತಿರಬೇಕು.',
      },
      {
        id: 'ef-3',
        prompt: '3 ತಿಂಗಳ ಬದಲು 6–9 ತಿಂಗಳ ತುರ್ತು ನಿಧಿ ಯಾರಿಗೆ ಹೆಚ್ಚು ಅಗತ್ಯ?',
        options: [
          'ಅಸ್ಥಿರ ಫ್ರೀಲಾನ್ಸ್ ಆದಾಯ ಅಥವಾ ಒಬ್ಬರೇ ದುಡಿಯುವ ಕುಟುಂಬಕ್ಕೆ',
          'ಯಾವುದೇ ಖರ್ಚು ಇಲ್ಲದವರಿಗೆ',
          '24% ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಸಾಲ ಇರುವವರಿಗೆ',
          'ಎರಡು ಪಿಂಚಣಿ ಪಡೆಯುವವರಿಗೆ',
        ],
        correctIndex: 0,
        explanation: 'ಅಸ್ಥಿರ ಆದಾಯವಿರುವವರಿಗೆ ಆದಾಯದ ಅಂತರವನ್ನು ನಿಭಾಯಿಸಲು ಹೆಚ್ಚಿನ ನಿಧಿ ಬೇಕಾಗುತ್ತದೆ.',
      },
    ],
  },
  {
    id: 'debt-strategies',
    orderLabel: '04. ಸಾಲ ನಿರ್ವಹಣೆ',
    title: 'ಸಾಲ ತೀರಿಸುವಿಕೆ: ಅವಲಾಂಚ್ vs ಸ್ನೋಬಾಲ್',
    subtitle: 'ಹೆಚ್ಚಿನ ಬಡ್ಡಿ ಉಳಿತಾಯ ಮತ್ತು ಸಣ್ಣ ಸಾಲಗಳನ್ನು ಬೇಗ ಮುಗಿಸುವ ಉತ್ಸಾಹದ ನಡುವಿನ ಹೋಲಿಕೆ.',
    readTime: '4 ನಿಮಿಷದ ಪ್ರಯೋಗ',
    formula: 'ಅವಲಾಂಚ್: ಗರಿಷ್ಠ ಬಡ್ಡಿ ಮೊದಲು  |  ಸ್ನೋಬಾಲ್: ಕನಿಷ್ಠ ಬಾಕಿ ಮೊದಲು',
    keyTakeaway:
      'ಅವಲಾಂಚ್ ವಿಧಾನವು ಗಣಿತೀಯವಾಗಿ ಕಡಿಮೆ ಬಡ್ಡಿ ಕಟ್ಟುವಂತೆ ಮಾಡುತ್ತದೆ; ಸ್ನೋಬಾಲ್ ವಿಧಾನವು ಸಣ್ಣ ಸಾಲಗಳನ್ನು ಬೇಗ ಮುಗಿಸಿ ಆತ್ಮವಿಶ್ವಾಸ ನೀಡುತ್ತದೆ.',
    explanation: [
      'ಎರಡೂ ವಿಧಾನಗಳಲ್ಲಿ ಎಲ್ಲಾ ಸಾಲಗಳಿಗೆ ಕನಿಷ್ಠ ಕಂತು ಕಟ್ಟಿ, ಹೆಚ್ಚುವರಿ ಹಣವನ್ನು ಒಂದು ಗುರಿ ಸಾಲಕ್ಕೆ ಹಾಕಲಾಗುತ್ತದೆ. ಅದು ಮುಗಿದಾಗ ಆ ಕಂತು ಮುಂದಿನ ಸಾಲಕ್ಕೆ ಸೇರುತ್ತದೆ.',
      'ಬಡ್ಡಿ ದರ ತುಂಬಾ ಹೆಚ್ಚಿದ್ದರೆ ಅವಲಾಂಚ್ ಆಯ್ಕೆಮಾಡಿ; ವೇಗದ ಯಶಸ್ಸು ಬೇಕಿದ್ದರೆ ಸ್ನೋಬಾಲ್ ಬಳಸಿ.',
    ],
    simulatorType: 'debt',
    quiz: [
      {
        id: 'ds-1',
        prompt: 'ಯಾವ ವಿಧಾನದಲ್ಲಿ ಒಟ್ಟು ಕಟ್ಟುವ ಬಡ್ಡಿ ಯಾವಾಗಲೂ ಕನಿಷ್ಠವಾಗಿರುತ್ತದೆ?',
        options: ['ಡೆಟ್ ಸ್ನೋಬಾಲ್', 'ಡೆಟ್ ಅವಲಾಂಚ್', 'ಕೇವಲ ಕನಿಷ್ಠ ಕಂತು', 'ದೊಡ್ಡ ಸಾಲ ಮೊದಲು'],
        correctIndex: 1,
        explanation: 'ಅತಿ ಹೆಚ್ಚು ಬಡ್ಡಿ ದರದ (APR) ಸಾಲವನ್ನು ಮೊದಲು ತೀರಿಸುವುದರಿಂದ ಬಡ್ಡಿ ವೆಚ್ಚ ತಕ್ಷಣ ಕಡಿಮೆಯಾಗುತ್ತದೆ.',
      },
      {
        id: 'ds-2',
        prompt: 'ಒಂದು ಸಾಲ ಪೂರ್ಣವಾಗಿ ತೀರಿದ ನಂತರ ಅದರ ಕನಿಷ್ಠ ಕಂತಿನ ಹಣವನ್ನು ಏನು ಮಾಡಬೇಕು?',
        options: [
          'ಮುಂದಿನ ಗುರಿ ಸಾಲದ ಹೆಚ್ಚುವರಿ ಪಾವತಿಗೆ ಸೇರಿಸಬೇಕು',
          'ಖರ್ಚು ಮಾಡಿಬಿಡಬೇಕು',
          'ಉಳಿದ ಸಾಲಗಳ ಬಡ್ಡಿ ಶೂನ್ಯವಾಗುತ್ತದೆ',
          'ಬ್ಯಾಂಕ್ ಅದನ್ನು ರದ್ದುಗೊಳಿಸುತ್ತದೆ',
        ],
        correctIndex: 0,
        explanation: 'ಮುಕ್ತವಾದ ಕಂತನ್ನು ಮುಂದಿನ ಸಾಲಕ್ಕೆ ಸೇರಿಸುವುದರಿಂದ ಸಾಲ ತೀರಿಸುವ ವೇಗ ದ್ವಿಗುಣವಾಗುತ್ತದೆ.',
      },
      {
        id: 'ds-3',
        prompt: 'ಅನೇಕ ತಜ್ಞರು ಆರಂಭಿಕರಿಗೆ ಡೆಟ್ ಸ್ನೋಬಾಲ್ ವಿಧಾನವನ್ನು ಏಕೆ ಶಿಫಾರಸು ಮಾಡುತ್ತಾರೆ?',
        options: [
          'ತೆರಿಗೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ',
          'ಸಣ್ಣ ಸಾಲ ಬೇಗ ತೀರಿದಾಗ ಮನೋಬಲ ಹೆಚ್ಚಾಗಿ ನಿಯಮಿತತೆ ಉಳಿಯುತ್ತದೆ',
          'ಬ್ಯಾಂಕ್ ಬಡ್ಡಿ ಮನ್ನಾ ಮಾಡುತ್ತದೆ',
          'ಕನಿಷ್ಠ ಕಂತು ಕಟ್ಟಬೇಕಾಗಿಲ್ಲ',
        ],
        correctIndex: 1,
        explanation: 'ಮಧ್ಯದಲ್ಲಿ ಬಿಡದೆ ನಿರಂತರವಾಗಿ ಪಾಲಿಸುವ ವಿಧಾನವೇ ಅಂತಿಮವಾಗಿ ಗೆಲ್ಲುತ್ತದೆ.',
      },
    ],
  },
  {
    id: 'inflation-purchasing-power',
    orderLabel: '05. ನಿಜವಾದ ಆದಾಯ',
    title: 'ಹಣದುಬ್ಬರ ಮತ್ತು ಖರೀದಿ ಶಕ್ತಿ',
    subtitle: 'ಸುಮ್ಮನೆ ಇಟ್ಟ ನಗದು ತನ್ನ ಮೌಲ್ಯವನ್ನು ಹೇಗೆ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ ಮತ್ತು ನಿಜವಾದ ಲಾಭ ಎಂದರೇನು.',
    readTime: '3 ನಿಮಿಷದ ಪ್ರಯೋಗ',
    formula: 'ನಿಜವಾದ ಆದಾಯ ≈ ನಾಮಮಾತ್ರ ಆದಾಯ − ಹಣದುಬ್ಬರ ದರ',
    keyTakeaway:
      'ನಿಮ್ಮ ಹಣಕ್ಕೆ 1% ಬಡ್ಡಿ ಸಿಗುತ್ತಿದ್ದು ಬೆಲೆಗಳು ವರ್ಷಕ್ಕೆ 3% ಏರಿದರೆ, ನಿಮ್ಮ ನಿಜವಾದ ಖರೀದಿ ಶಕ್ತಿ ವರ್ಷಕ್ಕೆ 2% ಕಡಿಮೆಯಾಗುತ್ತದೆ.',
    explanation: [
      'ಹಣದುಬ್ಬರ ಎಂದರೆ ಕಾಲಾನಂತರದಲ್ಲಿ ವಸ್ತು ಮತ್ತು ಸೇವೆಗಳ ಬೆಲೆ ಏರಿಕೆ. ಹತ್ತು ವರ್ಷದ ನಂತರದ ₹1,000 ಇಂದಿನಷ್ಟು ವಸ್ತುಗಳನ್ನು ಕೊಳ್ಳಲಾರದು.',
      'ದೀರ್ಘಾವಧಿ ಗುರಿಗಳನ್ನು ಹಣದುಬ್ಬರಕ್ಕೆ ಸರಿಹೊಂದಿಸಿ ಲೆಕ್ಕಹಾಕುವುದು ಮುಖ್ಯ.',
    ],
    simulatorType: 'inflation',
    quiz: [
      {
        id: 'inf-1',
        prompt: 'ಉಳಿತಾಯ ಖಾತೆ 4% ಬಡ್ಡಿ ನೀಡುತ್ತಿದ್ದು ಹಣದುಬ್ಬರ 3% ಇದ್ದರೆ ನಿಜವಾದ ಆದಾಯ ಎಷ್ಟು?',
        options: ['7%', '4%', '1%', '-1%'],
        correctIndex: 2,
        explanation: 'ನಿಜವಾದ ಆದಾಯ = 4% − 3% = 1%.',
      },
      {
        id: 'inf-2',
        prompt: '3% ಹಣದುಬ್ಬರದಲ್ಲಿ 0% ಬಡ್ಡಿ ಖಾತೆಯಲ್ಲಿ 15 ವರ್ಷ ಇಟ್ಟ $10,000 ಗೆ ಏನಾಗುತ್ತದೆ?',
        options: [
          'ಖಾತೆಯ ಸಂಖ್ಯೆ $6,400 ಕ್ಕೆ ಇಳಿಯುತ್ತದೆ',
          'ಮೊತ್ತ $10,000 ಆಗಿಯೇ ಇರುತ್ತದೆ, ಆದರೆ ಖರೀದಿ ಶಕ್ತಿ ಸುಮಾರು 36% ಕುಸಿಯುತ್ತದೆ',
          'ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಬೆಲೆಗೆ ತಕ್ಕಂತೆ ಹೆಚ್ಚುತ್ತದೆ',
          'ಷೇರು ಮಾರುಕಟ್ಟೆಗಿಂತ ಹೆಚ್ಚು ಲಾಭ ನೀಡುತ್ತದೆ',
        ],
        correctIndex: 1,
        explanation: 'ಖಾತೆಯಲ್ಲಿರುವ ಹಣದ ಸಂಖ್ಯೆ ಬದಲಾಗದಿದ್ದರೂ ಬೆಲೆ ಏರಿಕೆಯಿಂದ ಅದರ ಮೌಲ್ಯ ಕಡಿಮೆಯಾಗುತ್ತದೆ.',
      },
      {
        id: 'inf-3',
        prompt: 'ದೀರ್ಘಾವಧಿ ಶಿಕ್ಷಣ ಅಥವಾ ನಿವೃತ್ತಿ ಗುರಿಗಳು ಹಣದುಬ್ಬರಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಆದಾಯವನ್ನು ಏಕೆ ಗುರಿಯಾಗಿಸಬೇಕು?',
        options: [
          'ಭವಿಷ್ಯದಲ್ಲಿ ನಿಜವಾದ ಖರೀದಿ ಶಕ್ತಿಯನ್ನು ಉಳಿಸಿಕೊಳ್ಳಲು ಮತ್ತು ಹೆಚ್ಚಿಸಲು',
          'ಬ್ಯಾಂಕ್ ಶುಲ್ಕ ತಪ್ಪಿಸಲು',
          'ಹಣದುಬ್ಬರ ಕೇವಲ ಐಷಾರಾಮಿ ವಸ್ತುಗಳಿಗೆ ಮಾತ್ರ ಇರುವುದರಿಂದ',
          'ಮಾರುಕಟ್ಟೆ ಏರಿಳಿತ ತಪ್ಪಿಸಲು',
        ],
        correctIndex: 0,
        explanation: 'ಹಣದುಬ್ಬರವನ್ನು ಮೀರಿದ ಆದಾಯ ಮಾತ್ರ ಭವಿಷ್ಯದ ವೆಚ್ಚಗಳನ್ನು ಭರಿಸಬಲ್ಲದು.',
      },
    ],
  },
  {
    id: 'credit-apr',
    orderLabel: '06. ಸಾಲದ ವೆಚ್ಚ',
    title: 'ಕ್ರೆಡಿಟ್ ಬಳಕೆ ಮತ್ತು APR ಬಡ್ಡಿ ವೆಚ್ಚ',
    subtitle: 'ಕೇವಲ ಕನಿಷ್ಠ ಪಾವತಿ ಮಾಡುವುದರಿಂದ ಸಾಲದ ಅವಧಿ ಮತ್ತು ಬಡ್ಡಿ ಹೇಗೆ ಹೆಚ್ಚಾಗುತ್ತದೆ ನೋಡಿ.',
    readTime: '3 ನಿಮಿಷದ ಪ್ರಯೋಗ',
    formula: 'ತಿಂಗಳ ಬಡ್ಡಿ ≈ ಬಾಕಿ ಮೊತ್ತ × (APR / 12)',
    keyTakeaway:
      'ಕ್ರೆಡಿಟ್ ಬಳಕೆಯನ್ನು 30% ಕ್ಕಿಂತ ಕಡಿಮೆ (ಉತ್ತಮವಾಗಿ 10% ಒಳಗೆ) ಇಡುವುದು ಕ್ರೆಡಿಟ್ ಸ್ಕೋರ್ ರಕ್ಷಿಸುತ್ತದೆ; ಪೂರ್ಣ ಬಿಲ್ ಕಟ್ಟುವುದರಿಂದ ಬಡ್ಡಿ ತಪ್ಪಿಸಬಹುದು.',
    explanation: [
      'ಗ್ರೇಸ್ ಅವಧಿಯ ನಂತರ ಉಳಿದ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಬಾಕಿಯ ಮೇಲೆ ಹೆಚ್ಚಿನ ಬಡ್ಡಿ ವಿಧಿಸಲಾಗುತ್ತದೆ.',
      'ಕನಿಷ್ಠ ಪಾವತಿಯು ಕೇವಲ 2%–3% ಆಗಿರುವುದರಿಂದ ಆರಂಭದಲ್ಲಿ ಹೆಚ್ಚಿನ ಹಣ ಬಡ್ಡಿಗೆ ಹೋಗುತ್ತದೆ, ಅಸಲು ಕಡಿಮೆಯಾಗುವುದಿಲ್ಲ.',
    ],
    simulatorType: 'credit',
    quiz: [
      {
        id: 'cr-1',
        prompt: 'ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಮೇಲೆ ಯಾವುದೇ ಬಡ್ಡಿ ಕಟ್ಟದಿರಲು ಏನು ಮಾಡಬೇಕು?',
        options: [
          'ಪ್ರತಿ ತಿಂಗಳು ಗಡುವು ದಿನಾಂಕದೊಳಗೆ ಪೂರ್ಣ ಬಿಲ್ ಮೊತ್ತವನ್ನು ಪಾವತಿಸಬೇಕು',
          'ಕೇವಲ ಕನಿಷ್ಠ ಪಾವತಿ ಮಾಡಿದರೆ ಸಾಕು',
          '95% ಮಿತಿಯನ್ನು ಬಳಸಬೇಕು',
          'ಐದು ಕಾರ್ಡ್‌ಗಳಲ್ಲಿ ಖರ್ಚು ಹಂಚಬೇಕು',
        ],
        correctIndex: 0,
        explanation: 'ಪೂರ್ಣ ಬಿಲ್ ಪಾವತಿಸುವುದರಿಂದ ಬಡ್ಡಿ ರಹಿತ ಅವಧಿ ಉಳಿಯುತ್ತದೆ.',
      },
      {
        id: 'cr-2',
        prompt: 'ಉತ್ತಮ ಕ್ರೆಡಿಟ್ ಸ್ಕೋರ್ ಕಾಪಾಡಲು ಕ್ರೆಡಿಟ್ ಬಳಕೆಯ ಪ್ರಮಾಣ ಎಷ್ಟಿರಬೇಕು?',
        options: ['30% ಕ್ಕಿಂತ ಕಡಿಮೆ (10% ಒಳಗೆ ಇನ್ನೂ ಉತ್ತಮ)', '60%–80%', '100%', '50% ಕ್ಕಿಂತ ಹೆಚ್ಚು'],
        correctIndex: 0,
        explanation: 'ಕಡಿಮೆ ಬಳಕೆಯು ಉತ್ತಮ ಹಣಕಾಸು ಶಿಸ್ತನ್ನು ಸೂಚಿಸುತ್ತದೆ.',
      },
      {
        id: 'cr-3',
        prompt: '24% APR ನಲ್ಲಿ $3,000 ಬಾಕಿ ಇದ್ದರೆ ಮೊದಲ ತಿಂಗಳಲ್ಲಿ ಸುಮಾರು ಎಷ್ಟು ಬಡ್ಡಿ ಬರುತ್ತದೆ?',
        options: ['$6', '$60', '$240', '$720'],
        correctIndex: 1,
        explanation: 'ವಾರ್ಷಿಕ 24% ÷ 12 = ತಿಂಗಳಿಗೆ 2%; $3,000 ರ 2% ಅಂದರೆ $60.',
      },
    ],
  },
];

const HI_CONCEPTS: LiteracyConcept[] = [
  {
    id: 'compound-interest',
    orderLabel: '01. समय और वृद्धि',
    title: 'चक्रवृद्धि ब्याज और समय अवधि',
    subtitle: 'बाद में बड़ी रकम बचाने से बेहतर है समय रहते शुरुआत करना।',
    readTime: '4 मिनट इंटरैक्टिव',
    formula: 'A = P(1 + r/n)^(nt)',
    keyTakeaway:
      'चक्रवृद्धि ब्याज आपके मूलधन और पहले अर्जित ब्याज दोनों पर प्रतिफल देता है, जिससे बाद के वर्षों में तेज़ वृद्धि होती है।',
    explanation: [
      'साधारण ब्याज केवल मूल जमा पर मिलता है, जबकि चक्रवृद्धि ब्याज हर अवधि के लाभ को फिर से जोड़ देता है।',
      'इस सूत्र में समय (t) घातांक में होता है—अक्सर निवेश की अवधि दोगुना करने से मासिक जमा दोगुना करने से अधिक संपत्ति बनती है।',
    ],
    simulatorType: 'compound',
    quiz: [
      {
        id: 'ci-1',
        prompt: 'चक्रवृद्धि ब्याज सूत्र में घातांक में कौन-सा चर होता है जो तेज़ वृद्धि लाता है?',
        options: ['प्रारंभिक जमा (P)', 'समय अवधि (t)', 'मासिक शुल्क', 'कर दर'],
        correctIndex: 1,
        explanation: 'समय (t) घातांक में होता है, इसलिए अधिक वर्ष वृद्धि को तेज़ी से बढ़ाते हैं।',
      },
      {
        id: 'ci-2',
        prompt: '7% वार्षिक चक्रवृद्धि ब्याज पर दूसरे वर्ष की तुलना में 20वें वर्ष में क्या अधिक तेज़ी से बढ़ता है?',
        options: [
          'केवल आपकी मासिक वेतन जमा',
          'पहले से जमा ब्याज पर मिलने वाला ब्याज',
          'महंगाई शुल्क',
          'मूलधन और ब्याज बराबर रहते हैं',
        ],
        correctIndex: 1,
        explanation: '20वें वर्ष तक संचित ब्याज स्वयं हर महीने नया ब्याज पैदा करता है।',
      },
      {
        id: 'ci-3',
        prompt: 'बिना बड़े जोखिम के चक्रवृद्धि ब्याज का अधिकतम लाभ लेने का सबसे भरोसेमंद तरीका क्या है?',
        options: [
          'आय तीन गुना होने तक प्रतीक्षा करना',
          'जितना जल्दी हो सके नियमित बचत शुरू करना',
          'हर दिसंबर में मुनाफा निकाल लेना',
          'जमा की अवधि को अनदेखा करना',
        ],
        correctIndex: 1,
        explanation: 'जल्दी शुरुआत करने से आपके पैसे को बढ़ने की सबसे अधिक अवधि मिलती है।',
      },
    ],
  },
  {
    id: 'rule-50-30-20',
    orderLabel: '02. नकदी प्रवाह ढांचा',
    title: '50 / 30 / 20 बजट नियम',
    subtitle: 'ज़रूरतों, जीवनशैली और भविष्य की सुरक्षा के बीच संतुलन बनाने की रूपरेखा।',
    readTime: '3 मिनट इंटरैक्टिव',
    formula: 'शुद्ध आय = 50% आवश्यकताएं + 30% इच्छाएं + 20% बचत और कर्ज',
    keyTakeaway:
      'आवश्यक खर्चों को 50% के आसपास सीमित रखने से अचानक आने वाले खर्च आपकी बचत को प्रभावित नहीं करते।',
    explanation: [
      'आवश्यकताओं में किराया, राशन, बिजली/पानी बिल, बुनियादी यातायात और स्वास्थ्य सेवा शामिल हैं।',
      'इच्छाओं में बाहर खाना, यात्रा और मनोरंजन आते हैं। शेष 20% आपातकालीन निधि, निवेश और अतिरिक्त कर्ज चुकाने के लिए है।',
    ],
    simulatorType: 'rule503020',
    quiz: [
      {
        id: 'r-1',
        prompt: '50/30/20 नियम के तहत घर का किराया या होम लोन की न्यूनतम किस्त किस श्रेणी में आती है?',
        options: ['इच्छाएं (30%)', 'आवश्यकताएं (50%)', 'बचत (20%)', 'अतिरिक्त आय'],
        correctIndex: 1,
        explanation: 'आवास 50% आवश्यकताओं की श्रेणी का मुख्य हिस्सा है।',
      },
      {
        id: 'r-2',
        prompt: 'यदि निश्चित आवश्यक खर्च शुद्ध आय के 70% तक पहुंच जाएं तो मुख्य जोखिम क्या है?',
        options: [
          'बचत और आपातकालीन सुरक्षा के लिए पैसा नहीं बचता',
          'कर रिफंड बंद हो जाता है',
          'खातों पर ब्याज रुक जाता है',
          'राशन के दाम दोगुने हो जाते हैं',
        ],
        correctIndex: 0,
        explanation: 'ऊंचे निश्चित खर्च बचत और आपातकालीन बफर को दबा देते हैं।',
      },
      {
        id: 'r-3',
        prompt: 'उच्च ब्याज वाले कर्ज पर न्यूनतम से अधिक मूलधन चुकाना किस श्रेणी में आता है?',
        options: ['आवश्यकताएं (50%)', 'इच्छाएं (30%)', 'बचत और कर्ज (20%)', 'मनोरंजन'],
        correctIndex: 2,
        explanation: 'तेज़ी से कर्ज चुकाना शुद्ध संपत्ति बढ़ाता है और 20% श्रेणी में आता है।',
      },
    ],
  },
  {
    id: 'emergency-runway',
    orderLabel: '03. आपातकालीन सुरक्षा',
    title: 'आपातकालीन निधि और नकदी अवधि',
    subtitle: 'कुल आय के बजाय आवश्यक मासिक खर्च के आधार पर सुरक्षित रिजर्व तय करना।',
    readTime: '3 मिनट इंटरैक्टिव',
    formula: 'लक्ष्य निधि = मासिक आवश्यक खर्च × लक्ष्य माह (3–6)',
    keyTakeaway:
      'आय रुकने पर आपके आपातकालीन फंड को केवल आवश्यक खर्च पूरे करने होते हैं, वैकल्पिक शौक नहीं।',
    explanation: [
      'किराया, भोजन, बिल और बीमा जैसे आवश्यक खर्चों से गणना करने पर लक्ष्य जल्दी पूरा होता है।',
      'आपातकालीन नकदी को शेयर बाजार के बजाय सुरक्षित और तुरंत निकालने योग्य बचत खाते में रखें।',
    ],
    simulatorType: 'emergency',
    quiz: [
      {
        id: 'ef-1',
        prompt: 'आपातकालीन निधि तय करते समय 3 से 6 महीने को किस राशि से गुणा करना चाहिए?',
        options: [
          'कर-पूर्व सकल वेतन',
          'मासिक आवश्यक जीवन खर्च (Needs)',
          'यात्रा और रेस्तरां खर्च',
          'वार्षिक बोनस',
        ],
        correctIndex: 1,
        explanation: 'संकट के समय हम वैकल्पिक खर्च रोककर केवल आवश्यक ज़रूरतें पूरी करते हैं।',
      },
      {
        id: 'ef-2',
        prompt: '4 महीने की आपातकालीन निधि रखने के लिए सबसे सही स्थान कौन-सा है?',
        options: [
          'तुरंत निकासी योग्य बचत खाता',
          'अचल संपत्ति',
          'एक जोखिम भरा शेयर',
          '10 साल का लॉक बॉन्ड',
        ],
        correctIndex: 0,
        explanation: 'आपातकालीन पैसा सुरक्षित और तुरंत उपलब्ध होना चाहिए।',
      },
      {
        id: 'ef-3',
        prompt: '3 महीने के बजाय 6 से 9 महीने की निधि किसे अधिक ज़रूरी होती है?',
        options: [
          'अनिश्चित फ्रीलांस आय या एकल-आय वाले परिवार को',
          'जिसका कोई निश्चित खर्च न हो',
          'जिस पर 24% क्रेडिट कार्ड कर्ज हो',
          'जिसके पास दो पेंशन हों',
        ],
        correctIndex: 0,
        explanation: 'अस्थिर आय वालों को आय अंतर से बचने के लिए बड़ा बफर चाहिए।',
      },
    ],
  },
  {
    id: 'debt-strategies',
    orderLabel: '04. कर्ज रणनीति',
    title: 'कर्ज मुक्ति: एवलांच बनाम स्नोबॉल',
    subtitle: 'ब्याज बचत और छोटे कर्ज जल्दी खत्म करने के मनोबल की तुलना करें।',
    readTime: '4 मिनट इंटरैक्टिव',
    formula: 'एवलांच: सबसे ऊंचा APR पहले  |  स्नोबॉल: सबसे छोटी राशि पहले',
    keyTakeaway:
      'एवलांच तरीका गणितीय रूप से सबसे कम ब्याज दिलाता है; स्नोबॉल तरीका छोटे खाते जल्दी बंद कर प्रेरणा देता है।',
    explanation: [
      'दोनों तरीकों में सभी खातों का न्यूनतम भुगतान करते हुए अतिरिक्त पैसा एक लक्ष्य कर्ज में डालते हैं। एक कर्ज खत्म होने पर उसकी किस्त अगले कर्ज में जुड़ जाती है।',
      'यदि किसी कर्ज की ब्याज दर बहुत ऊंची है तो एवलांच चुनें; जल्दी जीत का उत्साह चाहिए तो स्नोबॉल चुनें।',
    ],
    simulatorType: 'debt',
    quiz: [
      {
        id: 'ds-1',
        prompt: 'किस रणनीति में कुल ब्याज हमेशा सबसे कम देना पड़ता है?',
        options: ['डेट स्नोबॉल', 'डेट एवलांच', 'केवल न्यूनतम भुगतान', 'सबसे बड़ा कर्ज पहले'],
        correctIndex: 1,
        explanation: 'सबसे ऊंचे APR वाले कर्ज को पहले चुकाने से महंगे ब्याज की बचत तुरंत होती है।',
      },
      {
        id: 'ds-2',
        prompt: 'एक कर्ज पूरा चुकने के बाद उसकी न्यूनतम किस्त का क्या करना चाहिए?',
        options: [
          'उसे अगले लक्ष्य कर्ज के अतिरिक्त भुगतान में जोड़ दें',
          'उसे खर्च कर दें',
          'बाकी कर्ज पर ब्याज 0% हो जाता है',
          'वह रद्द हो जाती है',
        ],
        correctIndex: 0,
        explanation: 'बची हुई किस्तों को आगे जोड़ने से कर्ज चुकाने की रफ्तार तेज़ी से बढ़ती है।',
      },
      {
        id: 'ds-3',
        prompt: 'कई सलाहकार शुरुआती लोगों को डेट स्नोबॉल क्यों सुझाते हैं?',
        options: [
          'यह टैक्स कम करता है',
          'जल्दी खाता बंद होने से आत्मविश्वास और निरंतरता बनी रहती है',
          'बैंक छोटे कर्ज पर ब्याज माफ करते हैं',
          'न्यूनतम भुगतान नहीं करना पड़ता',
        ],
        correctIndex: 1,
        explanation: 'नियमित रूप से टिके रहना अधूरी आदर्श योजना से बेहतर होता है।',
      },
    ],
  },
  {
    id: 'inflation-purchasing-power',
    orderLabel: '05. वास्तविक प्रतिफल',
    title: 'महंगाई और वास्तविक क्रय शक्ति',
    subtitle: 'जानें कि खाली पड़ा पैसा मूल्य क्यों खोता है और वास्तविक लाभ कैसे मापा जाता है।',
    readTime: '3 मिनट इंटरैक्टिव',
    formula: 'वास्तविक प्रतिफल ≈ नाममात्र प्रतिफल − महंगाई दर',
    keyTakeaway:
      'यदि आपकी नकदी 1% कमाती है और कीमतें 3% बढ़ती हैं, तो आपकी वास्तविक क्रय शक्ति हर साल लगभग 2% घटती है।',
    explanation: [
      'महंगाई समय के साथ वस्तुओं और सेवाओं की कीमतों में लगातार वृद्धि को दर्शाती है।',
      'दीर्घकालिक लक्ष्यों का मूल्यांकन महंगाई-समायोजित (वास्तविक) आधार पर करना आवश्यक है।',
    ],
    simulatorType: 'inflation',
    quiz: [
      {
        id: 'inf-1',
        prompt: 'यदि बचत खाते पर 4% ब्याज मिलता है और महंगाई 3% है, तो अनुमानित वास्तविक प्रतिफल क्या है?',
        options: ['7%', '4%', '1%', '-1%'],
        correctIndex: 2,
        explanation: 'वास्तविक प्रतिफल ≈ 4% − 3% = 1%।',
      },
      {
        id: 'inf-2',
        prompt: '3% वार्षिक महंगाई के दौरान 0% ब्याज खाते में 15 साल रखे $10,000 का क्या होगा?',
        options: [
          'खाते की संख्या $6,400 हो जाएगी',
          'राशि $10,000 ही रहेगी, पर इसकी क्रय शक्ति लगभग 36% घट जाएगी',
          'यह अपने आप बढ़ जाएगी',
          'यह शेयर बाजार को हरा देगी',
        ],
        correctIndex: 1,
        explanation: 'नकदी की संख्या वही रहती है, लेकिन बढ़ती कीमतें उसकी खरीद क्षमता घटा देती हैं।',
      },
      {
        id: 'inf-3',
        prompt: 'दीर्घकालिक शिक्षा या सेवानिवृत्ति लक्ष्यों में महंगाई से अधिक प्रतिफल क्यों जरूरी है?',
        options: [
          'भविष्य में वास्तविक क्रय शक्ति सुरक्षित रखने और बढ़ाने के लिए',
          'बैंक शुल्क से बचने के लिए',
          'क्योंकि महंगाई केवल विलासिता पर लागू होती है',
          'बाजार के उतार-चढ़ाव को रोकने के लिए',
        ],
        correctIndex: 0,
        explanation: 'महंगाई से आगे रहने वाला प्रतिफल ही भविष्य के खर्च पूरे कर सकता है।',
      },
    ],
  },
  {
    id: 'credit-apr',
    orderLabel: '06. उधार की लागत',
    title: 'क्रेडिट उपयोग और APR ब्याज लागत',
    subtitle: 'देखें कि केवल न्यूनतम भुगतान करने से समय और ब्याज लागत कई गुना कैसे बढ़ते हैं।',
    readTime: '3 मिनट इंटरैक्टिव',
    formula: 'मासिक ब्याज ≈ बकाया राशि × (APR / 12)',
    keyTakeaway:
      'क्रेडिट उपयोग 30% से कम (आदर्श रूप से 10% से नीचे) रखना स्कोर की रक्षा करता है, और पूरा बिल चुकाने से ब्याज नहीं लगता।',
    explanation: [
      'ग्रेस पीरियड के बाद बकाया क्रेडिट कार्ड राशि पर ऊंचा चक्रवृद्धि ब्याज लगता है।',
      'न्यूनतम भुगतान केवल 2%–3% होता है, जिससे शुरुआती भुगतान का बड़ा हिस्सा केवल ब्याज में चला जाता है।',
    ],
    simulatorType: 'credit',
    quiz: [
      {
        id: 'cr-1',
        prompt: 'क्रेडिट कार्ड पर किसी भी ब्याज से बचने का सही तरीका क्या है?',
        options: [
          'हर महीने देय तिथि से पहले पूरा स्टेटमेंट बैलेंस चुकाएं',
          'केवल न्यूनतम भुगतान समय पर करें',
          '95% सीमा का उपयोग करें',
          'पांच कार्डों में खर्च बांटें',
        ],
        correctIndex: 0,
        explanation: 'पूरा स्टेटमेंट बैलेंस चुकाने से ब्याज-मुक्त अवधि बनी रहती है।',
      },
      {
        id: 'cr-2',
        prompt: 'अच्छे क्रेडिट स्कोर के लिए क्रेडिट उपयोग अनुपात कितना होना चाहिए?',
        options: ['30% से कम (और आदर्श रूप से 10% से नीचे)', '60% से 80%', '100%', '50% से अधिक'],
        correctIndex: 0,
        explanation: 'कम उपयोग अच्छे वित्तीय अनुशासन का संकेत देता है।',
      },
      {
        id: 'cr-3',
        prompt: '24% APR पर $3,000 के बकाये पर पहले महीने में लगभग कितना ब्याज लगेगा?',
        options: ['$6', '$60', '$240', '$720'],
        correctIndex: 1,
        explanation: '24% वार्षिक ÷ 12 = 2% प्रतिमाह; $3,000 का 2% यानी $60।',
      },
    ],
  },
];

export function getLocalizedConcepts(language: LanguageCode): LiteracyConcept[] {
  if (language === 'kn') return KN_CONCEPTS;
  if (language === 'hi') return HI_CONCEPTS;
  return LITERACY_CONCEPTS;
}
