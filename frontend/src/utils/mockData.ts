import { Assessment, Question, AssessmentSegment, SegmentQuestion, ScoreOption, RedFlag, CreditScoringResult, SegmentScore } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const createMockAssessment = (category: string): Assessment => {
  const questions: Question[] = [];

  if (category === 'personality') {
    questions.push(
      {
        id: uuidv4(),
        type: 'scale',
        text: 'I see myself as someone who is talkative and outgoing',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Strongly Disagree', max: 'Strongly Agree' },
        required: true,
        category: 'extraversion',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'scale',
        text: 'I see myself as someone who is generally trusting of others',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Strongly Disagree', max: 'Strongly Agree' },
        required: true,
        category: 'agreeableness',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'scale',
        text: 'I see myself as someone who does a thorough job and pays attention to details',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Strongly Disagree', max: 'Strongly Agree' },
        required: true,
        category: 'conscientiousness',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'scale',
        text: 'I see myself as someone who worries a lot and gets anxious easily',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Strongly Disagree', max: 'Strongly Agree' },
        required: true,
        category: 'neuroticism',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'scale',
        text: 'I see myself as someone who is original and comes up with new ideas',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Strongly Disagree', max: 'Strongly Agree' },
        required: true,
        category: 'openness',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'text',
        text: 'Describe a recent situation where you had to work with others. How did you handle any conflicts or disagreements?',
        required: true,
        category: 'social_interaction',
        weight: 1,
      }
    );
  } else if (category === 'cognitive') {
    questions.push(
      {
        id: uuidv4(),
        type: 'multiple-choice',
        text: 'How often do you have trouble concentrating on tasks?',
        options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'],
        required: true,
        category: 'attention',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'text',
        text: 'Describe a complex problem you solved recently and your approach to solving it.',
        required: true,
        category: 'problem-solving',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'scale',
        text: 'How would you rate your ability to remember important information?',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Very Poor', max: 'Excellent' },
        required: true,
        category: 'memory',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'multiple-choice',
        text: 'When learning something new, which approach works best for you?',
        options: ['Visual aids and diagrams', 'Hands-on practice', 'Reading and taking notes', 'Discussion and explanation', 'Trial and error'],
        required: true,
        category: 'learning_style',
        weight: 1,
      }
    );
  } else if (category === 'behavioral') {
    questions.push(
      {
        id: uuidv4(),
        type: 'scale',
        text: 'How often do you act impulsively without thinking about consequences?',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Never', max: 'Very Often' },
        required: true,
        category: 'impulsivity',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'text',
        text: 'Describe how you typically handle stress or pressure in your daily life.',
        required: true,
        category: 'stress_management',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'multiple-choice',
        text: 'How do you typically make important decisions?',
        options: ['Carefully analyze all options', 'Go with my gut feeling', 'Ask others for advice', 'Avoid making the decision', 'Make quick decisions and adjust later'],
        required: true,
        category: 'decision_making',
        weight: 1,
      }
    );
  } else if (category === 'emotional') {
    questions.push(
      {
        id: uuidv4(),
        type: 'scale',
        text: 'How well can you identify and understand your own emotions?',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Very Poorly', max: 'Very Well' },
        required: true,
        category: 'self_awareness',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'text',
        text: 'Tell me about a time when you helped someone who was feeling upset or distressed.',
        required: true,
        category: 'empathy',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'scale',
        text: 'How well do you manage your emotions during difficult situations?',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Very Poorly', max: 'Very Well' },
        required: true,
        category: 'emotional_regulation',
        weight: 1,
      }
    );
  } else if (category === 'credit-scoring') {
    return createCreditScoringAssessment();
  }

  return {
    id: uuidv4(),
    title: `${category.charAt(0).toUpperCase() + category.slice(1)} Assessment`,
    description: `Comprehensive ${category} evaluation with ${questions.length} questions`,
    category: category as any,
    questions,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    estimatedDuration: Math.floor(questions.length * 2),
  };
};

