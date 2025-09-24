import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import CreditScoringChatbot from '../models/CreditScoringChatbot';
import {
  getCurrentQuestion,
  getNextQuestion,
  isSessionComplete,
  calculateSegmentProgress,
  validateAnswer,
  parseNumericPair,
  calculateFinalCreditScore,
  CreditScoringInputs,
  CREDIT_SCORING_CHATBOT_FLOW
} from '../utils/creditScoringChatbot';

// Helper function to get client info
const getClientInfo = (req: Request) => {
  const userAgent = req.get('User-Agent') || '';
  const ipAddress = req.ip || req.connection.remoteAddress || '';

  // Simple device detection based on user agent
  let deviceType: 'desktop' | 'mobile' | 'tablet' = 'desktop';
  let os = 'Unknown';
  let browser = 'Unknown';

  if (userAgent.includes('Mobile') || userAgent.includes('Android') || userAgent.includes('iPhone')) {
    deviceType = userAgent.includes('Tablet') || userAgent.includes('iPad') ? 'tablet' : 'mobile';
  }

  if (userAgent.includes('Windows')) os = 'Windows';
  else if (userAgent.includes('Mac')) os = 'macOS';
  else if (userAgent.includes('Linux')) os = 'Linux';
  else if (userAgent.includes('Android')) os = 'Android';
  else if (userAgent.includes('iOS')) os = 'iOS';

  if (userAgent.includes('Chrome')) browser = 'Chrome';
  else if (userAgent.includes('Firefox')) browser = 'Firefox';
  else if (userAgent.includes('Safari')) browser = 'Safari';
  else if (userAgent.includes('Edge')) browser = 'Edge';

  return { userAgent, ipAddress, deviceInfo: { type: deviceType, os, browser } };
};

