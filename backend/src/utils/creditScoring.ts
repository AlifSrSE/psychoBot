export interface DataPointsInput {
  // Financial Discipline (35 points)
  fiNature: 'suppliers' | 'mfi' | 'nbfi' | 'bank' | 'drutoloan';
  repaymentAmount: number; // Total loan amount
  defaultTime: 'default' | 'overdue_7' | 'overdue_3' | 'on_time';
  rentPayDate: number; // Average last 6 months (1-31)
  bankTransactionVolume: number; // 1 year total
  mfsTransactionVolume: number; // Monthly average

  // Business Performance (45 points)
  sellerType: 'wholesaler' | 'retailer';
  inventoryValue: number; // Present month
  productPurchasePrice: number; // Last month
  stockHistory: number; // 12-month average
  averageDailySales: number;
  lastMonthSales: number;
  salesHistory: number; // 12-month average
  cashOnDelivery: number; // 12-month average
  otherIncome: number; // Last month
  totalExpense: number; // Last month
  salaryExpense: number; // Last month
  rentUtilityExpense: number; // Last month
  expenseHistory: number; // 12-month average
  deliveriesCount: number; // Last month

  // Compliance (20 points)
  personalExpense: number; // Percentage of income
  previousOccupation: 'same' | 'different';
  residencyStatus: 'permanent' | 'temporary';
  yearsOfResidency: number;
  guarantorCategory: 'strong' | 'medium' | 'weak';
  yearsOfOperation: number;
  tradeLicenseAge: number;
  rentDeedPeriod: number;
  rentAdvance: number;
}

export interface CreditRatiosInput {
  // Financial data for ratio calculations
  grossProfit: number; // Monthly
  totalRevenue: number; // Monthly
  averageExpenses: number; // Monthly
  salesHistory6M: number; // 6-month average
  monthlyInstallments: number; // Current
  totalDebt: number; // Outstanding
  totalAssets: number; // Equipment + Inventory + Rent Advance
  monthlyInterest: number; // All loans
  cashEquivalent: number; // Average daily sales
  currentLiability: number; // Outstanding loans
  income: number; // Calculated
  otherIncome: number; // Monthly
  personalExpenses: number; // Monthly
  businessType: 'wholesaler' | 'retailer';
}

export interface ScoringResult {
  totalScore: number;
  grade: 'A' | 'B' | 'C' | 'R';
  loanSlabAdjustment: 'ONE_UP' | 'SAME' | 'ONE_DOWN' | 'REJECTED';
  componentBreakdown: {
    dataPoints: {
      score: number;
      maxScore: number;
      breakdown: {
        financialDiscipline: number;
        businessPerformance: number;
        compliance: number;
      };
    };
    creditRatios: {
      score: number;
      maxScore: number;
      breakdown: {
        profitability: number;
        debtBurden: number;
        leverage: number;
        interestIncome: number;
        liquidity: number;
        current: number;
      };
    };
    borrowerAttributes: number; // 5C score (placeholder)
    psychometric: number; // PS score (placeholder)
  };
}

// Data Points Score Calculation (100 points total)
export function calculateDataPointsScore(input: DataPointsInput): {
  totalScore: number;
  breakdown: {
    financialDiscipline: number;
    businessPerformance: number;
    compliance: number;
  };
} {
  // Financial Discipline (35 points)
  const financialDiscipline = calculateFinancialDiscipline(input);

  // Business Performance (45 points)
  const businessPerformance = calculateBusinessPerformance(input);

  // Compliance (20 points)
  const compliance = calculateCompliance(input);

  const totalScore = financialDiscipline + businessPerformance + compliance;

  return {
    totalScore,
    breakdown: {
      financialDiscipline,
      businessPerformance,
      compliance
    }
  };
}

