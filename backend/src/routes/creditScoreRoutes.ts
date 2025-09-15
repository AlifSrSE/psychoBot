import { Router } from 'express';
import {
  calculateCreditScore,
  getCreditScore,
  getBorrowerCreditScores,
  updateCreditScore,
  getCreditScoreStats,
  validateCalculation
} from '../controllers/creditScoreController';
import {
  validateCalculateCreditScore,
  validateUpdateCreditScore,
  validateValidateCalculation
} from '../validations/creditScoreValidation';

const router = Router();

// Calculate credit score
router.post(
  '/calculate',
  validateCalculateCreditScore,
  calculateCreditScore
);

// Validate calculation (dry run)
router.post(
  '/validate',
  validateValidateCalculation,
  validateCalculation
);

// Get credit score by application ID
router.get('/:applicationId', getCreditScore);

// Get credit scores by borrower ID
router.get('/borrower/:borrowerId', getBorrowerCreditScores);

// Update credit score (for overrides/challenges)
router.put(
  '/:applicationId',
  validateUpdateCreditScore,
  updateCreditScore
);

// Get credit score statistics
router.get('/stats/overview', getCreditScoreStats);

export default router;