// Start a new credit scoring chatbot session
export const startSession = async (
  req: Request<{}, {}, { borrowerId: string; applicationId?: string }>,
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

    const { borrowerId, applicationId } = req.body;
    const clientInfo = getClientInfo(req);

    // Check for existing active session
    const existingSession = await CreditScoringChatbot.findOne({
      borrowerId,
      applicationId,
      status: 'in_progress',
      lastActivityAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
    });

    if (existingSession) {
      res.json({
        success: true,
        message: 'Continuing existing session',
        data: {
          sessionId: existingSession.sessionId,
          currentQuestion: getCurrentQuestion(existingSession),
          progress: existingSession.progress,
          status: existingSession.status
        }
      });
      return;
    }

    // Create new session
    const session = new CreditScoringChatbot({
      sessionId: `CS_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      borrowerId,
      applicationId,
      userAgent: clientInfo.userAgent,
      ipAddress: clientInfo.ipAddress,
      deviceInfo: clientInfo.deviceInfo,
      progress: {
        currentSegment: 1,
        currentQuestionIndex: 0,
        totalQuestions: 40,
        completedQuestions: 0,
        percentageComplete: 0
      }
    });

    session.deviceInfo = clientInfo.deviceInfo;
    await session.save();

    const currentQuestion = getCurrentQuestion(session);

    res.status(201).json({
      success: true,
      message: 'Credit scoring chatbot session started successfully',
      data: {
        sessionId: session.sessionId,
        currentQuestion,
        progress: session.progress,
        status: session.status
      }
    });

  } catch (error) {
    next(error);
  }
};

// Get current question for a session
export const getCurrentQuestionForSession = async (
  req: Request<{ sessionId: string }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { sessionId } = req.params;

    const session = await CreditScoringChatbot.findOne({ sessionId });
    if (!session) {
      res.status(404).json({
        success: false,
        message: 'Session not found'
      });
      return;
    }

    if (session.status === 'completed') {
      res.status(400).json({
        success: false,
        message: 'Session already completed'
      });
      return;
    }

    const currentQuestion = getCurrentQuestion(session);

    res.json({
      success: true,
      data: {
        sessionId: session.sessionId,
        currentQuestion,
        progress: session.progress,
        status: session.status
      }
    });

  } catch (error) {
    next(error);
  }
};

// Submit answer for current question
export const submitAnswer = async (
  req: Request<{ sessionId: string }, {}, { answer: string | number }>,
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

    const { sessionId } = req.params;
    const { answer } = req.body;

    const session = await CreditScoringChatbot.findOne({ sessionId });
    if (!session) {
      res.status(404).json({
        success: false,
        message: 'Session not found'
      });
      return;
    }

    if (session.status === 'completed') {
      res.status(400).json({
        success: false,
        message: 'Session already completed'
      });
      return;
    }

    const currentQuestion = getCurrentQuestion(session);
    if (!currentQuestion) {
      res.status(400).json({
        success: false,
        message: 'No current question available'
      });
      return;
    }

    // Validate answer
    const validation = validateAnswer(currentQuestion, answer);
    if (!validation.isValid) {
      res.status(400).json({
        success: false,
        message: validation.error
      });
      return;
    }

    // Parse numeric pairs if needed (for questions like "gross profit and total revenue")
    let processedAnswer: string | number | { first: number; second: number } = answer;
    if (currentQuestion.variable === 'gross_profit_total_revenue' ||
        currentQuestion.variable === 'total_debt_total_assets') {
      const parsed = parseNumericPair(answer.toString());
      if (!parsed) {
        res.status(400).json({
          success: false,
          message: 'Please enter values in the format: "number, number"'
        });
        return;
      }
      processedAnswer = parsed;
    }

    // Add response to session
    const response = {
      questionId: currentQuestion.id,
      segment: currentQuestion.segment,
      segmentName: currentQuestion.segmentName,
      variable: currentQuestion.variable,
      answer: typeof processedAnswer === 'object' ? JSON.stringify(processedAnswer) : processedAnswer,
      timestamp: new Date()
    };

    session.responses.push(response);

    // Update inputs based on variable name
    if (typeof processedAnswer === 'object' && processedAnswer !== null) {
      // Handle numeric pairs
      if (currentQuestion.variable === 'gross_profit_total_revenue') {
        session.inputs.gross_profit = (processedAnswer as any).first;
        session.inputs.total_revenue = (processedAnswer as any).second;
      } else if (currentQuestion.variable === 'total_debt_total_assets') {
        session.inputs.total_debt = (processedAnswer as any).first;
        session.inputs.total_assets = (processedAnswer as any).second;
      }
    } else {
      // Handle single values
      (session.inputs as any)[currentQuestion.variable] = processedAnswer;
    }

    // Move to next question
    const nextQuestion = getNextQuestion(session);
    if (nextQuestion) {
      session.currentSegment = nextQuestion.segment;
      session.currentQuestionIndex += 1;
    } else {
      // Session completed
      session.status = 'completed';
      session.completedAt = new Date();

      // Calculate final scores
      const inputs = session.inputs as CreditScoringInputs;
      const scores = calculateFinalCreditScore(inputs);
      session.scores = {
        dataPointsScore: scores.componentBreakdown.dataPoints,
        creditRatiosScore: scores.componentBreakdown.creditRatios,
        borrowerAttributesScore: scores.componentBreakdown.borrowerAttributes,
        psychometricScore: scores.componentBreakdown.psychometric,
        totalScore: scores.totalScore,
        grade: scores.grade,
        componentBreakdown: scores.componentBreakdown
      };
    }

    await session.save();

    res.json({
      success: true,
      message: nextQuestion ? 'Answer submitted successfully' : 'Assessment completed successfully',
      data: {
        sessionId: session.sessionId,
        nextQuestion: nextQuestion || null,
        progress: session.progress,
        status: session.status,
        scores: session.scores
      }
    });

  } catch (error) {
    next(error);
  }
};

// Get session progress and status
export const getSessionProgress = async (
  req: Request<{ sessionId: string }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { sessionId } = req.params;

    const session = await CreditScoringChatbot.findOne({ sessionId });
    if (!session) {
      res.status(404).json({
        success: false,
        message: 'Session not found'
      });
      return;
    }

    res.json({
      success: true,
      data: {
        sessionId: session.sessionId,
        progress: session.progress,
        status: session.status,
        currentSegment: session.currentSegment,
        responsesCount: session.responses.length,
        duration: Math.round((new Date().getTime() - session.startedAt.getTime()) / 1000),
        averageTimePerQuestion: session.responses.length > 0 ?
          Math.round((new Date().getTime() - session.startedAt.getTime()) / 1000 / session.responses.length) : 0
      }
    });

  } catch (error) {
    next(error);
  }
};

// Get session results
export const getSessionResults = async (
  req: Request<{ sessionId: string }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { sessionId } = req.params;

    const session = await CreditScoringChatbot.findOne({ sessionId });
    if (!session) {
      res.status(404).json({
        success: false,
        message: 'Session not found'
      });
      return;
    }

    if (session.status !== 'completed') {
      res.status(400).json({
        success: false,
        message: 'Session not completed yet'
      });
      return;
    }

    res.json({
      success: true,
      data: {
        sessionId: session.sessionId,
        scores: session.scores,
        responses: session.responses,
        progress: session.progress,
        completedAt: session.completedAt,
        duration: session.completedAt ?
          Math.round((session.completedAt.getTime() - session.startedAt.getTime()) / 1000) :
          Math.round((new Date().getTime() - session.startedAt.getTime()) / 1000)
      }
    });

  } catch (error) {
    next(error);
  }
};

// Get all sessions for a borrower
export const getBorrowerSessions = async (
  req: Request<{ borrowerId: string }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { borrowerId } = req.params;
    const { page = 1, limit = 10, status } = req.query;

    const skip = (Number(page) - 1) * Number(limit);
    const query: any = { borrowerId };

    if (status) {
      query.status = status;
    }

    const sessions = await CreditScoringChatbot.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await CreditScoringChatbot.countDocuments(query);

    res.json({
      success: true,
      data: {
        sessions,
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

// Abandon a session
export const abandonSession = async (
  req: Request<{ sessionId: string }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { sessionId } = req.params;

    const session = await CreditScoringChatbot.findOne({ sessionId });
    if (!session) {
      res.status(404).json({
        success: false,
        message: 'Session not found'
      });
      return;
    }

    if (session.status === 'completed') {
      res.status(400).json({
        success: false,
        message: 'Cannot abandon completed session'
      });
      return;
    }

    session.status = 'abandoned';
    session.abandonedAt = new Date();
    await session.save();

    res.json({
      success: true,
      message: 'Session abandoned successfully',
      data: {
        sessionId: session.sessionId,
        status: session.status
      }
    });

  } catch (error) {
    next(error);
  }
};

// Get chatbot statistics
export const getChatbotStats = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const stats = await CreditScoringChatbot.aggregate([
      {
        $group: {
          _id: null,
          totalSessions: { $sum: 1 },
          completedSessions: {
            $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
          },
          abandonedSessions: {
            $sum: { $cond: [{ $eq: ['$status', 'abandoned'] }, 1, 0] }
          },
          averageScore: { $avg: '$scores.totalScore' },
          gradeDistribution: {
            $push: '$scores.grade'
          },
          averageCompletionTime: { $avg: '$duration' }
        }
      },
      {
        $project: {
          totalSessions: 1,
          completedSessions: 1,
          abandonedSessions: 1,
          completionRate: {
            $multiply: [{ $divide: ['$completedSessions', '$totalSessions'] }, 100]
          },
          averageScore: { $round: ['$averageScore', 2] },
          averageCompletionTime: { $round: ['$averageCompletionTime', 0] },
          gradeDistribution: {
            A: { $size: { $filter: { input: '$gradeDistribution', cond: { $eq: ['$$this', 'A'] } } } },
            B: { $size: { $filter: { input: '$gradeDistribution', cond: { $eq: ['$$this', 'B'] } } } },
            C: { $size: { $filter: { input: '$gradeDistribution', cond: { $eq: ['$$this', 'C'] } } } },
            R: { $size: { $filter: { input: '$gradeDistribution', cond: { $eq: ['$$this', 'R'] } } } }
          }
        }
      }
    ]);

    res.json({
      success: true,
      data: stats[0] || {
        totalSessions: 0,
        completedSessions: 0,
        abandonedSessions: 0,
        completionRate: 0,
        averageScore: 0,
        averageCompletionTime: 0,
        gradeDistribution: { A: 0, B: 0, C: 0, R: 0 }
      }
    });

  } catch (error) {
    next(error);
  }
};