// Financial Discipline Score (35 points)
function calculateFinancialDiscipline(input: DataPointsInput): number {
  let score = 0;

  // FI Nature (10 points)
  const fiNatureScores = {
    suppliers: 5,
    mfi: 6,
    nbfi: 8,
    bank: 9,
    drutoloan: 10
  };
  score += fiNatureScores[input.fiNature] || 0;

  // Repayment Amount (10 points)
  const repaymentPercentage = (input.repaymentAmount / 100000) * 100; // Assuming loan amount context
  if (repaymentPercentage > 90) score += 10;
  else if (repaymentPercentage > 70) score += 8;
  else if (repaymentPercentage > 50) score += 7;
  else if (repaymentPercentage > 25) score += 5;

  // Default/Paying Time (10 points)
  const defaultTimeScores = {
    default: 0,
    overdue_7: 5,
    overdue_3: 7,
    on_time: 10
  };
  score += defaultTimeScores[input.defaultTime] || 0;

  // Rent Pay Date (2 points)
  score += input.rentPayDate <= 15 ? 2 : 0;

  // Bank Transaction Volume (2 points)
  if (input.bankTransactionVolume >= 500000) score += 2;
  else if (input.bankTransactionVolume >= 250000) score += 1;

  // MFS Transaction Volume (1 point)
  if (input.mfsTransactionVolume >= 50000) score += 1;

  return Math.min(score, 35);
}

// Business Performance Score (45 points)
function calculateBusinessPerformance(input: DataPointsInput): number {
  let score = 0;

  // Seller Type (2 points)
  score += input.sellerType === 'wholesaler' ? 2 : 1;

  // Inventory Value (5 points)
  if (input.inventoryValue >= 1000000) score += 5;
  else if (input.inventoryValue >= 600000) score += 3;
  else if (input.inventoryValue >= 400000) score += 2;

  // Product Purchase Price (3 points)
  if (input.productPurchasePrice >= 500000) score += 3;
  else if (input.productPurchasePrice >= 300000) score += 2;
  else if (input.productPurchasePrice >= 150000) score += 1;

  // Stock History (3 points)
  if (input.stockHistory >= 700000) score += 3;
  else if (input.stockHistory >= 500000) score += 2;
  else if (input.stockHistory >= 300000) score += 1;

  // Average Daily Sales (5 points)
  if (input.averageDailySales >= 35000) score += 5;
  else if (input.averageDailySales >= 20000) score += 3;
  else if (input.averageDailySales >= 7000) score += 2;

  // Last Month Sales (4 points)
  if (input.lastMonthSales >= 1000000) score += 4;
  else if (input.lastMonthSales >= 600000) score += 3;
  else if (input.lastMonthSales >= 300000) score += 1;

  // Sales History (3 points)
  if (input.salesHistory >= 1000000) score += 3;
  else if (input.salesHistory >= 600000) score += 2;
  else if (input.salesHistory >= 300000) score += 1;

  // Cash on Delivery (2 points)
  if (input.cashOnDelivery >= 200000) score += 2;
  else if (input.cashOnDelivery >= 100000) score += 1;

  // Other Income (3 points)
  if (input.otherIncome >= 100000) score += 3;
  else if (input.otherIncome >= 50000) score += 2;
  else if (input.otherIncome >= 30000) score += 1;

  // Total Expense (3 points) - Lower expense ratio is better
  const expenseRatio = (input.totalExpense / input.lastMonthSales) * 100;
  if (expenseRatio <= 30) score += 3;
  else if (expenseRatio <= 40) score += 2;
  else if (expenseRatio <= 50) score += 1;

  // Salary Expense (2 points)
  const salaryRatio = (input.salaryExpense / input.lastMonthSales) * 100;
  if (salaryRatio <= 20) score += 2;
  else if (salaryRatio <= 30) score += 1;

  // Rent & Utility Expense (2 points)
  const rentRatio = (input.rentUtilityExpense / input.lastMonthSales) * 100;
  if (rentRatio <= 3) score += 2;
  else if (rentRatio <= 5) score += 1;

  // Expense History (3 points)
  const avgExpenseRatio = (input.expenseHistory / input.salesHistory) * 100;
  if (avgExpenseRatio <= 30) score += 3;
  else if (avgExpenseRatio <= 40) score += 2;
  else if (avgExpenseRatio <= 50) score += 1;

  // Deliveries Count (2 points)
  if (input.deliveriesCount >= 500) score += 2;
  else if (input.deliveriesCount >= 300) score += 1;

  return Math.min(score, 45);
}

