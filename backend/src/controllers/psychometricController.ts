import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import PsychometricTest from '../models/PsychometricTest';
import {
  getPsychometricQuestions,
  calculatePsychometricScore,
  validatePsychometricResponses
} from '../utils/psychometricTesting';

// Start a new psychometric test
export const startPsychometricTest = async (
  req: Request<{}, {}, { borrowerId: string; applicationId?: string; version?: 'v1.0' | 'v2.0' }>,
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

    const { borrowerId, applicationId, version = 'v2.0' } = req.body;

    // Check if there's an existing incomplete test
    const existingTest = await PsychometricTest.findOne({
      borrowerId,
      applicationId,
      status: { $in: ['in_progress', 'completed'] }
    });

    if (existingTest && existingTest.status === 'completed') {
      res.status(409).json({
        success: false,
        message: 'Psychometric test already completed for this application',
        data: existingTest
      });
      return;
    }

    if (existingTest && existingTest.status === 'in_progress') {
      // Return existing test
      res.json({
        success: true,
        message: 'Continuing existing psychometric test',
        data: {
          testId: existingTest._id,
          questions: existingTest.questions,
          responses: existingTest.responses,
          status: existingTest.status
        }
      });
      return;
    }

    // Create new test
    const questions = getPsychometricQuestions(version);
    const test = new PsychometricTest({
      borrowerId,
      applicationId,
      version,
      questions,
      responses: [],
      scores: {
        totalScore: 0,
        dimensionScores: {},
        normalizedScore: 0
      },
      assessment: {
        riskLevel: 'medium',
        adjustment: 0,
        traits: []
      },
      status: 'in_progress'
    });

    await test.save();

    res.status(201).json({
      success: true,
      message: 'Psychometric test started successfully',
      data: {
        testId: test._id,
        questions: test.questions,
        status: test.status
      }
    });

  } catch (error) {
    next(error);
  }
};

// Submit psychometric test responses
export const submitPsychometricTest = async (
  req: Request<{ testId: string }, {}, {
    responses: Array<{
      questionId: string;
      selectedOption: number;
    }>
  }>,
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

    const { testId } = req.params;
    const { responses } = req.body;

    const test = await PsychometricTest.findById(testId);
    if (!test) {
      res.status(404).json({
        success: false,
        message: 'Psychometric test not found'
      });
      return;
    }

    if (test.status === 'completed') {
      res.status(409).json({
        success: false,
        message: 'Test already completed'
      });
      return;
    }

    // Validate responses
    const validation = validatePsychometricResponses(test.version, responses.map(r => ({
      questionId: r.questionId,
      selectedOption: r.selectedOption,
      points: 0 // Will be calculated
    })));

    if (!validation.isValid) {
      res.status(400).json({
        success: false,
        message: 'Invalid responses',
        errors: validation.errors
      });
      return;
    }

    // Calculate points for each response
    const processedResponses = responses.map(response => {
      const question = test.questions.find(q => q.id === response.questionId);
      if (!question) {
        throw new Error(`Question ${response.questionId} not found`);
      }

      const selectedOption = question.options[response.selectedOption];
      if (!selectedOption) {
        throw new Error(`Invalid option for question ${response.questionId}`);
      }

      return {
        questionId: response.questionId,
        selectedOption: response.selectedOption,
        points: selectedOption.points
      };
    });

    // Calculate scores
    const result = calculatePsychometricScore(test.version, processedResponses);

    // Update test
    test.responses = processedResponses;
    test.scores = {
      totalScore: result.totalScore,
      dimensionScores: result.dimensionScores,
      normalizedScore: result.normalizedScore
    };
    test.assessment = result.assessment;
    test.status = 'completed';
    test.completedAt = new Date();

    await test.save();

    res.json({
      success: true,
      message: 'Psychometric test completed successfully',
      data: {
        testId: test._id,
        scores: test.scores,
        assessment: test.assessment,
        completedAt: test.completedAt
      }
    });

  } catch (error) {
    next(error);
  }
};

// Get psychometric test by ID
export const getPsychometricTest = async (
  req: Request<{ testId: string }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { testId } = req.params;

    const test = await PsychometricTest.findById(testId);
    if (!test) {
      res.status(404).json({
        success: false,
        message: 'Psychometric test not found'
      });
      return;
    }

    res.json({
      success: true,
      data: test
    });

  } catch (error) {
    next(error);
  }
};

// Get psychometric tests by borrower ID
export const getBorrowerPsychometricTests = async (
  req: Request<{ borrowerId: string }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { borrowerId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const skip = (Number(page) - 1) * Number(limit);

    const tests = await PsychometricTest.find({ borrowerId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await PsychometricTest.countDocuments({ borrowerId });

    res.json({
      success: true,
      data: {
        tests,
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

// Get psychometric test results for credit scoring
export const getPsychometricScoreForCredit = async (
  req: Request<{ borrowerId: string; applicationId?: string }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { borrowerId, applicationId } = req.params;

    const query: any = { borrowerId, status: 'completed' };
    if (applicationId) {
      query.applicationId = applicationId;
    }

    const test = await PsychometricTest.findOne(query)
      .sort({ completedAt: -1 });

    if (!test) {
      res.status(404).json({
        success: false,
        message: 'No completed psychometric test found'
      });
      return;
    }

    res.json({
      success: true,
      data: {
        psychometricScore: test.scores.normalizedScore,
        adjustment: test.assessment.adjustment,
        riskLevel: test.assessment.riskLevel,
        traits: test.assessment.traits
      }
    });

  } catch (error) {
    next(error);
  }
};

// Get psychometric test statistics
export const getPsychometricStats = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const stats = await PsychometricTest.aggregate([
      {
        $group: {
          _id: null,
          totalTests: { $sum: 1 },
          completedTests: {
            $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
          },
          averageScore: { $avg: '$scores.normalizedScore' },
          riskDistribution: {
            $push: '$assessment.riskLevel'
          }
        }
      },
      {
        $project: {
          totalTests: 1,
          completedTests: 1,
          completionRate: {
            $multiply: [{ $divide: ['$completedTests', '$totalTests'] }, 100]
          },
          averageScore: { $round: ['$averageScore', 2] },
          riskDistribution: {
            low: { $size: { $filter: { input: '$riskDistribution', cond: { $eq: ['$$this', 'low'] } } } },
            medium: { $size: { $filter: { input: '$riskDistribution', cond: { $eq: ['$$this', 'medium'] } } } },
            high: { $size: { $filter: { input: '$riskDistribution', cond: { $eq: ['$$this', 'high'] } } } }
          }
        }
      }
    ]);

    res.json({
      success: true,
      data: stats[0] || {
        totalTests: 0,
        completedTests: 0,
        completionRate: 0,
        averageScore: 0,
        riskDistribution: { low: 0, medium: 0, high: 0 }
      }
    });

  } catch (error) {
    next(error);
  }
};