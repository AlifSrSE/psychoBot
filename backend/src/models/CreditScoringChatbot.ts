import mongoose, { Document, Schema } from 'mongoose';

export interface ICreditScoringChatbot extends Document {
  sessionId: string;
  borrowerId: string;
  applicationId?: string;

  // Session state
  currentSegment: number;
  currentQuestionIndex: number;
  status: 'in_progress' | 'completed' | 'abandoned';

  // Responses collected
  responses: Array<{
    questionId: string;
    segment: number;
    segmentName: string;
    variable: string;
    answer: string | number;
    timestamp: Date;
  }>;

  // Parsed inputs for scoring
  inputs: {
    // Segment 1: Basic Profile & Financial Discipline
    fi_nature?: string;
    repayment_percent?: string;
    default_status?: string;

    // Segment 2: Rent & Transactions
    rent_pay_date?: string;
    bank_txn_volume?: string;
    mfs_txn_volume?: string;

    // Segment 3: Business Type & Operations
    business_type?: string;
    seller_type?: string;
    inventory_value?: string;

    // Segment 4: Sales & Expenses
    avg_daily_sales?: string;
    last_month_sales?: string;
    other_income?: string;
    total_expense?: string;

    // Segment 5: Compliance & Stability
    personal_expense?: string;
    previous_occupation?: string;
    residency_status?: string;
    guarantor_category?: string;
    years_operation?: string;
    trade_license_age?: string;
    rent_deed_period?: string;
    rent_advance?: string;

    // Segment 6: Financial Ratios (numeric values)
    gross_profit?: number;
    total_revenue?: number;
    monthly_installment?: number;
    total_debt?: number;
    total_assets?: number;
    monthly_interest_payment?: number;
    cash_equivalent?: number;

    // Segment 7: 5C Borrower Attributes
    credit_history_score?: string;
    personal_traits_score?: string;
    collateral_value?: string;
    seller_type_score?: string;
    business_condition_score?: string;

    // Segment 8: Psychometric Test
    psychometric_q1_score?: number;
    psychometric_q2_score?: number;
    psychometric_q3_score?: number;
    psychometric_q4_score?: number;
    psychometric_q5_score?: number;
  };

  // Calculated scores
  scores?: {
    dataPointsScore: number;
    creditRatiosScore: number;
    borrowerAttributesScore: number;
    psychometricScore: number;
    totalScore: number;
    grade: 'A' | 'B' | 'C' | 'R';
    componentBreakdown: {
      dataPoints: number;
      creditRatios: number;
      borrowerAttributes: number;
      psychometric: number;
    };
  };

  // Session metadata
  startedAt: Date;
  completedAt?: Date;
  lastActivityAt: Date;
  abandonedAt?: Date;

  // Progress tracking
  progress: {
    currentSegment: number;
    currentQuestionIndex: number;
    totalQuestions: number;
    completedQuestions: number;
    percentageComplete: number;
  };

  // User agent and session info
  userAgent?: string;
  ipAddress?: string;
  deviceInfo?: {
    type: 'desktop' | 'mobile' | 'tablet';
    os: string;
    browser: string;
  };
}

