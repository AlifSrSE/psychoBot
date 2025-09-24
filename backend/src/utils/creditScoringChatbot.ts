export interface ChatbotQuestion {
  id: string;
  segment: number;
  segmentName: string;
  question: string;
  variable: string;
  options: string[] | Array<{ label: string; points: number }>;
  inputType?: 'text' | 'numeric' | 'select';
  required?: boolean;
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
  };
}

export interface ChatbotSegment {
  segment: number;
  name: string;
  questions: ChatbotQuestion[];
}

export interface ChatbotResponse {
  questionId: string;
  segment: number;
  variable: string;
  answer: string | number;
  timestamp: Date;
}

export interface ChatbotSession {
  sessionId: string;
  borrowerId: string;
  applicationId?: string;
  currentSegment: number;
  currentQuestionIndex: number;
  responses: ChatbotResponse[];
  status: 'in_progress' | 'completed' | 'abandoned';
  startedAt: Date;
  completedAt?: Date;
  scores?: {
    dataPointsScore: number;
    creditRatiosScore: number;
    borrowerAttributesScore: number;
    psychometricScore: number;
    totalScore: number;
    grade: 'A' | 'B' | 'C' | 'R';
  };
}

// Credit Scoring Chatbot Flow Definition
export const CREDIT_SCORING_CHATBOT_FLOW: ChatbotSegment[] = [
  {
    segment: 1,
    name: "Basic Profile & Financial Discipline",
    questions: [
      {
        id: "Q1_1",
        segment: 1,
        segmentName: "Basic Profile & Financial Discipline",
        question: "Let's start with your past loans. Who did you usually borrow from (Supplier, MFI, NBFI, Bank, Drutoloan)?",
        variable: "fi_nature",
        options: ["Supplier", "MFI", "NBFI", "Bank", "Drutoloan"],
        inputType: "select",
        required: true
      },
      {
        id: "Q1_2",
        segment: 1,
        segmentName: "Basic Profile & Financial Discipline",
        question: "Roughly what percentage of your last loan have you already repaid? (10%, 25%, 50%, 70%, 90%)",
        variable: "repayment_percent",
        options: ["10%", "25%", "50%", "70%", "90%"],
        inputType: "select",
        required: true
      },
      {
        id: "Q1_3",
        segment: 1,
        segmentName: "Basic Profile & Financial Discipline",
        question: "How was your payment history — on-time, overdue by a few days, or defaulted?",
        variable: "default_status",
        options: ["On-time", "Overdue <3 days", "Overdue <7 days", "Default/NPL"],
        inputType: "select",
        required: true
      }
    ]
  },
  {
    segment: 2,
    name: "Rent & Transactions",
    questions: [
      {
        id: "Q2_1",
        segment: 2,
        segmentName: "Rent & Transactions",
        question: "In the last 6 months, did you pay rent before the 15th of each month?",
        variable: "rent_pay_date",
        options: ["Yes", "No"],
        inputType: "select",
        required: true
      },
      {
        id: "Q2_2",
        segment: 2,
        segmentName: "Rent & Transactions",
        question: "How much money went through your bank in the last 12 months?",
        variable: "bank_txn_volume",
        options: ["More than 500,000 BDT", "250,000-500,000 BDT", "Less than 250,000 BDT"],
        inputType: "select",
        required: true
      },
      {
        id: "Q2_3",
        segment: 2,
        segmentName: "Rent & Transactions",
        question: "What is your average monthly MFS transaction?",
        variable: "mfs_txn_volume",
        options: ["50,000+ BDT", "Below 50,000 BDT"],
        inputType: "select",
        required: true
      }
    ]
  },
  {
    segment: 3,
    name: "Business Type & Operations",
    questions: [
      {
        id: "Q3_1",
        segment: 3,
        segmentName: "Business Type & Operations",
        question: "What type of business do you run?",
        variable: "business_type",
        options: ["Grocery", "Medicine", "Restaurant", "Salon", "Mobile Shop", "Other"],
        inputType: "select",
        required: true
      },
      {
        id: "Q3_2",
        segment: 3,
        segmentName: "Business Type & Operations",
        question: "Are you a wholesaler or retailer?",
        variable: "seller_type",
        options: ["Wholesaler", "Retailer"],
        inputType: "select",
        required: true
      },
      {
        id: "Q3_3",
        segment: 3,
        segmentName: "Business Type & Operations",
        question: "What is your current inventory value?",
        variable: "inventory_value",
        options: ["Above 10 lakh", "Around 6 lakh", "Around 4 lakh", "Less than 4 lakh"],
        inputType: "select",
        required: true
      }
    ]
  },
  {
    segment: 4,
    name: "Sales & Expenses",
    questions: [
      {
        id: "Q4_1",
        segment: 4,
        segmentName: "Sales & Expenses",
        question: "What is your average daily sales?",
        variable: "avg_daily_sales",
        options: ["Above 35,000", "Around 20,000", "Around 7,000", "Less than 7,000"],
        inputType: "select",
        required: true
      },
      {
        id: "Q4_2",
        segment: 4,
        segmentName: "Sales & Expenses",
        question: "How much did you sell last month?",
        variable: "last_month_sales",
        options: ["Above 10 lakh", "Around 6 lakh", "Around 3 lakh", "Less than 3 lakh"],
        inputType: "select",
        required: true
      },
      {
        id: "Q4_3",
        segment: 4,
        segmentName: "Sales & Expenses",
        question: "Did you have other income last month?",
        variable: "other_income",
        options: ["Above 100,000", "Around 50,000", "Around 30,000", "No other income"],
        inputType: "select",
        required: true
      },
      {
        id: "Q4_4",
        segment: 4,
        segmentName: "Sales & Expenses",
        question: "What percentage of your revenue went to expenses?",
        variable: "total_expense",
        options: ["<30%", "30–40%", "40–50%", ">50%"],
        inputType: "select",
        required: true
      }
    ]
  },
  {
    segment: 5,
    name: "Compliance & Stability",
    questions: [
      {
        id: "Q5_1",
        segment: 5,
        segmentName: "Compliance & Stability",
        question: "How much of your monthly income goes to personal expenses?",
        variable: "personal_expense",
        options: ["<30%", "30–40%", "40–50%", ">50%"],
        inputType: "select",
        required: true
      },
      {
        id: "Q5_2",
        segment: 5,
        segmentName: "Compliance & Stability",
        question: "Are you in the same line of business as before?",
        variable: "previous_occupation",
        options: ["Same", "Different"],
        inputType: "select",
        required: true
      },
      {
        id: "Q5_3",
        segment: 5,
        segmentName: "Compliance & Stability",
        question: "Do you live in a permanent or temporary house, and for how many years?",
        variable: "residency_status",
        options: ["Permanent 10+ yrs", "Permanent 5+ yrs", "Temporary"],
        inputType: "select",
        required: true
      },
      {
        id: "Q5_4",
        segment: 5,
        segmentName: "Compliance & Stability",
        question: "What kind of guarantor do you have?",
        variable: "guarantor_category",
        options: ["Strong", "Medium", "Weak"],
        inputType: "select",
        required: true
      },
      {
        id: "Q5_5",
        segment: 5,
        segmentName: "Compliance & Stability",
        question: "How many years have you been running this business?",
        variable: "years_operation",
        options: ["10+ years", "5+ years", "<5 years"],
        inputType: "select",
        required: true
      },
      {
        id: "Q5_6",
        segment: 5,
        segmentName: "Compliance & Stability",
        question: "How old is your trade license?",
        variable: "trade_license_age",
        options: ["4+ years", "2+ years", "Less than 2 years"],
        inputType: "select",
        required: true
      },
      {
        id: "Q5_7",
        segment: 5,
        segmentName: "Compliance & Stability",
        question: "Is your rent deed period at least 3 years?",
        variable: "rent_deed_period",
        options: ["Yes", "No"],
        inputType: "select",
        required: true
      },
      {
        id: "Q5_8",
        segment: 5,
        segmentName: "Compliance & Stability",
        question: "Did you pay rent advance of at least 5 lakh?",
        variable: "rent_advance",
        options: ["Yes", "No"],
        inputType: "select",
        required: true
      }
    ]
  },
  {
    segment: 6,
    name: "Financial Ratios",
    questions: [
      {
        id: "Q6_1",
        segment: 6,
        segmentName: "Financial Ratios",
        question: "What was your gross profit and total revenue last month?",
        variable: "gross_profit_total_revenue",
        options: [],
        inputType: "text",
        required: true,
        validation: {
          pattern: "^\\d+\\s*,\\s*\\d+$" // Format: "number, number"
        }
      },
      {
        id: "Q6_2",
        segment: 6,
        segmentName: "Financial Ratios",
        question: "How much do you pay monthly in installments?",
        variable: "monthly_installment",
        options: [],
        inputType: "numeric",
        required: true,
        validation: {
          min: 0
        }
      },
      {
        id: "Q6_3",
        segment: 6,
        segmentName: "Financial Ratios",
        question: "What is your total outstanding debt and total value of business assets?",
        variable: "total_debt_total_assets",
        options: [],
        inputType: "text",
        required: true,
        validation: {
          pattern: "^\\d+\\s*,\\s*\\d+$" // Format: "number, number"
        }
      },
      {
        id: "Q6_4",
        segment: 6,
        segmentName: "Financial Ratios",
        question: "What is your monthly interest payment (all loans combined)?",
        variable: "monthly_interest_payment",
        options: [],
        inputType: "numeric",
        required: true,
        validation: {
          min: 0
        }
      },
      {
        id: "Q6_5",
        segment: 6,
        segmentName: "Financial Ratios",
        question: "How much cash or daily sales equivalent do you usually have on hand?",
        variable: "cash_equivalent",
        options: [],
        inputType: "numeric",
        required: true,
        validation: {
          min: 0
        }
      }
    ]
  },
  {
    segment: 7,
    name: "5C Borrower Attributes",
    questions: [
      {
        id: "Q7_1",
        segment: 7,
        segmentName: "5C Borrower Attributes",
        question: "Do you think your credit history is strong, average, or weak?",
        variable: "credit_history_score",
        options: ["Strong", "Average", "Weak"],
        inputType: "select",
        required: true
      },
      {
        id: "Q7_2",
        segment: 7,
        segmentName: "5C Borrower Attributes",
        question: "How would a field officer rate your trustworthiness?",
        variable: "personal_traits_score",
        options: ["Strong", "Medium", "Weak"],
        inputType: "select",
        required: true
      },
      {
        id: "Q7_3",
        segment: 7,
        segmentName: "5C Borrower Attributes",
        question: "How secure is your collateral?",
        variable: "collateral_value",
        options: ["High", "Medium", "Low"],
        inputType: "select",
        required: true
      },
      {
        id: "Q7_4",
        segment: 7,
        segmentName: "5C Borrower Attributes",
        question: "Are you a wholesaler or retailer?",
        variable: "seller_type_score",
        options: ["Wholesaler", "Retailer"],
        inputType: "select",
        required: true
      },
      {
        id: "Q7_5",
        segment: 7,
        segmentName: "5C Borrower Attributes",
        question: "What is your business type risk level?",
        variable: "business_condition_score",
        options: ["Low", "Medium", "High"],
        inputType: "select",
        required: true
      }
    ]
  },
  {
    segment: 8,
    name: "Psychometric Test",
    questions: [
      {
        id: "Q8_1",
        segment: 8,
        segmentName: "Psychometric Test",
        question: "When you have to meet someone at 9 AM, when do you usually arrive?",
        variable: "psychometric_q1_score",
        options: [
          { label: "Before 9, I like to be early", points: 20 },
          { label: "Around 9, give or take a few minutes", points: 15 },
          { label: "Usually after 9, I'm often late", points: 5 }
        ],
        inputType: "select",
        required: true
      },
      {
        id: "Q8_2",
        segment: 8,
        segmentName: "Psychometric Test",
        question: "If you suddenly receive BDT 5,000 as a gift, what would you do first?",
        variable: "psychometric_q2_score",
        options: [
          { label: "Save most of it, spend a little", points: 20 },
          { label: "Spend it on something I wanted", points: 12 },
          { label: "Treat friends/family immediately", points: 6 }
        ],
        inputType: "select",
        required: true
      },
      {
        id: "Q8_3",
        segment: 8,
        segmentName: "Psychometric Test",
        question: "If you borrowed a friend's item and accidentally damaged it, what would you do?",
        variable: "psychometric_q3_score",
        options: [
          { label: "Tell them immediately and replace it", points: 20 },
          { label: "Tell them but not replace unless they ask", points: 12 },
          { label: "Stay quiet and hope they don't notice", points: 5 }
        ],
        inputType: "select",
        required: true
      },
      {
        id: "Q8_4",
        segment: 8,
        segmentName: "Psychometric Test",
        question: "If your electricity bill suddenly doubled one month, what would you do?",
        variable: "psychometric_q4_score",
        options: [
          { label: "Adjust other expenses to pay it", points: 20 },
          { label: "Delay paying until I arrange money", points: 12 },
          { label: "Complain first, worry later", points: 6 }
        ],
        inputType: "select",
        required: true
      },
      {
        id: "Q8_5",
        segment: 8,
        segmentName: "Psychometric Test",
        question: "What's one thing you want to achieve in the next 6 months?",
        variable: "psychometric_q5_score",
        options: [
          { label: "Save money or grow my business/family security", points: 20 },
          { label: "Buy something I've wanted for a while", points: 12 },
          { label: "Haven't thought that far ahead", points: 5 }
        ],
        inputType: "select",
        required: true
      }
    ]
  }
];

