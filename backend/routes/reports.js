import express from 'express';
import { getSummaryReport } from '../controllers/reportController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect, authorize('Admin'));

router.get('/summary', getSummaryReport);

export default router;