const CreditScoringChatbotSchema = new Schema<ICreditScoringChatbot>({
  sessionId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  borrowerId: {
    type: String,
    required: true,
    index: true
  },
  applicationId: {
    type: String,
    index: true
  },

  // Session state
  currentSegment: {
    type: Number,
    default: 1,
    min: 1,
    max: 8
  },
  currentQuestionIndex: {
    type: Number,
    default: 0,
    min: 0
  },
  status: {
    type: String,
    enum: ['in_progress', 'completed', 'abandoned'],
    default: 'in_progress'
  },

  // Responses
  responses: [{
    questionId: { type: String, required: true },
    segment: { type: Number, required: true },
    segmentName: { type: String, required: true },
    variable: { type: String, required: true },
    answer: { type: Schema.Types.Mixed, required: true },
    timestamp: { type: Date, default: Date.now }
  }],

  // Parsed inputs
  inputs: {
    // Segment 1
    fi_nature: String,
    repayment_percent: String,
    default_status: String,

    // Segment 2
    rent_pay_date: String,
    bank_txn_volume: String,
    mfs_txn_volume: String,

    // Segment 3
    business_type: String,
    seller_type: String,
    inventory_value: String,

    // Segment 4
    avg_daily_sales: String,
    last_month_sales: String,
    other_income: String,
    total_expense: String,

    // Segment 5
    personal_expense: String,
    previous_occupation: String,
    residency_status: String,
    guarantor_category: String,
    years_operation: String,
    trade_license_age: String,
    rent_deed_period: String,
    rent_advance: String,

    // Segment 6 (numeric)
    gross_profit: Number,
    total_revenue: Number,
    monthly_installment: Number,
    total_debt: Number,
    total_assets: Number,
    monthly_interest_payment: Number,
    cash_equivalent: Number,

    // Segment 7
    credit_history_score: String,
    personal_traits_score: String,
    collateral_value: String,
    seller_type_score: String,
    business_condition_score: String,

    // Segment 8
    psychometric_q1_score: Number,
    psychometric_q2_score: Number,
    psychometric_q3_score: Number,
    psychometric_q4_score: Number,
    psychometric_q5_score: Number
  },

  // Calculated scores
  scores: {
    dataPointsScore: { type: Number, min: 0, max: 100 },
    creditRatiosScore: { type: Number, min: 0, max: 100 },
    borrowerAttributesScore: { type: Number, min: 0, max: 100 },
    psychometricScore: { type: Number, min: 0, max: 100 },
    totalScore: { type: Number, min: 0, max: 100 },
    grade: { type: String, enum: ['A', 'B', 'C', 'R'] },
    componentBreakdown: {
      dataPoints: { type: Number, min: 0, max: 100 },
      creditRatios: { type: Number, min: 0, max: 100 },
      borrowerAttributes: { type: Number, min: 0, max: 100 },
      psychometric: { type: Number, min: 0, max: 100 }
    }
  },

  // Session metadata
  startedAt: {
    type: Date,
    default: Date.now
  },
  completedAt: Date,
  lastActivityAt: {
    type: Date,
    default: Date.now
  },
  abandonedAt: Date,

  // Progress tracking
  progress: {
    currentSegment: { type: Number, default: 1 },
    currentQuestionIndex: { type: Number, default: 0 },
    totalQuestions: { type: Number, default: 40 }, // Total questions across all segments
    completedQuestions: { type: Number, default: 0 },
    percentageComplete: { type: Number, default: 0, min: 0, max: 100 }
  },

  // User agent and session info
  userAgent: String,
  ipAddress: String,
  deviceInfo: {
    type: { type: String, enum: ['desktop', 'mobile', 'tablet'] },
    os: String,
    browser: String
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for efficient queries
CreditScoringChatbotSchema.index({ borrowerId: 1, createdAt: -1 });
CreditScoringChatbotSchema.index({ applicationId: 1 });
CreditScoringChatbotSchema.index({ status: 1 });
CreditScoringChatbotSchema.index({ 'progress.percentageComplete': 1 });

// Virtual for session duration
CreditScoringChatbotSchema.virtual('duration').get(function() {
  const endTime = this.completedAt || this.abandonedAt || new Date();
  return Math.round((endTime.getTime() - this.startedAt.getTime()) / 1000); // in seconds
});

// Virtual for average time per question
CreditScoringChatbotSchema.virtual('averageTimePerQuestion').get(function() {
  if (this.responses.length === 0) return 0;
  const endTime = this.completedAt || this.abandonedAt || new Date();
  const duration = Math.round((endTime.getTime() - this.startedAt.getTime()) / 1000);
  return Math.round(duration / this.responses.length);
});

// Pre-save middleware to update progress and last activity
CreditScoringChatbotSchema.pre('save', function(next) {
  this.lastActivityAt = new Date();

  // Update progress
  this.progress.currentSegment = this.currentSegment;
  this.progress.currentQuestionIndex = this.currentQuestionIndex;
  this.progress.completedQuestions = this.responses.length;
  this.progress.percentageComplete = Math.round((this.responses.length / this.progress.totalQuestions) * 100);

  // Update status based on progress
  if (this.progress.percentageComplete >= 100 && this.status === 'in_progress') {
    this.status = 'completed';
    this.completedAt = new Date();
  }

  next();
});

// Static method to create a new session
CreditScoringChatbotSchema.statics.createSession = function(
  borrowerId: string,
  applicationId?: string,
  userAgent?: string,
  ipAddress?: string
) {
  const sessionId = `CS_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  return new this({
    sessionId,
    borrowerId,
    applicationId,
    userAgent,
    ipAddress,
    progress: {
      currentSegment: 1,
      currentQuestionIndex: 0,
      totalQuestions: 40,
      completedQuestions: 0,
      percentageComplete: 0
    }
  });
};

// Static method to find active sessions
CreditScoringChatbotSchema.statics.findActiveSessions = function(borrowerId: string) {
  return this.find({
    borrowerId,
    status: 'in_progress',
    lastActivityAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } // Active within last 24 hours
  }).sort({ lastActivityAt: -1 });
};

export default mongoose.model<ICreditScoringChatbot>('CreditScoringChatbot', CreditScoringChatbotSchema);