// Helper functions
export function getCurrentQuestion(session: ChatbotSession): ChatbotQuestion | null {
  const segment = CREDIT_SCORING_CHATBOT_FLOW.find(s => s.segment === session.currentSegment);
  if (!segment || session.currentQuestionIndex >= segment.questions.length) {
    return null;
  }
  return segment.questions[session.currentQuestionIndex];
}

export function getNextQuestion(session: ChatbotSession): ChatbotQuestion | null {
  const currentQuestion = getCurrentQuestion(session);
  if (!currentQuestion) {
    return null;
  }

  const currentSegment = CREDIT_SCORING_CHATBOT_FLOW.find(s => s.segment === session.currentSegment);
  if (!currentSegment) {
    return null;
  }

  const nextQuestionIndex = session.currentQuestionIndex + 1;
  if (nextQuestionIndex < currentSegment.questions.length) {
    return currentSegment.questions[nextQuestionIndex];
  }

  // Move to next segment
  const nextSegment = CREDIT_SCORING_CHATBOT_FLOW.find(s => s.segment === session.currentSegment + 1);
  if (nextSegment && nextSegment.questions.length > 0) {
    return nextSegment.questions[0];
  }

  return null;
}

export function isSessionComplete(session: ChatbotSession): boolean {
  const totalQuestions = CREDIT_SCORING_CHATBOT_FLOW.reduce((total, segment) => total + segment.questions.length, 0);
  return session.responses.length >= totalQuestions;
}