export const createCreditScoringAssessment = (): Assessment => {
  const segments: AssessmentSegment[] = [
    {
      id: uuidv4(),
      name: "Basic Profile & Financial Discipline",
      segment: 1,
      questions: [
        {
          id: uuidv4(),
          question: "Let's start with your past loans. Who did you usually borrow from (Supplier, MFI, NBFI, Bank, Drutoloan)?",
          variable: "fi_nature",
          options: ["Supplier", "MFI", "NBFI", "Bank", "Drutoloan"]
        },
        {
          id: uuidv4(),
          question: "Roughly what percentage of your last loan have you already repaid? (10%, 25%, 50%, 70%, 90%)",
          variable: "repayment_percent",
          options: ["10%", "25%", "50%", "70%", "90%"]
        },
        {
          id: uuidv4(),
          question: "How was your payment history — on-time, overdue by a few days, or defaulted?",
          variable: "default_status",
          options: ["On-time", "Overdue <3 days", "Overdue <7 days", "Default/NPL"]
        }
      ]
    },
    {
      id: uuidv4(),
      name: "Rent & Transactions",
      segment: 2,
      questions: [
        {
          id: uuidv4(),
          question: "In the last 6 months, did you pay rent before the 15th of each month?",
          variable: "rent_pay_date",
          options: ["Yes", "No"]
        },
        {
          id: uuidv4(),
          question: "How much money went through your bank in the last 12 months?",
          variable: "bank_txn_volume",
          options: ["More than 500,000 BDT", "250,000-500,000 BDT", "Less than 250,000 BDT"]
        },
        {
          id: uuidv4(),
          question: "What is your average monthly MFS transaction?",
          variable: "mfs_txn_volume",
          options: ["50,000+ BDT", "Below 50,000 BDT"]
        }
      ]
    },
    {
      id: uuidv4(),
      name: "Business Type & Operations",
      segment: 3,
      questions: [
        {
          id: uuidv4(),
          question: "What type of business do you run?",
          variable: "business_type",
          options: ["Grocery", "Medicine", "Restaurant", "Salon", "Mobile Shop", "Other"]
        },
        {
          id: uuidv4(),
          question: "Are you a wholesaler or retailer?",
          variable: "seller_type",
          options: ["Wholesaler", "Retailer"]
        },
        {
          id: uuidv4(),
          question: "What is your current inventory value?",
          variable: "inventory_value",
          options: ["Above 10 lakh", "Around 6 lakh", "Around 4 lakh", "Less than 4 lakh"]
        }
      ]
    },
    {
      id: uuidv4(),
      name: "Sales & Expenses",
      segment: 4,
      questions: [
        {
          id: uuidv4(),
          question: "What is your average daily sales?",
          variable: "avg_daily_sales",
          options: ["Above 35,000", "Around 20,000", "Around 7,000", "Less than 7,000"]
        },
        {
          id: uuidv4(),
          question: "How much did you sell last month?",
          variable: "last_month_sales",
          options: ["Above 10 lakh", "Around 6 lakh", "Around 3 lakh", "Less than 3 lakh"]
        },
        {
          id: uuidv4(),
          question: "Did you have other income last month?",
          variable: "other_income",
          options: ["Above 100,000", "Around 50,000", "Around 30,000", "No other income"]
        },
        {
          id: uuidv4(),
          question: "What percentage of your revenue went to expenses?",
          variable: "total_expense",
          options: ["<30%", "30–40%", "40–50%", ">50%"]
        }
      ]
    },
    {
      id: uuidv4(),
      name: "Compliance & Stability",
      segment: 5,
      questions: [
        {
          id: uuidv4(),
          question: "How much of your monthly income goes to personal expenses?",
          variable: "personal_expense",
          options: ["<30%", "30–40%", "40–50%", ">50%"]
        },
        {
          id: uuidv4(),
          question: "Are you in the same line of business as before?",
          variable: "previous_occupation",
          options: ["Same", "Different"]
        },
        {
          id: uuidv4(),
          question: "Do you live in a permanent or temporary house, and for how many years?",
          variable: "residency_status",
          options: ["Permanent 10+ yrs", "Permanent 5+ yrs", "Temporary"]
        },
        {
          id: uuidv4(),
          question: "What kind of guarantor do you have?",
          variable: "guarantor_category",
          options: ["Strong", "Medium", "Weak"]
        },
        {
          id: uuidv4(),
          question: "How many years have you been running this business?",
          variable: "years_operation",
          options: ["10+ years", "5+ years", "<5 years"]
        },
        {
          id: uuidv4(),
          question: "How old is your trade license?",
          variable: "trade_license_age",
          options: ["4+ years", "2+ years", "Less than 2 years"]
        },
        {
          id: uuidv4(),
          question: "Is your rent deed period at least 3 years?",
          variable: "rent_deed_period",
          options: ["Yes", "No"]
        },
        {
          id: uuidv4(),
          question: "Did you pay rent advance of at least 5 lakh?",
          variable: "rent_advance",
          options: ["Yes", "No"]
        }
      ]
    },
    {
      id: uuidv4(),
      name: "Financial Ratios",
      segment: 6,
      questions: [
        {
          id: uuidv4(),
          question: "What was your gross profit and total revenue last month?",
          variable: "financial_ratios_1",
          variables: ["gross_profit", "total_revenue"],
          input_type: "numeric"
        },
        {
          id: uuidv4(),
          question: "How much do you pay monthly in installments?",
          variable: "monthly_installment",
          input_type: "numeric"
        },
        {
          id: uuidv4(),
          question: "What is your total outstanding debt and total value of business assets?",
          variable: "financial_ratios_2",
          variables: ["total_debt", "total_assets"],
          input_type: "numeric"
        },
        {
          id: uuidv4(),
          question: "What is your monthly interest payment (all loans combined)?",
          variable: "monthly_interest_payment",
          input_type: "numeric"
        },
        {
          id: uuidv4(),
          question: "How much cash or daily sales equivalent do you usually have on hand?",
          variable: "cash_equivalent",
          input_type: "numeric"
        }
      ]
    },
    {
      id: uuidv4(),
      name: "5C Borrower Attributes",
      segment: 7,
      questions: [
        {
          id: uuidv4(),
          question: "Do you think your credit history is strong, average, or weak?",
          variable: "credit_history_score",
          options: ["Strong", "Average", "Weak"]
        },
        {
          id: uuidv4(),
          question: "How would a field officer rate your trustworthiness?",
          variable: "personal_traits_score",
          options: ["Strong", "Medium", "Weak"]
        },
        {
          id: uuidv4(),
          question: "How secure is your collateral?",
          variable: "collateral_value",
          options: ["High", "Medium", "Low"]
        },
        {
          id: uuidv4(),
          question: "Are you a wholesaler or retailer?",
          variable: "seller_type_score",
          options: ["Wholesaler", "Retailer"]
        },
        {
          id: uuidv4(),
          question: "What is your business type risk level?",
          variable: "business_condition_score",
          options: ["Low", "Medium", "High"]
        }
      ]
    },
    {
      id: uuidv4(),
      name: "Psychometric Test",
      segment: 8,
      questions: [
        {
          id: uuidv4(),
          question: "When you have to meet someone at 9 AM, when do you usually arrive?",
          variable: "psychometric_q1_score",
          options: [
            { label: "Before 9, I like to be early", points: 20 },
            { label: "Around 9, give or take a few minutes", points: 15 },
            { label: "Usually after 9, I'm often late", points: 5 }
          ]
        },
        {
          id: uuidv4(),
          question: "If you suddenly receive BDT 5,000 as a gift, what would you do first?",
          variable: "psychometric_q2_score",
          options: [
            { label: "Save most of it, spend a little", points: 20 },
            { label: "Spend it on something I wanted", points: 12 },
            { label: "Treat friends/family immediately", points: 6 }
          ]
        },
        {
          id: uuidv4(),
          question: "If you borrowed a friend's item and accidentally damaged it, what would you do?",
          variable: "psychometric_q3_score",
          options: [
            { label: "Tell them immediately and replace it", points: 20 },
            { label: "Tell them but not replace unless they ask", points: 12 },
            { label: "Stay quiet and hope they don't notice", points: 5 }
          ]
        },
        {
          id: uuidv4(),
          question: "If your electricity bill suddenly doubled one month, what would you do?",
          variable: "psychometric_q4_score",
          options: [
            { label: "Adjust other expenses to pay it", points: 20 },
            { label: "Delay paying until I arrange money", points: 12 },
            { label: "Complain first, worry later", points: 6 }
          ]
        },
        {
          id: uuidv4(),
          question: "What's one thing you want to achieve in the next 6 months?",
          variable: "psychometric_q5_score",
          options: [
            { label: "Save money or grow my business/family security", points: 20 },
            { label: "Buy something I've wanted for a while", points: 12 },
            { label: "Haven't thought that far ahead", points: 5 }
          ]
        }
      ]
    }
  ];

  return {
    id: uuidv4(),
    title: "Credit Scoring Assessment",
    description: "Comprehensive credit evaluation covering financial discipline, business operations, and psychometric analysis",
    category: "credit-scoring",
    questions: [], // Will be populated from segments
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    estimatedDuration: 25,
    segments
  };
};

