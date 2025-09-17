import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import CreditScore from '../models/CreditScore';
import { calculateCompleteCreditScore, DataPointsInput, CreditRatiosInput, BorrowerAttributesInput } from '../utils/creditScoring';

// Helper function to get grade description
const getGradeDescription = (grade: 'A' | 'B' | 'C' | 'R'): string => {
  const descriptions = {
    'A': 'Eligible for increased loan limits or reduced interest rates',
    'B': 'Eligible under normal loan terms',
    'C': 'Eligible with reduced loan limits or higher interest rates',
    'R': 'Loan application rejected'
  };
  return descriptions[grade];
};

interface CalculateScoreRequest {
  borrowerId: string;
  applicationId: string;
  // Detailed scoring inputs
  dataPoints: DataPointsInput;
  creditRatios: CreditRatiosInput;
  borrowerAttributes?: BorrowerAttributesInput; // Detailed 5C input (optional)
  borrowerAttributesScore?: number; // Fallback 5C score (optional, defaults to 75)
  psychometricScore?: number; // PS score (optional, defaults to 80)
  weights?: {
    dataPointsWeight?: number;
    creditRatiosWeight?: number;
    borrowerAttributesWeight?: number;
    psychometricWeight?: number;
  };
  thresholds?: {
    minA?: number;
    minB?: number;
    minC?: number;
    minR?: number;
  };
  redFlags?: Array<{
    code: string;
    type: 'hard' | 'soft';
    severity: number;
    triggered: boolean;
    suggestedAction?: string;
  }>;
  calculatedBy?: string;
  notes?: string;
}

// Calculate credit score
export const calculateCreditScore = async (
  req: Request<{}, {}, CalculateScoreRequest>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
      return;
    }

    const {
      borrowerId,
      applicationId,
      dataPoints,
      creditRatios,
      borrowerAttributes,
      borrowerAttributesScore = 75,
      psychometricScore = 80,
      weights,
      thresholds,
      redFlags = [],
      calculatedBy,
      notes
    } = req.body;

    // Check if credit score already exists for this application
    const existingScore = await CreditScore.findOne({ applicationId });
    if (existingScore) {
      res.status(409).json({
        success: false,
        message: 'Credit score already exists for this application',
        data: existingScore
      });
      return;
    }

    // Calculate the detailed credit score
    const calculation = calculateCompleteCreditScore(
      dataPoints,
      creditRatios,
      borrowerAttributes, // Pass detailed 5C input if available
      borrowerAttributesScore, // Fallback score
      psychometricScore,
      weights,
      thresholds
    );

    // Create new credit score document
    const creditScore = new CreditScore({
      borrowerId,
      applicationId,
      // Store original input data
      dataPoints,
      creditRatios,
      // Store individual component scores
      dataPointsScore: calculation.componentBreakdown.dataPoints.score,
      creditRatiosScore: calculation.componentBreakdown.creditRatios.score,
      borrowerAttributesScore,
      psychometricScore,
      ...weights && { ...weights },
      totalScore: calculation.totalScore,
      grade: calculation.grade,
      loanSlabAdjustment: calculation.loanSlabAdjustment,
      gradeThresholds: thresholds || {
        minA: 65,
        minB: 51,
        minC: 35,
        minR: 35
      },
      redFlags: calculation.redFlags,
      loanTerms: calculation.loanTerms,
      monitoring: {
        paymentStreak: 0,
        cashFlowTrend: 'stable',
        expenseSpikeAlerts: [],
        behavioralPatternChanges: [],
        riskLevel: calculation.grade === 'A' ? 'low' : calculation.grade === 'B' ? 'medium' : 'high'
      },
      calculatedBy,
      notes,
      status: 'final'
    });

    await creditScore.save();

    res.status(201).json({
      success: true,
      message: 'Credit score calculated successfully',
      data: {
        creditScore,
        calculation,
        gradeDescription: getGradeDescription(calculation.grade)
      }
    });

  } catch (error) {
    next(error);
  }
};

// Get credit score by application ID
export const getCreditScore = async (
  req: Request<{ applicationId: string }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { applicationId } = req.params;

    const creditScore = await CreditScore.findOne({ applicationId })
      .populate('calculatedBy', 'name email')
      .sort({ version: -1 });

    if (!creditScore) {
      res.status(404).json({
        success: false,
        message: 'Credit score not found'
      });
      return;
    }

    res.json({
      success: true,
      data: creditScore
    });

  } catch (error) {
    next(error);
  }
};