export function calculateSegmentProgress(session: ChatbotSession): number {
  const totalQuestions = CREDIT_SCORING_CHATBOT_FLOW.reduce((total, segment) => total + segment.questions.length, 0);
  return Math.round((session.responses.length / totalQuestions) * 100);
}

export function validateAnswer(question: ChatbotQuestion, answer: string | number): { isValid: boolean; error?: string } {
  if (question.required && (!answer || answer === '')) {
    return { isValid: false, error: 'This question is required' };
  }

  if (question.inputType === 'numeric') {
    const numAnswer = typeof answer === 'string' ? parseFloat(answer) : answer;
    if (isNaN(numAnswer)) {
      return { isValid: false, error: 'Please enter a valid number' };
    }
    if (question.validation?.min !== undefined && numAnswer < question.validation.min) {
      return { isValid: false, error: `Value must be at least ${question.validation.min}` };
    }
    if (question.validation?.max !== undefined && numAnswer > question.validation.max) {
      return { isValid: false, error: `Value must be at most ${question.validation.max}` };
    }
  }

  if (question.inputType === 'text' && question.validation?.pattern) {
    const regex = new RegExp(question.validation.pattern);
    if (!regex.test(answer.toString())) {
      return { isValid: false, error: 'Please enter the answer in the correct format' };
    }
  }

  return { isValid: true };
}