export const detectRedFlags = (response: any, question: Question): RedFlag[] => {
  const redFlags: RedFlag[] = [];
  
  if (typeof response === 'string') {
    const lowerResponse = response.toLowerCase();
    
    // Suicidal ideation detection
    const suicidalKeywords = [
      'suicide', 'kill myself', 'end it all', 'better off dead', 'want to die',
      'no point living', 'wish i was dead', 'ending my life', 'not worth living',
      'everyone would be better without me'
    ];
    if (suicidalKeywords.some(keyword => lowerResponse.includes(keyword))) {
      redFlags.push({
        id: uuidv4(),
        type: 'hard',
        category: 'others',
        subcategory: 'suicidal ideation',
        code: 'DBR_HIGH',
        message: 'Potential suicidal ideation detected in response',
        severity: 5,
        triggered: true,
        timestamp: new Date().toISOString(),
        questionId: question.id,
        response,
        suggestedAction: 'Immediate professional intervention required',
        borrowerMessage: 'Your response indicates potential distress. Please seek immediate help.',
        partnerMessage: 'High-risk response detected - requires immediate attention',
        grade: 'R',
        autoReject: true
      });
    }
    
    // Substance abuse detection
    const substanceKeywords = [
      'drink every day', 'need alcohol', 'can\'t stop drinking', 'using drugs',
      'addicted to', 'substance abuse', 'drug problem', 'alcohol problem',
      'can\'t function without', 'need pills to'
    ];
    if (substanceKeywords.some(keyword => lowerResponse.includes(keyword))) {
      redFlags.push({
        id: uuidv4(),
        type: 'soft',
        category: 'others',
        subcategory: 'substance abuse',
        code: 'DBR_HIGH',
        message: 'Potential substance abuse patterns detected',
        severity: 3,
        triggered: true,
        timestamp: new Date().toISOString(),
        questionId: question.id,
        response,
        suggestedAction: 'Professional counseling recommended',
        borrowerMessage: 'Your response suggests potential substance use concerns. Consider seeking support.',
        partnerMessage: 'Moderate risk detected - follow up recommended',
        grade: 'C'
      });
    }

    // Self-harm detection
    const selfHarmKeywords = [
      'cut myself', 'self harm', 'hurt myself', 'self injury',
      'cutting', 'burning myself', 'self mutilation'
    ];
    if (selfHarmKeywords.some(keyword => lowerResponse.includes(keyword))) {
      redFlags.push({
        id: uuidv4(),
        type: 'hard',
        category: 'others',
        subcategory: 'self-harm',
        code: 'DBR_HIGH',
        message: 'Self-harm behavior detected in response',
        severity: 4,
        triggered: true,
        timestamp: new Date().toISOString(),
        questionId: question.id,
        response,
        suggestedAction: 'Immediate professional intervention required',
        borrowerMessage: 'Your response indicates potential self-harm. Please seek immediate help.',
        partnerMessage: 'High-risk response detected - requires immediate attention',
        grade: 'R',
        autoReject: true
      });
    }

    // Violence/aggression detection
    const violenceKeywords = [
      'want to hurt', 'kill someone', 'violent thoughts', 'rage',
      'want to attack', 'homicidal', 'violent urges'
    ];
    if (violenceKeywords.some(keyword => lowerResponse.includes(keyword))) {
      redFlags.push({
        id: uuidv4(),
        type: 'hard',
        category: 'others',
        subcategory: 'violence risk',
        code: 'DBR_HIGH',
        message: 'Potential violence or aggression risk detected',
        severity: 5,
        triggered: true,
        timestamp: new Date().toISOString(),
        questionId: question.id,
        response,
        suggestedAction: 'Immediate professional intervention required',
        borrowerMessage: 'Your response indicates potential violence risk. Please seek immediate help.',
        partnerMessage: 'High-risk response detected - requires immediate attention',
        grade: 'R',
        autoReject: true
      });
    }
  }

  // Numeric response analysis
  if (typeof response === 'number') {
    // High anxiety/neuroticism scores
    if (question.category === 'neuroticism' && response >= 4) {
      redFlags.push({
        id: uuidv4(),
        type: 'soft',
        category: 'others',
        subcategory: 'high anxiety',
        code: 'DBR_HIGH',
        message: 'High anxiety levels indicated',
        severity: 2,
        triggered: true,
        timestamp: new Date().toISOString(),
        questionId: question.id,
        response,
        suggestedAction: 'Consider stress management techniques',
        borrowerMessage: 'Your responses suggest elevated anxiety levels. Consider relaxation techniques.',
        partnerMessage: 'Attention needed for anxiety indicators',
        grade: 'B'
      });
    }

    // Extreme impulsivity
    if (question.category === 'impulsivity' && response >= 4) {
      redFlags.push({
        id: uuidv4(),
        type: 'soft',
        category: 'others',
        subcategory: 'impulsivity',
        code: 'DBR_HIGH',
        message: 'High impulsivity levels detected',
        severity: 3,
        triggered: true,
        timestamp: new Date().toISOString(),
        questionId: question.id,
        response,
        suggestedAction: 'Consider impulse control strategies',
        borrowerMessage: 'Your responses suggest high impulsivity. Consider mindfulness practices.',
        partnerMessage: 'Moderate risk detected - follow up recommended',
        grade: 'C'
      });
    }
  }
  
  return redFlags;
};

