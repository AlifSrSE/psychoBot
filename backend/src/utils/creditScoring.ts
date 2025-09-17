export interface BorrowerAttributesInput {
  // Character (25 points)
  fiNature: 'suppliers' | 'mfi' | 'nbfi' | 'bank' | 'drutoloan';
  repaymentAmount: number; // Proportion of loan repaid (0-100)
  defaultStatus: 'npl' | 'default' | 'overdue_7' | 'overdue_3' | 'on_time';
  personalTraits: number; // Verification officer assessment (0-1)
  rentPayDate: number; // Average last 6 months (1-31)
  bankTransactionVolume: number; // 1 year total
  mfsTransactionVolume: number; // Monthly average

  // Capital (15 points)
  totalInventoryValue: number;
  rentAdvance: number;
  leverageRatio: number; // Percentage
  currentRatio: number; // Percentage

  // Capacity (30 points)
  averageDailySales: number;
  lastMonthSales: number;
  otherIncome: number; // Last month
  businessExpenseRatio: number; // Percentage of revenue
  codMonthlyAverage: number; // Cash on Delivery
  personalExpenseRatio: number; // Percentage of income
  profitabilityRatio: number; // GP/Revenue percentage
  interestCoverageRatio: number; // Interest/Income percentage
  liquidityRatio: number; // Daily Sales/Installment
  debtBurdenRatio: number; // Installment/(GP + Other Income) percentage

  // Collateral (25 points)
  yearsOfResidency: number;
  guarantorCategory: 'strong' | 'medium' | 'weak';
  residencyStatus: 'permanent' | 'temporary';
  yearsOfOperation: number;

  // Conditions (5 points)
  sellerType: 'wholesaler' | 'retailer';
  businessTypeScore: number; // Based on approved business type chart (0-3)
}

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
    borrowerAttributes: number; // 5C score
    psychometric: number; // PS score
    borrowerAttributesBreakdown?: {
      character: number;
      capital: number;
      capacity: number;
      collateral: number;
      conditions: number;
    };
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

// 5C Scoring Functions

// Character Score (25 points)
export function calculateCharacterScore(input: BorrowerAttributesInput): number {
  let score = 0;

  // Credit History (20 points)
  const fiNatureScores = { suppliers: 3, mfi: 4, nbfi: 5, bank: 6, drutoloan: 7 };
  const repaidAmountScores = { 10: 1, 25: 2, 50: 3, 70: 4, 90: 5 };
  const defaultStatusScores = { npl: -8, default: 0, overdue_7: 4, overdue_3: 5, on_time: 8 };

  const fiScore = fiNatureScores[input.fiNature] || 0;
  const repaidScore = Object.entries(repaidAmountScores)
    .reverse()
    .find(([threshold]) => input.repaymentAmount >= parseInt(threshold))?.[1] || 0;
  const defaultScore = defaultStatusScores[input.defaultStatus] || 0;

  score += Math.max(0, fiScore + repaidScore + defaultScore); // Credit history can't be negative

  // Personal Traits (1 point)
  score += Math.min(1, Math.max(0, input.personalTraits));

  // Rent Pay Date (2 points)
  score += input.rentPayDate <= 15 ? 2 : 0;

  // Bank Transaction Volume (1 point)
  score += input.bankTransactionVolume >= 500000 ? 1 : 0;

  // MFS Transaction Volume (1 point)
  score += input.mfsTransactionVolume >= 50000 ? 1 : 0;

  return Math.min(score, 25);
}

