import { Router } from 'express';
import { body, param } from 'express-validator';
import {
  startSession,
  getCurrentQuestionForSession,
  submitAnswer,
  getSessionProgress,
  getSessionResults,
  getBorrowerSessions,
  abandonSession,
  getChatbotStats
} from '../controllers/creditScoringChatbotController';

const router = Router();

// Validation rules
const startSessionValidation = [
  body('borrowerId').isString().notEmpty().withMessage('Borrower ID is required'),
  body('applicationId').optional().isString().withMessage('Application ID must be a string')
];

const submitAnswerValidation = [
  param('sessionId').isString().notEmpty().withMessage('Session ID is required'),
  body('answer').notEmpty().withMessage('Answer is required')
];

const sessionIdValidation = [
  param('sessionId').isString().notEmpty().withMessage('Session ID is required')
];

const borrowerIdValidation = [
  param('borrowerId').isString().notEmpty().withMessage('Borrower ID is required')
];

// Routes

// Start a new credit scoring chatbot session
router.post('/start', startSessionValidation, startSession);

// Get current question for a session
router.get('/:sessionId/question', sessionIdValidation, getCurrentQuestionForSession);

// Submit answer for current question
router.post('/:sessionId/answer', submitAnswerValidation, submitAnswer);

// Get session progress and status
router.get('/:sessionId/progress', sessionIdValidation, getSessionProgress);

// Get session results
router.get('/:sessionId/results', sessionIdValidation, getSessionResults);

// Get all sessions for a borrower
router.get('/borrower/:borrowerId', borrowerIdValidation, getBorrowerSessions);

// Abandon a session
router.delete('/:sessionId', sessionIdValidation, abandonSession);

// Get chatbot statistics
router.get('/stats/overview', getChatbotStats);

export default router;