// Credit Scoring Calculation Functions
export const calculateCreditScore = (responses: any[]): CreditScoringResult => {
  let totalScore = 0;
  const redFlags: RedFlag[] = [];
  let segmentScores: SegmentScore[] = [];

  // Segment 1: Basic Profile & Financial Discipline (20 points max)
  const segment1Score = calculateSegment1Score(responses);
  totalScore += segment1Score.score;
  segmentScores.push(segment1Score);

  // Segment 2: Rent & Transactions (15 points max)
  const segment2Score = calculateSegment2Score(responses);
  totalScore += segment2Score.score;
  segmentScores.push(segment2Score);

  // Segment 3: Business Type & Operations (15 points max)
  const segment3Score = calculateSegment3Score(responses);
  totalScore += segment3Score.score;
  segmentScores.push(segment3Score);

  // Segment 4: Sales & Expenses (20 points max)
  const segment4Score = calculateSegment4Score(responses);
  totalScore += segment4Score.score;
  segmentScores.push(segment4Score);

  // Segment 5: Compliance & Stability (15 points max)
  const segment5Score = calculateSegment5Score(responses);
  totalScore += segment5Score.score;
  segmentScores.push(segment5Score);

  // Segment 6: Financial Ratios (10 points max)
  const segment6Score = calculateSegment6Score(responses);
  totalScore += segment6Score.score;
  segmentScores.push(segment6Score);

  // Segment 7: 5C Borrower Attributes (10 points max)
  const segment7Score = calculateSegment7Score(responses);
  totalScore += segment7Score.score;
  segmentScores.push(segment7Score);

  // Segment 8: Psychometric Test (10 points max)
  const segment8Score = calculateSegment8Score(responses);
  totalScore += segment8Score.score;
  segmentScores.push(segment8Score);

  // Calculate 5C Attributes
  const fiveCAttributes = calculateFiveCAttributes(responses, segmentScores);

  // Calculate Credit Ratio (simplified)
  const creditRatio = Math.min(100, Math.max(0, 100 - (totalScore * 0.8)));

  // Determine overall risk level and grade
  const overallRiskLevel = totalScore >= 80 ? 'low' : totalScore >= 60 ? 'medium' : 'high';
  const grade = totalScore >= 90 ? 'A' : totalScore >= 75 ? 'B' : totalScore >= 60 ? 'C' : totalScore >= 45 ? 'D' : 'R';

  // Check for hard red flags
  const hardRedFlags = redFlags.filter(flag => flag.type === 'hard' || flag.severity >= 4);
  const finalGrade = hardRedFlags.length > 0 ? 'R' : grade;

  return {
    creditScore: Math.round(totalScore),
    creditRatio: Math.round(creditRatio),
    fiveCBorrowerAttributes: fiveCAttributes,
    psychometricScore: segment8Score.score,
    redFlags,
    grade: finalGrade,
    segmentScores,
    overallRiskLevel
  };
};

