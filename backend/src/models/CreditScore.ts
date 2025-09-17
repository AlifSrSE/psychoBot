import mongoose, { Document, Schema } from 'mongoose';

export interface ICreditScore extends Document {
  borrowerId: string;
  applicationId: string;

  // Original Input Data (for recalculation)
  dataPoints: {
    fiNature: 'suppliers' | 'mfi' | 'nbfi' | 'bank' | 'drutoloan';
    repaymentAmount: number;
    defaultTime: 'default' | 'overdue_7' | 'overdue_3' | 'on_time';
    rentPayDate: number;
    bankTransactionVolume: number;
    mfsTransactionVolume: number;
    sellerType: 'wholesaler' | 'retailer';
    inventoryValue: number;
    productPurchasePrice: number;
    stockHistory: number;
    averageDailySales: number;
    lastMonthSales: number;
    salesHistory: number;
    cashOnDelivery: number;
    otherIncome: number;
    totalExpense: number;
    salaryExpense: number;
    rentUtilityExpense: number;
    expenseHistory: number;
    deliveriesCount: number;
    personalExpense: number;
    previousOccupation: 'same' | 'different';
    residencyStatus: 'permanent' | 'temporary';
    yearsOfResidency: number;
    guarantorCategory: 'strong' | 'medium' | 'weak';
    yearsOfOperation: number;
    tradeLicenseAge: number;
    rentDeedPeriod: number;
    rentAdvance: number;
  };
  creditRatios: {
    grossProfit: number;
    totalRevenue: number;
    averageExpenses: number;
    salesHistory6M: number;
    monthlyInstallments: number;
    totalDebt: number;
    totalAssets: number;
    monthlyInterest: number;
    cashEquivalent: number;
    currentLiability: number;
    income: number;
    otherIncome: number;
    personalExpenses: number;
    businessType: 'wholesaler' | 'retailer';
  };

  // Component Scores (0-100 scale)
  dataPointsScore: number; // DP
  creditRatiosScore: number; // CR
  borrowerAttributesScore: number; // 5C
  psychometricScore: number; // PS

  // Weights (configurable)
  dataPointsWeight: number; // Default: 30
  creditRatiosWeight: number; // Default: 20
  borrowerAttributesWeight: number; // Default: 48
  psychometricWeight: number; // Default: 2

  // Calculated Scores
  totalScore: number; // 0.48*5C + 0.3*DP + 0.2*CR + 0.02*PS
  grade: 'A' | 'B' | 'C' | 'R';
  loanSlabAdjustment: 'ONE_UP' | 'SAME' | 'ONE_DOWN' | 'REJECTED';

  // Thresholds (configurable)
  gradeThresholds: {
    minA: number; // Default: 65
    minB: number; // Default: 51
    minC: number; // Default: 35
    minR: number; // Default: 35 (below this)
  };

  // Red Flags
  redFlags: Array<{
    code: string;
    type: 'hard' | 'soft';
    severity: number;
    triggered: boolean;
    suggestedAction?: string;
  }>;

  // Metadata
  calculatedAt: Date;
  calculatedBy?: string;
  status: 'draft' | 'final' | 'challenged' | 'overridden';
  notes?: string;

  // Loan Terms
  loanTerms: {
    maxLoanAmount: number;
    recommendedLoanAmount: number;
    interestRate: number;
    tenure: number;
    monthlyInstallment: number;
    partnerMatches: Array<{
      partnerId: string;
      partnerName: string;
      matchScore: number;
      interestRate: number;
      maxAmount: number;
      terms: string;
      reason: string;
    }>;
  };

  // Monitoring
  monitoring: {
    lastPaymentDate?: Date;
    paymentStreak: number;
    cashFlowTrend: 'improving' | 'stable' | 'declining';
    expenseSpikeAlerts: Array<{
      date: Date;
      amount: number;
      threshold: number;
    }>;
    behavioralPatternChanges: Array<{
      date: Date;
      changeType: string;
      description: string;
    }>;
    riskLevel: 'low' | 'medium' | 'high';
  };

  // Audit trail
  version: number;
  history: Array<{
    version: number;
    changes: Record<string, any>;
    changedBy: string;
    changedAt: Date;
    reason?: string;
  }>;
}