// Compliance Score (20 points)
function calculateCompliance(input: DataPointsInput): number {
  let score = 0;

  // Personal Expense (2 points)
  if (input.personalExpense <= 30) score += 2;
  else if (input.personalExpense <= 40) score += 1;

  // Previous Occupation (1 point)
  score += input.previousOccupation === 'same' ? 1 : 0;

  // Residency Status (3 points)
  score += input.residencyStatus === 'permanent' ? 3 : 0;

  // Years of Residency (2 points)
  if (input.yearsOfResidency >= 10) score += 2;
  else if (input.yearsOfResidency >= 5) score += 1;

  // Guarantor Category (4 points)
  const guarantorScores = {
    strong: 4,
    medium: 2,
    weak: 0
  };
  score += guarantorScores[input.guarantorCategory] || 0;

  // Years of Operation (3 points)
  if (input.yearsOfOperation >= 10) score += 3;
  else if (input.yearsOfOperation >= 5) score += 1;

  // Trade License Age (1 point)
  if (input.tradeLicenseAge >= 4) score += 2;
  else if (input.tradeLicenseAge >= 2) score += 1;

  // Rent Deed Period (1 point)
  score += input.rentDeedPeriod >= 3 ? 1 : 0;

  // Rent Advance (2 points)
  if (input.rentAdvance >= 500000) score += 2;

  return Math.min(score, 20);
}

// Credit Ratios Score Calculation (100 points total)
export function calculateCreditRatiosScore(input: CreditRatiosInput): {
  totalScore: number;
  breakdown: {
    profitability: number;
    debtBurden: number;
    leverage: number;
    interestIncome: number;
    liquidity: number;
    current: number;
  };
} {
  // Calculate derived values
  const income = calculateIncome(input);
  const profitabilityRatio = calculateProfitabilityRatio(input, income);
  const debtBurdenRatio = calculateDebtBurdenRatio(input, income);
  const leverageRatio = calculateLeverageRatio(input);
  const interestIncomeRatio = calculateInterestIncomeRatio(input, income);
  const liquidityRatio = calculateLiquidityRatio(input);
  const currentRatio = calculateCurrentRatio(input, income);

  // Calculate scores based on thresholds
  const profitabilityScore = calculateProfitabilityScore(profitabilityRatio, input.businessType);
  const debtBurdenScore = calculateDebtBurdenScore(debtBurdenRatio);
  const leverageScore = calculateLeverageScore(leverageRatio);
  const interestIncomeScore = calculateInterestIncomeScore(interestIncomeRatio);
  const liquidityScore = calculateLiquidityScore(liquidityRatio);
  const currentScore = calculateCurrentScore(currentRatio);

  const totalScore = profitabilityScore + debtBurdenScore + leverageScore +
                    interestIncomeScore + liquidityScore + currentScore;

  return {
    totalScore,
    breakdown: {
      profitability: profitabilityScore,
      debtBurden: debtBurdenScore,
      leverage: leverageScore,
      interestIncome: interestIncomeScore,
      liquidity: liquidityScore,
      current: currentScore
    }
  };
}

// Helper functions for ratio calculations
function calculateIncome(input: CreditRatiosInput): number {
  const grossProfitPercentage = (input.grossProfit / input.totalRevenue) * 100;
  return ((grossProfitPercentage - (input.averageExpenses / input.salesHistory6M) * 100) / 100) * input.salesHistory6M;
}

function calculateProfitabilityRatio(input: CreditRatiosInput, income: number): number {
  return (income / input.totalRevenue) * 100;
}

function calculateDebtBurdenRatio(input: CreditRatiosInput, income: number): number {
  return (input.monthlyInstallments / income) * 100;
}

function calculateLeverageRatio(input: CreditRatiosInput): number {
  return (input.totalDebt / input.totalAssets) * 100;
}

function calculateInterestIncomeRatio(input: CreditRatiosInput, income: number): number {
  return (input.monthlyInterest / income) * 100;
}

function calculateLiquidityRatio(input: CreditRatiosInput): number {
  return input.cashEquivalent / input.monthlyInstallments;
}

function calculateCurrentRatio(input: CreditRatiosInput, income: number): number {
  const outflow = input.monthlyInstallments + input.personalExpenses;
  const inflow = income + input.otherIncome;
  return (outflow / inflow) * 100;
}

// Scoring functions for ratios
function calculateProfitabilityScore(ratio: number, businessType: string): number {
  const threshold = businessType === 'wholesaler' ? 3 : 10;

  if (ratio >= threshold) return 22; // Green
  if (ratio >= threshold * 0.8) return 13; // Amber
  return 0; // Red
}

