export interface User {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'user' | 'psychologist' | 'verification-officer' | 'super-admin';
    createdAt: string;
    lastActive: string;
    permissions?: UserPermissions;
  }

export interface UserPermissions {
    canChallengeRedFlags: boolean;
    canApproveGradeChanges: boolean;
    canViewAllRedFlags: boolean;
    canExportData: boolean;
    canManageUsers: boolean;
  }
  
  export interface Assessment {
    id: string;
    title: string;
    description: string;
    category: 'personality' | 'cognitive' | 'behavioral' | 'emotional' | 'credit-scoring';
    questions: Question[];
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    estimatedDuration: number;
    segments?: AssessmentSegment[];
  }

  export interface AssessmentSegment {
    id: string;
    name: string;
    segment: number;
    questions: SegmentQuestion[];
  }

  export interface SegmentQuestion {
    id: string;
    question: string;
    variable: string;
    options?: string[] | ScoreOption[];
    input_type?: 'numeric' | 'text' | 'select';
    variables?: string[];
  }

  export interface ScoreOption {
    label: string;
    points: number;
  }
  
  export interface Question {
    id: string;
    type: 'multiple-choice' | 'scale' | 'text' | 'binary';
    text: string;
    options?: string[];
    scaleMin?: number;
    scaleMax?: number;
    scaleLabels?: { min: string; max: string };
    required: boolean;
    category?: string;
    weight?: number;
  }
  
  export interface ChatMessage {
    id: string;
    type: 'question' | 'answer' | 'system';
    content: string;
    timestamp: string;
    questionId?: string;
    answer?: any;
    isTyping?: boolean;
  }
  
  export interface AssessmentSession {
    id: string;
    userId: string;
    assessmentId: string;
    status: 'in-progress' | 'completed' | 'abandoned';
    currentQuestionIndex: number;
    responses: AssessmentResponse[];
    startedAt: string;
    completedAt?: string;
    score?: number;
    interpretation?: string;
    redFlags: RedFlag[];
    creditScoringResult?: CreditScoringResult;
  }
  
  export interface AssessmentResponse {
    questionId: string;
    answer: any;
    timestamp: string;
    responseTime: number;
  }
  
  export interface RedFlag {
    id: string;
    type: 'hard' | 'soft' | 'high-risk' | 'moderate-risk' | 'attention-needed';
    category: 'repayment-behavior' | 'bank-transactions' | 'inventory-purchase' | 'sales-trends' | 'expense-monitoring' | 'data-integrity' | 'compliance' | 'credit-ratio' | '5c' | 'others' | 'suicidal ideation' | 'substance abuse' | 'self-harm' | 'violence risk' | 'high anxiety' | 'impulsivity';
    subcategory: string;
    code: RedFlagCode;
    message: string;
    severity: 1 | 2 | 3 | 4 | 5;
    triggered: boolean;
    timestamp: string;
    questionId?: string;
    response?: any;
    grade?: 'R' | 'A' | 'B' | 'C' | 'D';
    autoReject?: boolean;
    challengeable?: boolean;
    challengeHistory?: ChallengeRecord[];
    suggestedAction: string;
    borrowerMessage: string;
    partnerMessage: string;
    adminOverride?: boolean;
    overrideReason?: string;
  }
  
  export type RedFlagCode =
    // Repayment Behavior
    | 'LATE_REPAY_TREND' | 'SKIPPED_INSTALMENT' | 'PARTIAL_PAYMENTS'
    // Bank Transaction Patterns
    | 'SEASONAL_SPIKES' | 'INCONSISTENT_DEPOSITS' | 'CASH_HEAVY_FLOW'
    // Inventory & Purchase Mismatch
    | 'HIGH_PURCHASE_LOW_STOCK' | 'INVENTORY_BUILDUP' | 'STOCK_SALES_GAP'
    // Sales Trends
    | 'DECLINING_SALES_3M' | 'VOLATILE_SALES' | 'UNREPORTED_SALES'
    // Expense Monitoring
    | 'EXPENSE_SPIKE_UNEXPLAINED' | 'HIGH_PERSONAL_EXPENSE' | 'SALARY_BURDEN_HIGH'
    // Data Integrity
    | 'MISSING_DATA_FIELDS' | 'INCONSISTENT_REPORTING' | 'DOC_MISMATCH'
    // Legacy codes for backward compatibility
    | 'DBR_HIGH' | 'REVENUE_LOW' | 'TRADE_LICENSE_NEW' | 'CUSTOMER_CONCENTRATION';
  
  export interface RedFlagPattern {
    id: string;
    name: string;
    description: string;
    category: string;
    detectionLogic: string;
    thresholds: Record<string, number>;
    isActive: boolean;
  }
  
  export interface PatternAnalysis {
    borrowerId: string;
    analysisDate: string;
    patterns: {
      repaymentTrends: RepaymentPattern[];
      seasonalityAnalysis: SeasonalityPattern;
      inventoryAnalysis: InventoryPattern;
      salesTrends: SalesTrendPattern;
      expenseAnalysis: ExpensePattern;
      dataIntegrity: DataIntegrityPattern;
    };
    overallRiskScore: number;
    recommendedActions: string[];
  }
  
  export interface RepaymentPattern {
    trend: 'improving' | 'stable' | 'declining';
    averageDelay: number;
    missedPayments: number;
    partialPayments: number;
    riskLevel: 'low' | 'medium' | 'high';
  }
  
  export interface SeasonalityPattern {
    isHighlySeasonal: boolean;
    peakMonths: string[];
    lowMonths: string[];
    seasonalityIndex: number;
    offSeasonLiquidity: 'adequate' | 'marginal' | 'insufficient';
  }
  
  export interface InventoryPattern {
    turnoverRatio: number;
    purchaseToStockRatio: number;
    stockToSalesRatio: number;
    wasteageIndicator: number;
    riskFlags: string[];
  }
  
  export interface SalesTrendPattern {
    trend: 'growing' | 'stable' | 'declining';
    volatility: number;
    consistencyScore: number;
    lastThreeMonthsChange: number;
    reportingGaps: number;
  }
  
  export interface ExpensePattern {
    expenseToRevenueRatio: number;
    personalExpenseRatio: number;
    salaryBurdenRatio: number;
    unexplainedSpikes: number;
    expenseVolatility: number;
  }
  
  export interface DataIntegrityPattern {
    completenessScore: number;
    consistencyScore: number;
    verificationScore: number;
    missingFields: string[];
    inconsistentFields: string[];
    documentMismatches: string[];
  }
  
  export interface ChallengeRecord {
    id: string;
    challengedBy: string;
    challengedAt: string;
    reason: string;
    originalGrade: string;
    newGrade: string;
    status: 'pending' | 'approved' | 'rejected';
    reviewedBy?: string;
    reviewedAt?: string;
    reviewComments?: string;
  }
  
  export interface RedFlagCategory {
    id: string;
    name: string;
    type: 'hard' | 'soft';
    description: string;
    criteria: RedFlagCriteria[];
  }
  
  export interface RedFlagCriteria {
    id: string;
    name: string;
    description: string;
    type: 'hard' | 'soft';
    category: string;
    threshold?: number;
    unit?: string;
    autoGrade?: 'R' | 'A' | 'B' | 'C' | 'D';
  }
  
  export interface AnalyticsData {
    totalAssessments: number;
    completionRate: number;
    averageScore: number;
    redFlagCount: number;
    categoryBreakdown: Record<string, number>;
    trendsData: { date: string; count: number; score: number }[];
  }

  export interface CreditScoringResult {
    creditScore: number;
    creditRatio: number;
    fiveCBorrowerAttributes: FiveCAttributes;
    psychometricScore: number;
    redFlags: RedFlag[];
    grade: 'R' | 'A' | 'B' | 'C' | 'D';
    segmentScores: SegmentScore[];
    overallRiskLevel: 'low' | 'medium' | 'high';
  }

  export interface FiveCAttributes {
    character: number;
    capacity: number;
    capital: number;
    collateral: number;
    condition: number;
  }

  export interface SegmentScore {
    segment: number;
    name: string;
    score: number;
    maxScore: number;
    percentage: number;
  }

  export interface CreditScoringResponse {
    questionId: string;
    segment: number;
    variable: string;
    answer: any;
    score: number;
    redFlags: RedFlag[];
  }