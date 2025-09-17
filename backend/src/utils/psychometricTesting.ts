// Psychometric Testing Logic
// Based on the documentation's v1.0 and v2.0 question banks

export interface PsychometricQuestion {
  id: string;
  dimension: string;
  question: string;
  options: Array<{
    label: string;
    points: number;
  }>;
  type?: 'multiple_choice' | 'likert';
  reverse_coded?: boolean;
}

export interface PsychometricResponse {
  questionId: string;
  selectedOption: number;
  points: number;
}

export interface PsychometricResult {
  totalScore: number;
  dimensionScores: Record<string, number>;
  normalizedScore: number; // 0-100 scale
  assessment: {
    riskLevel: 'low' | 'medium' | 'high';
    adjustment: number; // Points to add/subtract from credit score
    traits: Array<{
      dimension: string;
      score: number;
      interpretation: string;
    }>;
  };
}

// Version 1.0 Question Bank (12 questions, randomize 7)
export const PSYCHOMETRIC_V1_QUESTIONS: PsychometricQuestion[] = [
  {
    id: "Q1",
    dimension: "RR", // Responsibility & Reliability
    question: "A supplier offers a 2% discount for paying 5 days early. Cash is tight but doable. What do you do?",
    options: [
      { label: "Pay early using the discount and adjust purchases", points: 4 },
      { label: "Pay on time, skip discount", points: 3 },
      { label: "Pay late by a week", points: 1 },
      { label: "Split payment now/later", points: 2 }
    ]
  },
  {
    id: "Q2",
    dimension: "RR",
    question: "I always pay fixed bills (rent, utilities, loans) before discretionary spending.",
    type: "likert",
    options: [
      { label: "Never", points: 0 },
      { label: "Rarely", points: 1 },
      { label: "Sometimes", points: 2 },
      { label: "Often", points: 3 },
      { label: "Always", points: 4 }
    ]
  },
  {
    id: "Q3",
    dimension: "PR", // Planning & Record-keeping
    question: "Your daily sales book and mobile wallet deposits don't match for 3 days. Action?",
    options: [
      { label: "Reconcile immediately and note the reason", points: 4 },
      { label: "Fix later when free", points: 2 },
      { label: "Ignore small mismatches", points: 1 },
      { label: "Ask staff to adjust totals", points: 0 }
    ]
  },
  {
    id: "Q4",
    dimension: "PR",
    question: "I maintain monthly summaries for sales, stock, and expenses.",
    type: "likert",
    options: [
      { label: "Never", points: 0 },
      { label: "Rarely", points: 1 },
      { label: "Sometimes", points: 2 },
      { label: "Often", points: 3 },
      { label: "Always", points: 4 }
    ]
  },
  {
    id: "Q5",
    dimension: "HT", // Honesty & Transparency
    question: "A bank asks for last 3 months' bank statements. You've done some cash sales not deposited.",
    options: [
      { label: "Disclose that some sales were cash and provide a simple note", points: 4 },
      { label: "Deposit all cash today to look better", points: 2 },
      { label: "Ask to skip bank statement", points: 0 },
      { label: "Provide partial months only", points: 1 }
    ]
  },
  {
    id: "Q6",
    dimension: "HT",
    question: "It's acceptable to delay payments to lenders if a big inventory deal appears.",
    type: "likert",
    reverse_coded: true,
    options: [
      { label: "Strongly agree", points: 0 },
      { label: "Agree", points: 1 },
      { label: "Neutral", points: 2 },
      { label: "Disagree", points: 3 },
      { label: "Strongly disagree", points: 4 }
    ]
  },
  {
    id: "Q7",
    dimension: "RI", // Risk Intelligence
    question: "A supplier offers a one-time bulk discount; taking it means low cash buffer for 30 days.",
    options: [
      { label: "Take a small portion, keep buffer", points: 4 },
      { label: "Take full deal, hope sales cover", points: 1 },
      { label: "Don't take; keep buffer", points: 3 },
      { label: "Borrow informally at high interest to take deal", points: 0 }
    ]
  },
  {
    id: "Q8",
    dimension: "RI",
    question: "I often make big purchase decisions without checking last month's numbers.",
    type: "likert",
    reverse_coded: true,
    options: [
      { label: "Strongly agree", points: 0 },
      { label: "Agree", points: 1 },
      { label: "Neutral", points: 2 },
      { label: "Disagree", points: 3 },
      { label: "Strongly disagree", points: 4 }
    ]
  },
  {
    id: "Q9",
    dimension: "SS", // Stress & Stability
    question: "If two large customers delay payments, what's your first move?",
    options: [
      { label: "Negotiate partial payments and reschedule expenses", points: 4 },
      { label: "Delay lender payment", points: 1 },
      { label: "Borrow from friends/family without a plan", points: 2 },
      { label: "Stop supplier payments completely", points: 0 }
    ]
  },
  {
    id: "Q10",
    dimension: "RR_PR",
    question: "Your loan instalment is due in 5 days; sales have been slow.",
    options: [
      { label: "Cut discretionary spend, ensure instalment on time", points: 4 },
      { label: "Ask lender before due date for a short reschedule", points: 3 },
      { label: "Pay late, catch up next month", points: 1 },
      { label: "Skip and hope no penalty", points: 0 }
    ]
  },
  {
    id: "Q11",
    dimension: "HT",
    question: "I prefer to over-report rather than under-report problems to the lender.",
    type: "likert",
    options: [
      { label: "Never", points: 0 },
      { label: "Rarely", points: 1 },
      { label: "Sometimes", points: 2 },
      { label: "Often", points: 3 },
      { label: "Always", points: 4 }
    ]
  },
  {
    id: "Q12",
    dimension: "PR",
    question: "I review my sales vs. purchases vs. stock at least weekly.",
    type: "likert",
    options: [
      { label: "Never", points: 0 },
      { label: "Rarely", points: 1 },
      { label: "Sometimes", points: 2 },
      { label: "Often", points: 3 },
      { label: "Always", points: 4 }
    ]
  }
];

