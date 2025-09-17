import { Router } from 'express';
import {
  startPsychometricTest,
  submitPsychometricTest,
  getPsychometricTest,
  getBorrowerPsychometricTests,
  getPsychometricScoreForCredit,
  getPsychometricStats
} from '../controllers/psychometricController';

const router = Router();

// Start a new psychometric test
router.post('/start', startPsychometricTest);

// Submit test responses
router.post('/:testId/submit', submitPsychometricTest);

// Get test by ID
router.get('/:testId', getPsychometricTest);

// Get tests by borrower ID
router.get('/borrower/:borrowerId', getBorrowerPsychometricTests);

// Get psychometric score for credit scoring
router.get('/credit-score/:borrowerId', getPsychometricScoreForCredit);
router.get('/credit-score/:borrowerId/:applicationId', getPsychometricScoreForCredit);

// Get psychometric statistics
router.get('/stats/overview', getPsychometricStats);

export default router;