import express from 'express';
import { getPickupRequests, createPickupRequest, updatePickupRequest, getRequestsByDonation } from '../controllers/pickupController.js';
import { protect, authorize } from '../middleware/auth.js';
import { check, validationResult } from 'express-validator';

const router = express.Router();

const validateRequest = [
  check('foodDonationId', 'Food Donation ID is required').notEmpty(),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  }
];

router.route('/')
  .get(protect, getPickupRequests)
  .post(protect, authorize('NGO'), ...validateRequest, createPickupRequest);

// Named sub-routes MUST come before /:id to avoid param conflict
router.get('/food/:foodId', protect, getRequestsByDonation);

router.route('/:id')
  .put(protect, updatePickupRequest);

export default router;