// Version 2.0 Question Bank (5 questions)
export const PSYCHOMETRIC_V2_QUESTIONS: PsychometricQuestion[] = [
  {
    id: "Q1",
    dimension: "TimeDiscipline",
    question: "When you have to meet someone at 9 AM, when do you usually arrive?",
    options: [
      { label: "Before 9, I like to be early", points: 20 },
      { label: "Around 9, give or take a few minutes", points: 15 },
      { label: "Usually after 9, I'm often late", points: 5 }
    ]
  },
  {
    id: "Q2",
    dimension: "ImpulsePlanning",
    question: "If you suddenly receive BDT 5,000 as a gift, what would you do first?",
    options: [
      { label: "Save most of it, spend a little", points: 20 },
      { label: "Spend it on something I wanted", points: 12 },
      { label: "Treat friends/family immediately", points: 6 }
    ]
  },
  {
    id: "Q3",
    dimension: "HonestyResponsibility",
    question: "If you borrowed a friend's item and accidentally damaged it, what would you do?",
    options: [
      { label: "Tell them immediately and replace it", points: 20 },
      { label: "Tell them but not replace unless they ask", points: 12 },
      { label: "Stay quiet and hope they don't notice", points: 5 }
    ]
  },
  {
    id: "Q4",
    dimension: "Resilience",
    question: "If your electricity bill suddenly doubled one month, what would you do?",
    options: [
      { label: "Adjust other expenses to pay it", points: 20 },
      { label: "Delay paying until I arrange money", points: 12 },
      { label: "Complain first, worry later", points: 6 }
    ]
  },
  {
    id: "Q5",
    dimension: "FutureOrientation",
    question: "What's one thing you want to achieve in the next 6 months?",
    options: [
      { label: "Save money or grow my business/family security", points: 20 },
      { label: "Buy something I've wanted for a while", points: 12 },
      { label: "Haven't thought that far ahead", points: 5 }
    ]
  }
];