export function parseNumericPair(value: string): { first: number; second: number } | null {
  const parts = value.split(',').map(p => parseFloat(p.trim()));
  if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
    return { first: parts[0], second: parts[1] };
  }
  return null;
}

// Scoring calculation functions
export interface CreditScoringInputs {
  fi_nature: string;
  repayment_percent: string;
  default_status: string;
  rent_pay_date: string;
  bank_txn_volume: string;
  mfs_txn_volume: string;
  business_type: string;
  seller_type: string;
  inventory_value: string;
  avg_daily_sales: string;
  last_month_sales: string;
  other_income: string;
  total_expense: string;
  personal_expense: string;
  previous_occupation: string;
  residency_status: string;
  guarantor_category: string;
  years_operation: string;
  trade_license_age: string;
  rent_deed_period: string;
  rent_advance: string;
  gross_profit: number;
  total_revenue: number;
  monthly_installment: number;
  total_debt: number;
  total_assets: number;
  monthly_interest_payment: number;
  cash_equivalent: number;
  credit_history_score: string;
  personal_traits_score: string;
  collateral_value: string;
  seller_type_score: string;
  business_condition_score: string;
  psychometric_q1_score: number;
  psychometric_q2_score: number;
  psychometric_q3_score: number;
  psychometric_q4_score: number;
  psychometric_q5_score: number;
}

