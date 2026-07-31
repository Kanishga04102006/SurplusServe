import express from 'express';
import { getSummaryReport, getImpactReport } from '../controllers/reportController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect, authorize('Admin'));

router.get('/summary', getSummaryReport);
router.get('/impact', getImpactReport);

export default router;