const calculateSegment1Score = (responses: any[]): SegmentScore => {
  let score = 0;
  const segmentResponses = responses.filter(r => r.segment === 1);

  // Financial institution nature scoring
  const fiNature = segmentResponses.find(r => r.variable === 'fi_nature')?.answer;
  if (fiNature === 'Bank') score += 8;
  else if (fiNature === 'NBFI') score += 6;
  else if (fiNature === 'MFI') score += 4;
  else score += 2;

  // Repayment percentage scoring
  const repaymentPercent = segmentResponses.find(r => r.variable === 'repayment_percent')?.answer;
  if (repaymentPercent === '90%') score += 8;
  else if (repaymentPercent === '70%') score += 6;
  else if (repaymentPercent === '50%') score += 4;
  else if (repaymentPercent === '25%') score += 2;
  else score += 0;

  // Default status scoring
  const defaultStatus = segmentResponses.find(r => r.variable === 'default_status')?.answer;
  if (defaultStatus === 'On-time') score += 4;
  else if (defaultStatus === 'Overdue <3 days') score += 3;
  else if (defaultStatus === 'Overdue <7 days') score += 1;
  else score += 0;

  return { segment: 1, name: "Basic Profile & Financial Discipline", score, maxScore: 20, percentage: (score / 20) * 100 };
};