const CreditScoreSchema = new Schema<ICreditScore>({
  borrowerId: {
    type: String,
    required: true,
    index: true
  },
  applicationId: {
   type: String,
   required: true,
   unique: true
 },

  // Original Input Data
  dataPoints: {
    fiNature: { type: String, enum: ['suppliers', 'mfi', 'nbfi', 'bank', 'drutoloan'], required: true },
    repaymentAmount: { type: Number, required: true },
    defaultTime: { type: String, enum: ['default', 'overdue_7', 'overdue_3', 'on_time'], required: true },
    rentPayDate: { type: Number, min: 1, max: 31, required: true },
    bankTransactionVolume: { type: Number, required: true },
    mfsTransactionVolume: { type: Number, required: true },
    sellerType: { type: String, enum: ['wholesaler', 'retailer'], required: true },
    inventoryValue: { type: Number, required: true },
    productPurchasePrice: { type: Number, required: true },
    stockHistory: { type: Number, required: true },
    averageDailySales: { type: Number, required: true },
    lastMonthSales: { type: Number, required: true },
    salesHistory: { type: Number, required: true },
    cashOnDelivery: { type: Number, required: true },
    otherIncome: { type: Number, required: true },
    totalExpense: { type: Number, required: true },
    salaryExpense: { type: Number, required: true },
    rentUtilityExpense: { type: Number, required: true },
    expenseHistory: { type: Number, required: true },
    deliveriesCount: { type: Number, required: true },
    personalExpense: { type: Number, required: true },
    previousOccupation: { type: String, enum: ['same', 'different'], required: true },
    residencyStatus: { type: String, enum: ['permanent', 'temporary'], required: true },
    yearsOfResidency: { type: Number, required: true },
    guarantorCategory: { type: String, enum: ['strong', 'medium', 'weak'], required: true },
    yearsOfOperation: { type: Number, required: true },
    tradeLicenseAge: { type: Number, required: true },
    rentDeedPeriod: { type: Number, required: true },
    rentAdvance: { type: Number, required: true }
  },
  creditRatios: {
    grossProfit: { type: Number, required: true },
    totalRevenue: { type: Number, required: true },
    averageExpenses: { type: Number, required: true },
    salesHistory6M: { type: Number, required: true },
    monthlyInstallments: { type: Number, required: true },
    totalDebt: { type: Number, required: true },
    totalAssets: { type: Number, required: true },
    monthlyInterest: { type: Number, required: true },
    cashEquivalent: { type: Number, required: true },
    currentLiability: { type: Number, required: true },
    income: { type: Number, required: true },
    otherIncome: { type: Number, required: true },
    personalExpenses: { type: Number, required: true },
    businessType: { type: String, enum: ['wholesaler', 'retailer'], required: true }
  },

  // Component Scores
  dataPointsScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  creditRatiosScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  borrowerAttributesScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  psychometricScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },

  // Weights
  dataPointsWeight: {
    type: Number,
    default: 30,
    min: 0,
    max: 100
  },
  creditRatiosWeight: {
    type: Number,
    default: 20,
    min: 0,
    max: 100
  },
  borrowerAttributesWeight: {
    type: Number,
    default: 48,
    min: 0,
    max: 100
  },
  psychometricWeight: {
    type: Number,
    default: 2,
    min: 0,
    max: 100
  },

  // Calculated Scores
  totalScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  grade: {
    type: String,
    enum: ['A', 'B', 'C', 'R'],
    required: true
  },
  loanSlabAdjustment: {
    type: String,
    enum: ['ONE_UP', 'SAME', 'ONE_DOWN', 'REJECTED'],
    required: true
  },

  // Thresholds
  gradeThresholds: {
    minA: { type: Number, default: 65 },
    minB: { type: Number, default: 51 },
    minC: { type: Number, default: 35 },
    minR: { type: Number, default: 35 }
  },

  // Red Flags
  redFlags: [{
    code: { type: String, required: true },
    type: { type: String, enum: ['hard', 'soft'], required: true },
    severity: { type: Number, min: 1, max: 5, required: true },
    triggered: { type: Boolean, default: false },
    suggestedAction: String
  }],

  // Metadata
  calculatedAt: {
    type: Date,
    default: Date.now
  },
  calculatedBy: String,
  status: {
    type: String,
    enum: ['draft', 'final', 'challenged', 'overridden'],
    default: 'draft'
  },
  notes: String,

  // Loan Terms
  loanTerms: {
    maxLoanAmount: { type: Number, required: true },
    recommendedLoanAmount: { type: Number, required: true },
    interestRate: { type: Number, required: true },
    tenure: { type: Number, required: true },
    monthlyInstallment: { type: Number, required: true },
    partnerMatches: [{
      partnerId: { type: String, required: true },
      partnerName: { type: String, required: true },
      matchScore: { type: Number, required: true },
      interestRate: { type: Number, required: true },
      maxAmount: { type: Number, required: true },
      terms: { type: String, required: true },
      reason: { type: String, required: true }
    }]
  },

  // Monitoring
  monitoring: {
    lastPaymentDate: Date,
    paymentStreak: { type: Number, default: 0 },
    cashFlowTrend: {
      type: String,
      enum: ['improving', 'stable', 'declining'],
      default: 'stable'
    },
    expenseSpikeAlerts: [{
      date: { type: Date, required: true },
      amount: { type: Number, required: true },
      threshold: { type: Number, required: true }
    }],
    behavioralPatternChanges: [{
      date: { type: Date, required: true },
      changeType: { type: String, required: true },
      description: { type: String, required: true }
    }],
    riskLevel: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    }
  },

  // Audit trail
  version: {
    type: Number,
    default: 1
  },
  history: [{
    version: { type: Number, required: true },
    changes: { type: Schema.Types.Mixed },
    changedBy: { type: String, required: true },
    changedAt: { type: Date, default: Date.now },
    reason: String
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
CreditScoreSchema.index({ borrowerId: 1, createdAt: -1 });
CreditScoreSchema.index({ applicationId: 1 });
CreditScoreSchema.index({ grade: 1 });
CreditScoreSchema.index({ status: 1 });

// Virtual for formatted grade description
CreditScoreSchema.virtual('gradeDescription').get(function() {
  const descriptions = {
    'A': 'Eligible for increased loan limits or reduced interest rates',
    'B': 'Eligible under normal loan terms',
    'C': 'Eligible with reduced loan limits or higher interest rates',
    'R': 'Loan application rejected'
  };
  return descriptions[this.grade];
});

// Pre-save middleware to calculate total score and grade
CreditScoreSchema.pre('save', function(next) {
  // Calculate total score using the formula: 0.48*5C + 0.3*DP + 0.2*CR + 0.02*PS
  const normalized5C = (this.borrowerAttributesWeight / 100) * this.borrowerAttributesScore;
  const normalizedDP = (this.dataPointsWeight / 100) * this.dataPointsScore;
  const normalizedCR = (this.creditRatiosWeight / 100) * this.creditRatiosScore;
  const normalizedPS = (this.psychometricWeight / 100) * this.psychometricScore;

  this.totalScore = normalized5C + normalizedDP + normalizedCR + normalizedPS;

  // Determine grade based on thresholds
  if (this.totalScore >= this.gradeThresholds.minA) {
    this.grade = 'A';
    this.loanSlabAdjustment = 'ONE_UP';
  } else if (this.totalScore >= this.gradeThresholds.minB) {
    this.grade = 'B';
    this.loanSlabAdjustment = 'SAME';
  } else if (this.totalScore >= this.gradeThresholds.minC) {
    this.grade = 'C';
    this.loanSlabAdjustment = 'ONE_DOWN';
  } else {
    this.grade = 'R';
    this.loanSlabAdjustment = 'REJECTED';
  }

  next();
});

// Static method to calculate credit score
CreditScoreSchema.statics.calculateScore = function(
  dataPointsScore: number,
  creditRatiosScore: number,
  borrowerAttributesScore: number,
  psychometricScore: number,
  weights?: {
    dataPointsWeight?: number;
    creditRatiosWeight?: number;
    borrowerAttributesWeight?: number;
    psychometricWeight?: number;
  },
  thresholds?: {
    minA?: number;
    minB?: number;
    minC?: number;
    minR?: number;
  }
) {
  const defaultWeights = {
    dataPointsWeight: 30,
    creditRatiosWeight: 20,
    borrowerAttributesWeight: 48,
    psychometricWeight: 2
  };

  const finalWeights = { ...defaultWeights, ...weights };

  const defaultThresholds = {
    minA: 65,
    minB: 51,
    minC: 35,
    minR: 35
  };

  const finalThresholds = { ...defaultThresholds, ...thresholds };

  // Calculate total score
  const normalized5C = (finalWeights.borrowerAttributesWeight / 100) * borrowerAttributesScore;
  const normalizedDP = (finalWeights.dataPointsWeight / 100) * dataPointsScore;
  const normalizedCR = (finalWeights.creditRatiosWeight / 100) * creditRatiosScore;
  const normalizedPS = (finalWeights.psychometricWeight / 100) * psychometricScore;

  const totalScore = normalized5C + normalizedDP + normalizedCR + normalizedPS;

  // Determine grade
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
      dataPoints: { score: dataPointsScore, weight: finalWeights.dataPointsWeight, contribution: normalizedDP },
      creditRatios: { score: creditRatiosScore, weight: finalWeights.creditRatiosWeight, contribution: normalizedCR },
      borrowerAttributes: { score: borrowerAttributesScore, weight: finalWeights.borrowerAttributesWeight, contribution: normalized5C },
      psychometric: { score: psychometricScore, weight: finalWeights.psychometricWeight, contribution: normalizedPS }
    }
  };
};

export default mongoose.model<ICreditScore>('CreditScore', CreditScoreSchema);