function calculateDebtBurdenScore(ratio: number): number {
  if (ratio <= 50) return 20; // Green
  if (ratio <= 60) return 12; // Amber
  return 0; // Red
}

function calculateLeverageScore(ratio: number): number {
  if (ratio <= 45) return 18; // Green
  if (ratio <= 60) return 10; // Amber
  return 0; // Red
}

function calculateInterestIncomeScore(ratio: number): number {
  if (ratio <= 8) return 12; // Green
  if (ratio <= 10) return 7; // Amber
  return 0; // Red
}

function calculateLiquidityScore(ratio: number): number {
  if (ratio >= 35) return 16; // Green
  if (ratio >= 20) return 9; // Amber
  return 0; // Red
}

function calculateCurrentScore(ratio: number): number {
  if (ratio <= 45) return 12; // Green
  if (ratio <= 60) return 7; // Amber
  return 0; // Red
}

// Main credit scoring function
export function calculateCompleteCreditScore(
  dataPointsInput: DataPointsInput,
  creditRatiosInput: CreditRatiosInput,
  borrowerAttributesScore: number = 75, // 5C score placeholder
  psychometricScore: number = 80, // PS score placeholder
  weights: {
    dataPointsWeight?: number;
    creditRatiosWeight?: number;
    borrowerAttributesWeight?: number;
    psychometricWeight?: number;
  } = {},
  thresholds: {
    minA?: number;
    minB?: number;
    minC?: number;
    minR?: number;
  } = {}
): ScoringResult {
  // Default weights
  const defaultWeights = {
    dataPointsWeight: 30,
    creditRatiosWeight: 20,
    borrowerAttributesWeight: 48,
    psychometricWeight: 2
  };

  const finalWeights = { ...defaultWeights, ...weights };

  // Calculate component scores
  const dataPointsResult = calculateDataPointsScore(dataPointsInput);
  const creditRatiosResult = calculateCreditRatiosScore(creditRatiosInput);

  // Normalize to 0-100 scale for final calculation
  const normalizedDP = (dataPointsResult.totalScore / 100) * 100; // Already 0-100
  const normalizedCR = (creditRatiosResult.totalScore / 100) * 100; // Already 0-100
  const normalized5C = borrowerAttributesScore; // Already 0-100
  const normalizedPS = psychometricScore; // Already 0-100

  // Calculate final score using the formula: 0.48*5C + 0.3*DP + 0.2*CR + 0.02*PS
  const totalScore = (
    (finalWeights.borrowerAttributesWeight / 100) * normalized5C +
    (finalWeights.dataPointsWeight / 100) * normalizedDP +
    (finalWeights.creditRatiosWeight / 100) * normalizedCR +
    (finalWeights.psychometricWeight / 100) * normalizedPS
  );

  // Default thresholds
  const defaultThresholds = {
    minA: 65,
    minB: 51,
    minC: 35,
    minR: 35
  };

  const finalThresholds = { ...defaultThresholds, ...thresholds };

  // Determine grade and loan slab adjustment
  let grade: 'A' | 'B' | 'C' | 'R';
  let loanSlabAdjustment: 'ONE_UP' | 'SAME' | 'ONE_DOWN' | 'REJECTED';

  if (totalScore >= finalThresholds.minA) {
    grade = 'A';
    loanSlabAdjustment = 'ONE_UP';
  } else if (totalScore >= finalThresholds.minB) {
    grade = 'B';
    loanSlabAdjustment = 'SAME';
  } else if (totalScore >= finalThresholds.minC) {
    grade = 'C';
    loanSlabAdjustment = 'ONE_DOWN';
  } else {
    grade = 'R';
    loanSlabAdjustment = 'REJECTED';
  }

  return {
    totalScore: Math.round(totalScore * 100) / 100,
    grade,
    loanSlabAdjustment,
    componentBreakdown: {
      dataPoints: {
        score: dataPointsResult.totalScore,
        maxScore: 100,
        breakdown: dataPointsResult.breakdown
      },
      creditRatios: {
        score: creditRatiosResult.totalScore,
        maxScore: 100,
        breakdown: creditRatiosResult.breakdown
      },
      borrowerAttributes: borrowerAttributesScore,
      psychometric: psychometricScore
    }
  };
}