// Capital Score (15 points)
export function calculateCapitalScore(input: BorrowerAttributesInput): number {
  let score = 0;

  // Total Inventory Value (5 points) - unitary method
  score += Math.min(5, (input.totalInventoryValue / 1000000) * 5);

  // Rent Advance (2.5 points) - unitary method
  score += Math.min(2.5, (input.rentAdvance / 500000) * 2.5);

  // Leverage Ratio (3.5 points)
  if (input.leverageRatio <= 20) score += 3.5;
  else if (input.leverageRatio <= 30) score += 2;
  else if (input.leverageRatio <= 40) score += 1;
  // >50% = 0

  // Current Ratio (4 points)
  if (input.currentRatio <= 20) score += 4;
  else if (input.currentRatio <= 30) score += 3;
  else if (input.currentRatio <= 40) score += 1;
  // >50% = 0

  return Math.min(score, 15);
}

// Capacity Score (30 points)
export function calculateCapacityScore(input: BorrowerAttributesInput): number {
  let score = 0;

  // Daily Sales Average (3 points)
  if (input.averageDailySales >= 35000) score += 3;
  else if (input.averageDailySales >= 20000) score += 2;
  else if (input.averageDailySales >= 7000) score += 1;

  // Total Sales Last Month (3 points)
  if (input.lastMonthSales >= 1000000) score += 3;
  else if (input.lastMonthSales >= 600000) score += 2;
  else if (input.lastMonthSales >= 300000) score += 1;

  // Other Income Last Month (3 points)
  if (input.otherIncome >= 100000) score += 3;
  else if (input.otherIncome >= 50000) score += 2;
  else if (input.otherIncome >= 30000) score += 1;

  // Business Expense % of Revenue (3 points)
  if (input.businessExpenseRatio <= 30) score += 3;
  else if (input.businessExpenseRatio <= 40) score += 2;
  else if (input.businessExpenseRatio <= 50) score += 1;

  // COD Monthly Average (3 points)
  if (input.codMonthlyAverage >= 300000) score += 3;
  else if (input.codMonthlyAverage >= 200000) score += 2;
  else if (input.codMonthlyAverage >= 100000) score += 1;

  // Personal Expense Last Month (3 points)
  if (input.personalExpenseRatio <= 25) score += 3;
  else if (input.personalExpenseRatio <= 30) score += 2;
  else if (input.personalExpenseRatio <= 35) score += 1;

  // Profitability Ratio GP/Revenue (3 points)
  if (input.profitabilityRatio >= 20) score += 3;
  else if (input.profitabilityRatio >= 15) score += 2;
  else if (input.profitabilityRatio >= 10) score += 1;

  // Interest Coverage Ratio (3 points)
  if (input.interestCoverageRatio <= 2.5) score += 3;
  else if (input.interestCoverageRatio <= 5) score += 2;
  else if (input.interestCoverageRatio <= 8) score += 1;

  // Liquidity Ratio (3 points)
  if (input.liquidityRatio >= 20) score += 3;
  else if (input.liquidityRatio >= 15) score += 2;
  else if (input.liquidityRatio >= 10) score += 1;

  // Debt-Burden Ratio (3 points)
  if (input.debtBurdenRatio <= 30) score += 3;
  else if (input.debtBurdenRatio <= 40) score += 2;
  else if (input.debtBurdenRatio <= 50) score += 1;

  return Math.min(score, 30);
}

// Collateral Score (25 points)
export function calculateCollateralScore(input: BorrowerAttributesInput): number {
  let score = 0;

  // Total Inventory Value (5 points)
  score += input.totalInventoryValue >= 1000000 ? 5 : 0;

  // Years of Residency (1 point)
  score += input.yearsOfResidency >= 5 ? 1 : 0;

  // Guarantor Category (10 points)
  const guarantorScores = { strong: 10, medium: 5, weak: 0 };
  score += guarantorScores[input.guarantorCategory] || 0;

  // Residency Status (7 points)
  score += input.residencyStatus === 'permanent' ? 7 : 0;

  // Rent Advance (1 point)
  score += input.rentAdvance >= 500000 ? 1 : 0;

  // Years of Operation (1 point)
  score += input.yearsOfOperation >= 5 ? 1 : 0;

  return Math.min(score, 25);
}