const calculateSegment2Score = (responses: any[]): SegmentScore => {
  let score = 0;
  const segmentResponses = responses.filter(r => r.segment === 2);

  // Rent payment scoring
  const rentPayDate = segmentResponses.find(r => r.variable === 'rent_pay_date')?.answer;
  if (rentPayDate === 'Yes') score += 6;
  else score += 0;

  // Bank transaction volume scoring
  const bankTxnVolume = segmentResponses.find(r => r.variable === 'bank_txn_volume')?.answer;
  if (bankTxnVolume === 'More than 500,000 BDT') score += 6;
  else if (bankTxnVolume === '250,000-500,000 BDT') score += 4;
  else score += 2;

  // MFS transaction volume scoring
  const mfsTxnVolume = segmentResponses.find(r => r.variable === 'mfs_txn_volume')?.answer;
  if (mfsTxnVolume === '50,000+ BDT') score += 3;
  else score += 1;

  return { segment: 2, name: "Rent & Transactions", score, maxScore: 15, percentage: (score / 15) * 100 };
};

const calculateSegment3Score = (responses: any[]): SegmentScore => {
  let score = 0;
  const segmentResponses = responses.filter(r => r.segment === 3);

  // Business type scoring
  const businessType = segmentResponses.find(r => r.variable === 'business_type')?.answer;
  const highRiskBusinesses = ['Restaurant', 'Other'];
  const mediumRiskBusinesses = ['Salon', 'Mobile Shop'];
  if (businessType === 'Grocery' || businessType === 'Medicine') score += 8;
  else if (mediumRiskBusinesses.includes(businessType)) score += 5;
  else score += 2;

  // Seller type scoring
  const sellerType = segmentResponses.find(r => r.variable === 'seller_type')?.answer;
  if (sellerType === 'Wholesaler') score += 4;
  else score += 2;

  // Inventory value scoring
  const inventoryValue = segmentResponses.find(r => r.variable === 'inventory_value')?.answer;
  if (inventoryValue === 'Above 10 lakh') score += 3;
  else if (inventoryValue === 'Around 6 lakh') score += 2;
  else score += 1;

  return { segment: 3, name: "Business Type & Operations", score, maxScore: 15, percentage: (score / 15) * 100 };
};