export function calculateDataPointsScore(inputs: Partial<CreditScoringInputs>): number {
  let score = 0;

  // Financial Discipline (35 points)
  if (inputs.fi_nature) {
    const fiScores: Record<string, number> = {
      'Supplier': 5, 'MFI': 6, 'NBFI': 8, 'Bank': 9, 'Drutoloan': 10
    };
    score += fiScores[inputs.fi_nature] || 0;
  }

  if (inputs.repayment_percent) {
    const repaymentScores: Record<string, number> = {
      '10%': 1, '25%': 2, '50%': 3, '70%': 4, '90%': 5
    };
    score += repaymentScores[inputs.repayment_percent] || 0;
  }

  if (inputs.default_status) {
    const defaultScores: Record<string, number> = {
      'On-time': 10, 'Overdue <3 days': 7, 'Overdue <7 days': 5, 'Default/NPL': 0
    };
    score += defaultScores[inputs.default_status] || 0;
  }

  if (inputs.rent_pay_date === 'Yes') score += 2;
  if (inputs.bank_txn_volume === 'More than 500,000 BDT') score += 2;
  else if (inputs.bank_txn_volume === '250,000-500,000 BDT') score += 1;
  if (inputs.mfs_txn_volume === '50,000+ BDT') score += 1;

  // Business Performance (45 points)
  if (inputs.seller_type === 'Wholesaler') score += 2;
  else if (inputs.seller_type === 'Retailer') score += 1;

  if (inputs.inventory_value === 'Above 10 lakh') score += 5;
  else if (inputs.inventory_value === 'Around 6 lakh') score += 3;
  else if (inputs.inventory_value === 'Around 4 lakh') score += 2;

  if (inputs.avg_daily_sales === 'Above 35,000') score += 5;
  else if (inputs.avg_daily_sales === 'Around 20,000') score += 3;
  else if (inputs.avg_daily_sales === 'Around 7,000') score += 2;

  if (inputs.last_month_sales === 'Above 10 lakh') score += 4;
  else if (inputs.last_month_sales === 'Around 6 lakh') score += 3;
  else if (inputs.last_month_sales === 'Around 3 lakh') score += 1;

  if (inputs.other_income === 'Above 100,000') score += 3;
  else if (inputs.other_income === 'Around 50,000') score += 2;
  else if (inputs.other_income === 'Around 30,000') score += 1;

  if (inputs.total_expense === '<30%') score += 3;
  else if (inputs.total_expense === '30–40%') score += 2;
  else if (inputs.total_expense === '40–50%') score += 1;

  // Compliance (20 points)
  if (inputs.personal_expense === '<30%') score += 2;
  else if (inputs.personal_expense === '30–40%') score += 1;

  if (inputs.previous_occupation === 'Same') score += 1;
  if (inputs.residency_status?.includes('Permanent')) score += 3;

  if (inputs.guarantor_category === 'Strong') score += 4;
  else if (inputs.guarantor_category === 'Medium') score += 2;

  if (inputs.years_operation === '10+ years') score += 3;
  else if (inputs.years_operation === '5+ years') score += 1;

  if (inputs.trade_license_age === '4+ years') score += 2;
  else if (inputs.trade_license_age === '2+ years') score += 1;

  if (inputs.rent_deed_period === 'Yes') score += 1;
  if (inputs.rent_advance === 'Yes') score += 2;

  return Math.min(Math.max(score, 0), 100);
}