// Conditions Score (5 points)
export function calculateConditionsScore(input: BorrowerAttributesInput): number {
  let score = 0;

  // Seller Type (2 points)
  score += input.sellerType === 'wholesaler' ? 2 : 1;

  // Business Type (3 points)
  score += Math.min(3, Math.max(0, input.businessTypeScore));

  return Math.min(score, 5);
}

// Complete 5C Score Calculation (100 points total)
export function calculateBorrowerAttributesScore(input: BorrowerAttributesInput): {
  totalScore: number;
  breakdown: {
    character: number;
    capital: number;
    capacity: number;
    collateral: number;
    conditions: number;
  };
} {
  const character = calculateCharacterScore(input);
  const capital = calculateCapitalScore(input);
  const capacity = calculateCapacityScore(input);
  const collateral = calculateCollateralScore(input);
  const conditions = calculateConditionsScore(input);

  const totalScore = character + capital + capacity + collateral + conditions;

  return {
    totalScore,
    breakdown: {
      character,
      capital,
      capacity,
      collateral,
      conditions
    }
  };
}

// Red Flag Definitions
export interface RedFlag {
  code: string;
  type: 'hard' | 'soft';
  severity: number;
  triggered: boolean;
  suggestedAction?: string;
}

// Hard Red Flags (Auto-Reject)
const HARD_RED_FLAGS: Array<{
  code: string;
  condition: (input: DataPointsInput & CreditRatiosInput) => boolean;
  suggestedAction: string;
}> = [
  {
    code: 'ACTIVE_DEFAULT',
    condition: (input) => input.defaultTime === 'default',
    suggestedAction: 'Application rejected due to active default status'
  },
  {
    code: 'REVENUE_LESS_THAN_INSTALLMENT',
    condition: (input) => input.creditRatios.income < input.creditRatios.monthlyInstallments,
    suggestedAction: 'Application rejected due to insufficient income coverage'
  },
  {
    code: 'DBR_EXCEEDS_60',
    condition: (input) => calculateDebtBurdenRatio(input.creditRatios, input.creditRatios.income) > 60,
    suggestedAction: 'Application rejected due to high debt burden ratio'
  },
  {
    code: 'CURRENT_RATIO_EXCEEDS_60',
    condition: (input) => calculateCurrentRatio(input.creditRatios, input.creditRatios.income) > 60,
    suggestedAction: 'Application rejected due to high current ratio'
  },
  {
    code: 'PROFITABILITY_BELOW_THRESHOLD',
    condition: (input) => {
      const ratio = calculateProfitabilityRatio(input.creditRatios, input.creditRatios.income);
      const threshold = input.dataPoints.sellerType === 'wholesaler' ? 3 : 10;
      return ratio < threshold;
    },
    suggestedAction: 'Application rejected due to low profitability'
  },
  {
    code: 'LEVERAGE_RATIO_EXCEEDS_60',
    condition: (input) => calculateLeverageRatio(input.creditRatios) > 60,
    suggestedAction: 'Application rejected due to high leverage ratio'
  },
  {
    code: 'BLACKLISTED_BUSINESS',
    condition: (input) => {
      // Add logic for blacklisted business types
      const blacklistedTypes = ['illegal_business_type']; // Define based on requirements
      return blacklistedTypes.includes(input.dataPoints.sellerType);
    },
    suggestedAction: 'Application rejected due to blacklisted business type'
  }
];