// Get credit scores by borrower ID
export const getBorrowerCreditScores = async (
  req: Request<{ borrowerId: string }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { borrowerId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const skip = (Number(page) - 1) * Number(limit);

    const creditScores = await CreditScore.find({ borrowerId })
      .populate('calculatedBy', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await CreditScore.countDocuments({ borrowerId });

    res.json({
      success: true,
      data: {
        creditScores,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / Number(limit))
        }
      }
    });

  } catch (error) {
    next(error);
  }
};

// Update monitoring data
export const updateMonitoring = async (
  req: Request<{ applicationId: string }, {}, {
    lastPaymentDate?: Date;
    paymentStreak?: number;
    cashFlowTrend?: 'improving' | 'stable' | 'declining';
    expenseSpikeAlert?: {
      amount: number;
      threshold: number;
    };
    behavioralPatternChange?: {
      changeType: string;
      description: string;
    };
  }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { applicationId } = req.params;
    const updateData = req.body;

    const creditScore = await CreditScore.findOne({ applicationId });
    if (!creditScore) {
      res.status(404).json({
        success: false,
        message: 'Credit score not found'
      });
      return;
    }

    // Update monitoring fields
    if (updateData.lastPaymentDate) {
      creditScore.monitoring.lastPaymentDate = updateData.lastPaymentDate;
    }
    if (updateData.paymentStreak !== undefined) {
      creditScore.monitoring.paymentStreak = updateData.paymentStreak;
    }
    if (updateData.cashFlowTrend) {
      creditScore.monitoring.cashFlowTrend = updateData.cashFlowTrend;
    }
    if (updateData.expenseSpikeAlert) {
      creditScore.monitoring.expenseSpikeAlerts.push({
        date: new Date(),
        ...updateData.expenseSpikeAlert
      });
    }
    if (updateData.behavioralPatternChange) {
      creditScore.monitoring.behavioralPatternChanges.push({
        date: new Date(),
        ...updateData.behavioralPatternChange
      });
    }

    // Update risk level based on monitoring data
    let riskLevel: 'low' | 'medium' | 'high' = 'medium';
    if (creditScore.monitoring.paymentStreak >= 6 && creditScore.monitoring.cashFlowTrend === 'improving') {
      riskLevel = 'low';
    } else if (creditScore.monitoring.paymentStreak <= 2 || creditScore.monitoring.cashFlowTrend === 'declining') {
      riskLevel = 'high';
    }
    creditScore.monitoring.riskLevel = riskLevel;

    await creditScore.save();

    res.json({
      success: true,
      message: 'Monitoring data updated successfully',
      data: creditScore.monitoring
    });

  } catch (error) {
    next(error);
  }
};

// Get monitoring alerts
export const getMonitoringAlerts = async (
  req: Request<{ applicationId: string }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { applicationId } = req.params;

    const creditScore = await CreditScore.findOne({ applicationId });
    if (!creditScore) {
      res.status(404).json({
        success: false,
        message: 'Credit score not found'
      });
      return;
    }

    const alerts = {
      expenseSpikeAlerts: creditScore.monitoring.expenseSpikeAlerts,
      behavioralPatternChanges: creditScore.monitoring.behavioralPatternChanges,
      riskLevel: creditScore.monitoring.riskLevel,
      paymentStreak: creditScore.monitoring.paymentStreak,
      cashFlowTrend: creditScore.monitoring.cashFlowTrend
    };

    res.json({
      success: true,
      data: alerts
    });

  } catch (error) {
    next(error);
  }
};

// Get partner matches for an application
export const getPartnerMatches = async (
  req: Request<{ applicationId: string }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { applicationId } = req.params;

    const creditScore = await CreditScore.findOne({ applicationId });
    if (!creditScore) {
      res.status(404).json({
        success: false,
        message: 'Credit score not found'
      });
      return;
    }

    res.json({
      success: true,
      data: {
        grade: creditScore.grade,
        loanTerms: creditScore.loanTerms,
        partnerMatches: creditScore.loanTerms.partnerMatches
      }
    });

  } catch (error) {
    next(error);
  }
};

// Get red flags for an application
export const getRedFlags = async (
  req: Request<{ applicationId: string }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { applicationId } = req.params;

    const creditScore = await CreditScore.findOne({ applicationId });
    if (!creditScore) {
      res.status(404).json({
        success: false,
        message: 'Credit score not found'
      });
      return;
    }

    const redFlags = {
      hardFlags: creditScore.redFlags.filter(flag => flag.type === 'hard'),
      softFlags: creditScore.redFlags.filter(flag => flag.type === 'soft'),
      triggeredFlags: creditScore.redFlags.filter(flag => flag.triggered)
    };

    res.json({
      success: true,
      data: redFlags
    });

  } catch (error) {
    next(error);
  }
};