export function calculateCreditRatiosScore(inputs: Partial<CreditScoringInputs>): number {
  const {
    gross_profit = 0,
    total_revenue = 1,
    monthly_installment = 0,
    total_debt = 0,
    total_assets = 1,
    monthly_interest_payment = 0,
    cash_equivalent = 0
  } = inputs;

  let score = 0;

  // Profitability (22 points)
  const profitabilityRatio = (gross_profit / total_revenue) * 100;
  if (profitabilityRatio >= 10) score += 22;
  else if (profitabilityRatio >= 8) score += 13;

  // Debt Burden (20 points)
  const debtBurdenRatio = (monthly_installment / gross_profit) * 100;
  if (debtBurdenRatio <= 50) score += 20;
  else if (debtBurdenRatio <= 60) score += 12;

  // Leverage (18 points)
  const leverageRatio = (total_debt / total_assets) * 100;
  if (leverageRatio <= 45) score += 18;
  else if (leverageRatio <= 60) score += 10;

  // Interest Income (12 points)
  const interestIncomeRatio = (monthly_interest_payment / gross_profit) * 100;
  if (interestIncomeRatio <= 8) score += 12;
  else if (interestIncomeRatio <= 10) score += 7;

  // Liquidity (16 points)
  const liquidityRatio = cash_equivalent / monthly_installment;
  if (liquidityRatio >= 35) score += 16;
  else if (liquidityRatio >= 20) score += 9;

  // Current Ratio (12 points)
  const currentRatio = (monthly_installment / gross_profit) * 100;
  if (currentRatio <= 45) score += 12;
  else if (currentRatio <= 60) score += 7;

  return Math.min(Math.max(score, 0), 100);
}