// Soft Red Flags (Grade Limitation)
const SOFT_RED_FLAGS: Array<{
  code: string;
  condition: (input: DataPointsInput) => boolean;
  maxGrade: 'B' | 'C';
  suggestedAction: string;
}> = [
  {
    code: 'WEAK_GUARANTOR',
    condition: (input) => input.guarantorCategory === 'weak',
    maxGrade: 'B',
    suggestedAction: 'Grade limited to B due to weak guarantor'
  },
  {
    code: 'BUSINESS_LICENSE_AGE_LESS_2',
    condition: (input) => input.tradeLicenseAge < 2,
    maxGrade: 'B',
    suggestedAction: 'Grade limited to B due to recent business license'
  },
  {
    code: 'HIGH_CONCENTRATION_RISK',
    condition: (input) => {
      // Add logic for customer/supplier concentration
      return false; // Placeholder - implement based on requirements
    },
    maxGrade: 'B',
    suggestedAction: 'Grade limited to B due to high concentration risk'
  },
  {
    code: 'SEASONAL_DEPENDENCY',
    condition: (input) => {
      // Add logic for seasonal revenue dependency
      return false; // Placeholder - implement based on requirements
    },
    maxGrade: 'C',
    suggestedAction: 'Grade limited to C due to seasonal dependency'
  },
  {
    code: 'POOR_RECORD_KEEPING',
    condition: (input) => {
      // Add logic for poor record keeping
      return false; // Placeholder - implement based on requirements
    },
    maxGrade: 'C',
    suggestedAction: 'Grade limited to C due to poor record keeping'
  },
  {
    code: 'NO_DIGITAL_FOOTPRINT',
    condition: (input) => {
      // Add logic for digital footprint
      return input.bankTransactionVolume < 100000 || input.mfsTransactionVolume < 10000;
    },
    maxGrade: 'C',
    suggestedAction: 'Grade limited to C due to limited digital footprint'
  }
];

// Function to check red flags
export function checkRedFlags(
  dataPointsInput: DataPointsInput,
  creditRatiosInput: CreditRatiosInput
): RedFlag[] {
  const redFlags: RedFlag[] = [];

  // Check hard red flags
  for (const flag of HARD_RED_FLAGS) {
    if (flag.condition({ ...dataPointsInput, creditRatios: creditRatiosInput })) {
      redFlags.push({
        code: flag.code,
        type: 'hard',
        severity: 5,
        triggered: true,
        suggestedAction: flag.suggestedAction
      });
    }
  }

  // Check soft red flags
  for (const flag of SOFT_RED_FLAGS) {
    if (flag.condition(dataPointsInput)) {
      redFlags.push({
        code: flag.code,
        type: 'soft',
        severity: 3,
        triggered: true,
        suggestedAction: flag.suggestedAction
      });
    }
  }

  return redFlags;
}

// Loan Terms Calculation
export interface LoanTerms {
  maxLoanAmount: number;
  recommendedLoanAmount: number;
  interestRate: number;
  tenure: number;
  monthlyInstallment: number;
  partnerMatches: PartnerMatch[];
}

export interface PartnerMatch {
  partnerId: string;
  partnerName: string;
  matchScore: number;
  interestRate: number;
  maxAmount: number;
  terms: string;
  reason: string;
}