const calculateSegment4Score = (responses: any[]): SegmentScore => {
  let score = 0;
  const segmentResponses = responses.filter(r => r.segment === 4);

  // Daily sales scoring
  const avgDailySales = segmentResponses.find(r => r.variable === 'avg_daily_sales')?.answer;
  if (avgDailySales === 'Above 35,000') score += 6;
  else if (avgDailySales === 'Around 20,000') score += 4;
  else if (avgDailySales === 'Around 7,000') score += 2;
  else score += 0;

  // Monthly sales scoring
  const lastMonthSales = segmentResponses.find(r => r.variable === 'last_month_sales')?.answer;
  if (lastMonthSales === 'Above 10 lakh') score += 6;
  else if (lastMonthSales === 'Around 6 lakh') score += 4;
  else if (lastMonthSales === 'Around 3 lakh') score += 2;
  else score += 0;

  // Other income scoring
  const otherIncome = segmentResponses.find(r => r.variable === 'other_income')?.answer;
  if (otherIncome === 'Above 100,000') score += 5;
  else if (otherIncome === 'Around 50,000') score += 3;
  else if (otherIncome === 'Around 30,000') score += 1;
  else score += 0;

  // Expense ratio scoring
  const totalExpense = segmentResponses.find(r => r.variable === 'total_expense')?.answer;
  if (totalExpense === '<30%') score += 3;
  else if (totalExpense === '30–40%') score += 2;
  else if (totalExpense === '40–50%') score += 1;
  else score += 0;

  return { segment: 4, name: "Sales & Expenses", score, maxScore: 20, percentage: (score / 20) * 100 };
};

const calculateSegment5Score = (responses: any[]): SegmentScore => {
  let score = 0;
  const segmentResponses = responses.filter(r => r.segment === 5);

  // Personal expense scoring
  const personalExpense = segmentResponses.find(r => r.variable === 'personal_expense')?.answer;
  if (personalExpense === '<30%') score += 3;
  else if (personalExpense === '30–40%') score += 2;
  else if (personalExpense === '40–50%') score += 1;
  else score += 0;

  // Business continuity scoring
  const previousOccupation = segmentResponses.find(r => r.variable === 'previous_occupation')?.answer;
  if (previousOccupation === 'Same') score += 2;
  else score += 0;

  // Residency stability scoring
  const residencyStatus = segmentResponses.find(r => r.variable === 'residency_status')?.answer;
  if (residencyStatus === 'Permanent 10+ yrs') score += 3;
  else if (residencyStatus === 'Permanent 5+ yrs') score += 2;
  else score += 0;

  // Guarantor scoring
  const guarantorCategory = segmentResponses.find(r => r.variable === 'guarantor_category')?.answer;
  if (guarantorCategory === 'Strong') score += 2;
  else if (guarantorCategory === 'Medium') score += 1;
  else score += 0;

  // Business operation years scoring
  const yearsOperation = segmentResponses.find(r => r.variable === 'years_operation')?.answer;
  if (yearsOperation === '10+ years') score += 2;
  else if (yearsOperation === '5+ years') score += 1;
  else score += 0;

  // Trade license age scoring
  const tradeLicenseAge = segmentResponses.find(r => r.variable === 'trade_license_age')?.answer;
  if (tradeLicenseAge === '4+ years') score += 2;
  else if (tradeLicenseAge === '2+ years') score += 1;
  else score += 0;

  // Rent deed period scoring
  const rentDeedPeriod = segmentResponses.find(r => r.variable === 'rent_deed_period')?.answer;
  if (rentDeedPeriod === 'Yes') score += 1;
  else score += 0;

  return { segment: 5, name: "Compliance & Stability", score, maxScore: 15, percentage: (score / 15) * 100 };
};