export function calculateBorrowerAttributesScore(inputs: Partial<CreditScoringInputs>): number {
  let score = 0;

  // Character (25 points)
  if (inputs.credit_history_score === 'Strong') score += 8;
  else if (inputs.credit_history_score === 'Average') score += 5;
  else if (inputs.credit_history_score === 'Weak') score += 2;

  if (inputs.personal_traits_score === 'Strong') score += 8;
  else if (inputs.personal_traits_score === 'Medium') score += 5;
  else if (inputs.personal_traits_score === 'Weak') score += 2;

  // Capital (15 points)
  if (inputs.inventory_value === 'Above 10 lakh') score += 5;
  else if (inputs.inventory_value === 'Around 6 lakh') score += 3;
  else if (inputs.inventory_value === 'Around 4 lakh') score += 2;

  if (inputs.rent_advance === 'Yes') score += 2.5;

  // Capacity (30 points)
  if (inputs.avg_daily_sales === 'Above 35,000') score += 3;
  else if (inputs.avg_daily_sales === 'Around 20,000') score += 2;
  else if (inputs.avg_daily_sales === 'Around 7,000') score += 1;

  if (inputs.last_month_sales === 'Above 10 lakh') score += 3;
  else if (inputs.last_month_sales === 'Around 6 lakh') score += 2;
  else if (inputs.last_month_sales === 'Around 3 lakh') score += 1;

  if (inputs.other_income === 'Above 100,000') score += 3;
  else if (inputs.other_income === 'Around 50,000') score += 2;
  else if (inputs.other_income === 'Around 30,000') score += 1;

  if (inputs.total_expense === '<30%') score += 3;
  else if (inputs.total_expense === '30–40%') score += 2;
  else if (inputs.total_expense === '40–50%') score += 1;

  if (inputs.personal_expense === '<30%') score += 3;
  else if (inputs.personal_expense === '30–40%') score += 2;
  else if (inputs.personal_expense === '40–50%') score += 1;

  // Collateral (25 points)
  if (inputs.collateral_value === 'High') score += 10;
  else if (inputs.collateral_value === 'Medium') score += 5;

  if (inputs.guarantor_category === 'Strong') score += 10;
  else if (inputs.guarantor_category === 'Medium') score += 5;

  if (inputs.residency_status?.includes('Permanent')) score += 7;

  // Conditions (5 points)
  if (inputs.seller_type_score === 'Wholesaler') score += 2;
  else if (inputs.seller_type_score === 'Retailer') score += 1;

  if (inputs.business_condition_score === 'Low') score += 3;
  else if (inputs.business_condition_score === 'Medium') score += 2;
  else if (inputs.business_condition_score === 'High') score += 1;

  return Math.min(Math.max(score, 0), 100);
}

export function calculatePsychometricScore(inputs: Partial<CreditScoringInputs>): number {
  const {
    psychometric_q1_score = 0,
    psychometric_q2_score = 0,
    psychometric_q3_score = 0,
    psychometric_q4_score = 0,
    psychometric_q5_score = 0
  } = inputs;

  const totalScore = psychometric_q1_score + psychometric_q2_score + psychometric_q3_score + psychometric_q4_score + psychometric_q5_score;

  // Normalize to 0-100 scale (max possible is 100)
  return Math.min(Math.max(totalScore, 0), 100);
}

export function calculateFinalCreditScore(inputs: CreditScoringInputs): {
  totalScore: number;
  grade: 'A' | 'B' | 'C' | 'R';
  componentBreakdown: {
    dataPoints: number;
    creditRatios: number;
    borrowerAttributes: number;
    psychometric: number;
  };
} {
  const dataPointsScore = calculateDataPointsScore(inputs);
  const creditRatiosScore = calculateCreditRatiosScore(inputs);
  const borrowerAttributesScore = calculateBorrowerAttributesScore(inputs);
  const psychometricScore = calculatePsychometricScore(inputs);

  // Calculate weighted score: 0.48*5C + 0.3*DP + 0.2*CR + 0.02*PS
  const totalScore = (
    0.48 * borrowerAttributesScore +
    0.3 * dataPointsScore +
    0.2 * creditRatiosScore +
    0.02 * psychometricScore
  );

  // Determine grade
  let grade: 'A' | 'B' | 'C' | 'R';
  if (totalScore >= 65) grade = 'A';
  else if (totalScore >= 51) grade = 'B';
  else if (totalScore >= 35) grade = 'C';
  else grade = 'R';

  return {
    totalScore: Math.round(totalScore * 100) / 100,
    grade,
    componentBreakdown: {
      dataPoints: dataPointsScore,
      creditRatios: creditRatiosScore,
      borrowerAttributes: borrowerAttributesScore,
      psychometric: psychometricScore
    }
  };
}