// Calculate loan terms
export function calculateLoanTerms(
  totalScore: number,
  grade: 'A' | 'B' | 'C' | 'R',
  input: DataPointsInput & CreditRatiosInput,
  redFlags: RedFlag[]
): LoanTerms {
  // Income-based cap calculation
  const monthlyIncome = input.creditRatios.income;
  const existingObligations = input.creditRatios.monthlyInstallments;
  const incomeBasedCap = (monthlyIncome - existingObligations) * 6 * 36; // 6 months * 36 months tenure

  // DBR-based cap
  const dbrBasedCap = ((monthlyIncome - existingObligations) / 0.6) * 12 * 36;

  // Asset-based cap
  const assetBasedCap = input.creditRatios.totalAssets * 0.6;

  // Base max loan amount
  const baseMaxAmount = Math.min(incomeBasedCap, dbrBasedCap, assetBasedCap);

  // Grade adjustment
  let gradeMultiplier = 1.0;
  switch (grade) {
    case 'A': gradeMultiplier = 1.0; break;
    case 'B': gradeMultiplier = 0.85; break;
    case 'C': gradeMultiplier = 0.6; break;
    case 'R': gradeMultiplier = 0.0; break;
  }

  const maxLoanAmount = baseMaxAmount * gradeMultiplier;

  // Apply red flag adjustments
  const softRedFlags = redFlags.filter(flag => flag.type === 'soft' && flag.triggered);
  if (softRedFlags.length > 0) {
    const maxGradeFromFlags = softRedFlags.reduce((max, flag) => {
      const flagMaxGrade = SOFT_RED_FLAGS.find(f => f.code === flag.code)?.maxGrade;
      if (flagMaxGrade === 'B' && max !== 'C') return 'B';
      if (flagMaxGrade === 'C') return 'C';
      return max;
    }, grade as 'A' | 'B' | 'C');

    if (maxGradeFromFlags !== grade) {
      switch (maxGradeFromFlags) {
        case 'B': gradeMultiplier = 0.85; break;
        case 'C': gradeMultiplier = 0.6; break;
      }
    }
  }

  const recommendedLoanAmount = maxLoanAmount;

  // Interest rate based on grade
  let interestRate = 0.12; // 12% base
  switch (grade) {
    case 'A': interestRate = 0.10; break;
    case 'B': interestRate = 0.12; break;
    case 'C': interestRate = 0.15; break;
    case 'R': interestRate = 0.20; break;
  }

  // Tenure (months)
  const tenure = 36;

  // Monthly installment calculation
  const monthlyInstallment = (recommendedLoanAmount * (interestRate / 12) * Math.pow(1 + interestRate / 12, tenure)) /
                            (Math.pow(1 + interestRate / 12, tenure) - 1);

  // Partner matching (simplified)
  const partnerMatches = generatePartnerMatches(grade, recommendedLoanAmount, input);

  return {
    maxLoanAmount: Math.round(maxLoanAmount),
    recommendedLoanAmount: Math.round(recommendedLoanAmount),
    interestRate,
    tenure,
    monthlyInstallment: Math.round(monthlyInstallment),
    partnerMatches
  };
}

// Generate partner matches
function generatePartnerMatches(
  grade: 'A' | 'B' | 'C' | 'R',
  loanAmount: number,
  input: DataPointsInput
): PartnerMatch[] {
  const partners = [
    {
      partnerId: 'BANK_001',
      partnerName: 'Prime Bank',
      criteria: { minGrade: 'A', maxAmount: 5000000, industries: ['wholesaler', 'retailer'] },
      baseRate: 0.10
    },
    {
      partnerId: 'MFI_001',
      partnerName: 'Trust MFI',
      criteria: { minGrade: 'B', maxAmount: 1000000, industries: ['retailer'] },
      baseRate: 0.15
    },
    {
      partnerId: 'NBFI_001',
      partnerName: 'Capital NBFI',
      criteria: { minGrade: 'C', maxAmount: 2000000, industries: ['wholesaler', 'retailer'] },
      baseRate: 0.18
    }
  ];

  return partners
    .filter(partner => {
      const gradeOrder = { 'A': 4, 'B': 3, 'C': 2, 'R': 1 };
      return gradeOrder[grade] >= gradeOrder[partner.criteria.minGrade as keyof typeof gradeOrder] &&
             loanAmount <= partner.criteria.maxAmount &&
             partner.criteria.industries.includes(input.sellerType);
    })
    .map(partner => ({
      partnerId: partner.partnerId,
      partnerName: partner.partnerName,
      matchScore: Math.random() * 100, // Simplified scoring
      interestRate: partner.baseRate,
      maxAmount: partner.criteria.maxAmount,
      terms: `Up to ${partner.criteria.maxAmount.toLocaleString()} BDT, ${partner.baseRate * 100}% interest`,
      reason: `Matches grade ${grade} and industry ${input.sellerType}`
    }))
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3);
}