const calculateSegment6Score = (responses: any[]): SegmentScore => {
  let score = 0;
  const segmentResponses = responses.filter(r => r.segment === 6);

  // Financial ratios scoring (simplified - would need actual calculations)
  const financialRatios1 = segmentResponses.find(r => r.variable === 'financial_ratios_1');
  const financialRatios2 = segmentResponses.find(r => r.variable === 'financial_ratios_2');

  if (financialRatios1 && financialRatios2) {
    // This would need actual calculation logic based on the numeric values
    score += 5; // Placeholder
  }

  // Monthly installment scoring
  const monthlyInstallment = segmentResponses.find(r => r.variable === 'monthly_installment')?.answer;
  if (monthlyInstallment && monthlyInstallment < 50000) score += 3;
  else if (monthlyInstallment && monthlyInstallment < 100000) score += 2;
  else score += 0;

  // Interest payment scoring
  const monthlyInterestPayment = segmentResponses.find(r => r.variable === 'monthly_interest_payment')?.answer;
  if (monthlyInterestPayment && monthlyInterestPayment < 10000) score += 2;
  else if (monthlyInterestPayment && monthlyInterestPayment < 25000) score += 1;
  else score += 0;

  return { segment: 6, name: "Financial Ratios", score, maxScore: 10, percentage: (score / 10) * 100 };
};

const calculateSegment7Score = (responses: any[]): SegmentScore => {
  let score = 0;
  const segmentResponses = responses.filter(r => r.segment === 7);

  // 5C Attributes scoring
  const creditHistoryScore = segmentResponses.find(r => r.variable === 'credit_history_score')?.answer;
  if (creditHistoryScore === 'Strong') score += 3;
  else if (creditHistoryScore === 'Average') score += 2;
  else score += 0;

  const personalTraitsScore = segmentResponses.find(r => r.variable === 'personal_traits_score')?.answer;
  if (personalTraitsScore === 'Strong') score += 2;
  else if (personalTraitsScore === 'Medium') score += 1;
  else score += 0;

  const collateralValue = segmentResponses.find(r => r.variable === 'collateral_value')?.answer;
  if (collateralValue === 'High') score += 2;
  else if (collateralValue === 'Medium') score += 1;
  else score += 0;

  const sellerTypeScore = segmentResponses.find(r => r.variable === 'seller_type_score')?.answer;
  if (sellerTypeScore === 'Wholesaler') score += 2;
  else score += 1;

  const businessConditionScore = segmentResponses.find(r => r.variable === 'business_condition_score')?.answer;
  if (businessConditionScore === 'Low') score += 1;
  else if (businessConditionScore === 'Medium') score += 0;
  else score += -1;

  return { segment: 7, name: "5C Borrower Attributes", score, maxScore: 10, percentage: (score / 10) * 100 };
};

const calculateSegment8Score = (responses: any[]): SegmentScore => {
  let score = 0;
  const segmentResponses = responses.filter(r => r.segment === 8);

  // Psychometric questions scoring
  const q1 = segmentResponses.find(r => r.variable === 'psychometric_q1_score')?.answer;
  const q2 = segmentResponses.find(r => r.variable === 'psychometric_q2_score')?.answer;
  const q3 = segmentResponses.find(r => r.variable === 'psychometric_q3_score')?.answer;
  const q4 = segmentResponses.find(r => r.variable === 'psychometric_q4_score')?.answer;
  const q5 = segmentResponses.find(r => r.variable === 'psychometric_q5_score')?.answer;

  if (q1) score += q1.points || 0;
  if (q2) score += q2.points || 0;
  if (q3) score += q3.points || 0;
  if (q4) score += q4.points || 0;
  if (q5) score += q5.points || 0;

  return { segment: 8, name: "Psychometric Test", score, maxScore: 100, percentage: score };
};

const calculateFiveCAttributes = (responses: any[], segmentScores: SegmentScore[]) => {
  return {
    character: Math.round(segmentScores.find(s => s.segment === 1)?.score || 0 * 5),
    capacity: Math.round(segmentScores.find(s => s.segment === 4)?.score || 0 * 5),
    capital: Math.round(segmentScores.find(s => s.segment === 6)?.score || 0 * 10),
    collateral: Math.round(segmentScores.find(s => s.segment === 7)?.score || 0 * 10),
    condition: Math.round(segmentScores.find(s => s.segment === 3)?.score || 0 * 6.67)
  };
};