// Get questions for a test session
export function getPsychometricQuestions(version: 'v1.0' | 'v2.0'): PsychometricQuestion[] {
  if (version === 'v2.0') {
    return PSYCHOMETRIC_V2_QUESTIONS;
  }

  // For v1.0, randomize and select 7 questions
  const shuffled = [...PSYCHOMETRIC_V1_QUESTIONS].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 7);
}

// Calculate psychometric scores
export function calculatePsychometricScore(
  version: 'v1.0' | 'v2.0',
  responses: PsychometricResponse[]
): PsychometricResult {
  const questions = version === 'v1.0' ? PSYCHOMETRIC_V1_QUESTIONS : PSYCHOMETRIC_V2_QUESTIONS;
  const dimensionScores: Record<string, number> = {};
  let totalScore = 0;

  // Calculate dimension scores
  responses.forEach(response => {
    const question = questions.find(q => q.id === response.questionId);
    if (question) {
      if (!dimensionScores[question.dimension]) {
        dimensionScores[question.dimension] = 0;
      }
      dimensionScores[question.dimension] += response.points;
      totalScore += response.points;
    }
  });

  // Normalize to 0-100 scale
  let normalizedScore: number;
  let maxPossibleScore: number;

  if (version === 'v1.0') {
    // 7 questions * 4 points max = 28 max score
    maxPossibleScore = 28;
    normalizedScore = (totalScore / maxPossibleScore) * 100;
  } else {
    // 5 questions * 20 points max = 100 max score
    maxPossibleScore = 100;
    normalizedScore = totalScore;
  }

  // Determine risk level and adjustment
  let riskLevel: 'low' | 'medium' | 'high';
  let adjustment: number;

  if (normalizedScore >= 80) {
    riskLevel = 'low';
    adjustment = 5; // +5 points for high repayment mindset
  } else if (normalizedScore >= 60) {
    riskLevel = 'medium';
    adjustment = 2; // +2 points for moderate mindset
  } else if (normalizedScore >= 40) {
    riskLevel = 'medium';
    adjustment = 0; // No change for average
  } else if (normalizedScore >= 20) {
    riskLevel = 'high';
    adjustment = -2; // -2 points for weak traits
  } else {
    riskLevel = 'high';
    adjustment = -5; // -5 points for high-risk behavior
  }

  // Generate trait interpretations
  const traits = Object.entries(dimensionScores).map(([dimension, score]) => {
    let interpretation = '';
    const maxScore = version === 'v1.0' ? 16 : 20; // Approximate max per dimension

    if (score >= maxScore * 0.8) {
      interpretation = `Strong ${dimension} traits`;
    } else if (score >= maxScore * 0.6) {
      interpretation = `Moderate ${dimension} traits`;
    } else if (score >= maxScore * 0.4) {
      interpretation = `Developing ${dimension} traits`;
    } else {
      interpretation = `Weak ${dimension} traits - needs improvement`;
    }

    return {
      dimension,
      score,
      interpretation
    };
  });

  return {
    totalScore,
    dimensionScores,
    normalizedScore: Math.round(normalizedScore),
    assessment: {
      riskLevel,
      adjustment,
      traits
    }
  };
}

// Validate responses
export function validatePsychometricResponses(
  version: 'v1.0' | 'v2.0',
  responses: PsychometricResponse[]
): { isValid: boolean; errors: string[] } {
  const questions = getPsychometricQuestions(version);
  const errors: string[] = [];

  // Check if all questions are answered
  const questionIds = questions.map(q => q.id);
  const responseIds = responses.map(r => r.questionId);

  const missingQuestions = questionIds.filter(id => !responseIds.includes(id));
  if (missingQuestions.length > 0) {
    errors.push(`Missing responses for questions: ${missingQuestions.join(', ')}`);
  }

  // Check if responses are within valid range
  responses.forEach(response => {
    const question = questions.find(q => q.id === response.questionId);
    if (question) {
      if (response.selectedOption < 0 || response.selectedOption >= question.options.length) {
        errors.push(`Invalid option selected for question ${response.questionId}`);
      }
    }
  });

  return {
    isValid: errors.length === 0,
    errors
  };
}