// Main credit scoring function
export function calculateCompleteCreditScore(
  dataPointsInput: DataPointsInput,
  creditRatiosInput: CreditRatiosInput,
  borrowerAttributesInput?: BorrowerAttributesInput, // New detailed 5C input
  borrowerAttributesScoreFallback: number = 75, // Fallback simple score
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
): ScoringResult & { redFlags: RedFlag[]; loanTerms: LoanTerms } {
  // Default weights (matching documentation)
  const defaultWeights = {
    dataPointsWeight: 30,
    creditRatiosWeight: 20,
    borrowerAttributesWeight: 48,
    psychometricWeight: 2
  };

  const finalWeights = { ...defaultWeights, ...weights };

  // Check red flags first
  const redFlags = checkRedFlags(dataPointsInput, creditRatiosInput);

  // If hard red flags are triggered, reject immediately
  const hardRedFlags = redFlags.filter(flag => flag.type === 'hard' && flag.triggered);
  if (hardRedFlags.length > 0) {
    return {
      totalScore: 0,
      grade: 'R',
      loanSlabAdjustment: 'REJECTED',
      componentBreakdown: {
        dataPoints: { score: 0, maxScore: 100, breakdown: { financialDiscipline: 0, businessPerformance: 0, compliance: 0 } },
        creditRatios: { score: 0, maxScore: 100, breakdown: { profitability: 0, debtBurden: 0, leverage: 0, interestIncome: 0, liquidity: 0, current: 0 } },
        borrowerAttributes: 0,
        psychometric: 0
      },
      redFlags,
      loanTerms: {
        maxLoanAmount: 0,
        recommendedLoanAmount: 0,
        interestRate: 0,
        tenure: 0,
        monthlyInstallment: 0,
        partnerMatches: []
      }
    };
  }

  // Calculate component scores
  const dataPointsResult = calculateDataPointsScore(dataPointsInput);
  const creditRatiosResult = calculateCreditRatiosScore(creditRatiosInput);

  // Calculate 5C score (either detailed calculation or fallback)
  let borrowerAttributesScore: number;
  let borrowerAttributesBreakdown: any = {};

  if (borrowerAttributesInput) {
    const attributesResult = calculateBorrowerAttributesScore(borrowerAttributesInput);
    borrowerAttributesScore = attributesResult.totalScore;
    borrowerAttributesBreakdown = attributesResult.breakdown;
  } else {
    borrowerAttributesScore = borrowerAttributesScoreFallback;
  }

  // Calculate final score using the exact formula from documentation: 0.48*5C + 0.3*DP + 0.2*CR + 0.02*PS
  const totalScore = (
    0.48 * borrowerAttributesScore +
    0.3 * dataPointsResult.totalScore +
    0.2 * creditRatiosResult.totalScore +
    0.02 * psychometricScore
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

  // Apply soft red flag grade limitations
  const softRedFlags = redFlags.filter(flag => flag.type === 'soft' && flag.triggered);
  if (softRedFlags.length > 0) {
    const maxGradeFromFlags = softRedFlags.reduce((max, flag) => {
      const flagMaxGrade = SOFT_RED_FLAGS.find(f => f.code === flag.code)?.maxGrade;
      if (flagMaxGrade === 'B' && max !== 'C') return 'B';
      if (flagMaxGrade === 'C') return 'C';
      return max;
    }, grade);

    if (maxGradeFromFlags !== grade) {
      grade = maxGradeFromFlags;
      loanSlabAdjustment = maxGradeFromFlags === 'B' ? 'SAME' : 'ONE_DOWN';
    }
  }

  // Calculate loan terms
  const loanTerms = calculateLoanTerms(totalScore, grade, { ...dataPointsInput, creditRatios: creditRatiosInput }, redFlags);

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
      psychometric: psychometricScore,
      borrowerAttributesBreakdown: borrowerAttributesBreakdown
    },
    redFlags,
    loanTerms
  };
}