// Update credit score (for overrides/challenges)
export const updateCreditScore = async (
  req: Request<{ applicationId: string }, {}, Partial<CalculateScoreRequest & { reason?: string }>>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { applicationId } = req.params;
    const updateData = req.body;

    const creditScore = await CreditScore.findOne({ applicationId });
    if (!creditScore) {
      res.status(404).json({
        success: false,
        message: 'Credit score not found'
      });
      return;
    }

    // Store current version in history
    const currentVersion = {
      version: creditScore.version,
      changes: { ...creditScore.toObject() },
      changedBy: updateData.calculatedBy || 'system',
      changedAt: new Date(),
      reason: updateData.reason
    };

    creditScore.history.push(currentVersion);
    creditScore.version += 1;

    // Update fields
    if (updateData.dataPoints) {
      // Update the stored dataPoints
      creditScore.dataPoints = updateData.dataPoints;
    }
    if (updateData.creditRatios) {
      // Update the stored creditRatios
      creditScore.creditRatios = updateData.creditRatios;
    }

    // Recalculate scores using stored data
    const recalculation = calculateCompleteCreditScore(
      creditScore.dataPoints,
      creditScore.creditRatios,
      updateData.borrowerAttributes, // Pass detailed 5C input if provided
      updateData.borrowerAttributesScore || creditScore.borrowerAttributesScore,
      updateData.psychometricScore || creditScore.psychometricScore,
      updateData.weights,
      updateData.thresholds
    );

    creditScore.dataPointsScore = recalculation.componentBreakdown.dataPoints.score;
    creditScore.creditRatiosScore = recalculation.componentBreakdown.creditRatios.score;
    creditScore.totalScore = recalculation.totalScore;
    creditScore.grade = recalculation.grade;
    creditScore.loanSlabAdjustment = recalculation.loanSlabAdjustment;

    // Update red flags and loan terms
    creditScore.redFlags = recalculation.redFlags;
    creditScore.loanTerms = recalculation.loanTerms;

    // Update monitoring risk level
    creditScore.monitoring.riskLevel = recalculation.grade === 'A' ? 'low' : recalculation.grade === 'B' ? 'medium' : 'high';

    // Update other fields
    if (updateData.calculatedBy) creditScore.calculatedBy = updateData.calculatedBy;
    if (updateData.notes) creditScore.notes = updateData.notes;
    if (updateData.redFlags) creditScore.redFlags = updateData.redFlags;
    creditScore.status = 'overridden';

    await creditScore.save();

    res.json({
      success: true,
      message: 'Credit score updated successfully',
      data: creditScore
    });

  } catch (error) {
    next(error);
  }
};

// Get credit score statistics
export const getCreditScoreStats = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const stats = await CreditScore.aggregate([
      {
        $group: {
          _id: null,
          totalApplications: { $sum: 1 },
          averageScore: { $avg: '$totalScore' },
          gradeDistribution: {
            $push: '$grade'
          },
          redFlagCount: {
            $sum: {
              $size: {
                $filter: {
                  input: '$redFlags',
                  cond: { $eq: ['$$this.triggered', true] }
                }
              }
            }
          }
        }
      },
      {
        $project: {
          totalApplications: 1,
          averageScore: { $round: ['$averageScore', 2] },
          gradeDistribution: {
            A: { $size: { $filter: { input: '$gradeDistribution', cond: { $eq: ['$$this', 'A'] } } } },
            B: { $size: { $filter: { input: '$gradeDistribution', cond: { $eq: ['$$this', 'B'] } } } },
            C: { $size: { $filter: { input: '$gradeDistribution', cond: { $eq: ['$$this', 'C'] } } } },
            R: { $size: { $filter: { input: '$gradeDistribution', cond: { $eq: ['$$this', 'R'] } } } }
          },
          redFlagCount: 1
        }
      }
    ]);

    res.json({
      success: true,
      data: stats[0] || {
        totalApplications: 0,
        averageScore: 0,
        gradeDistribution: { A: 0, B: 0, C: 0, R: 0 },
        redFlagCount: 0
      }
    });

  } catch (error) {
    next(error);
  }
};

// Validate credit score calculation
export const validateCalculation = async (
  req: Request<{}, {}, Omit<CalculateScoreRequest, 'borrowerId' | 'applicationId'>>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const {
      dataPoints,
      creditRatios,
      borrowerAttributesScore = 75,
      psychometricScore = 80,
      weights,
      thresholds
    } = req.body;

    const calculation = calculateCompleteCreditScore(
      dataPoints,
      creditRatios,
      undefined, // No detailed borrower attributes for validation
      borrowerAttributesScore,
      psychometricScore,
      weights,
      thresholds
    );

    res.json({
      success: true,
      message: 'Calculation validated successfully',
      data: calculation
    });

  } catch (error) {
    next(error);
  }
};