import express from 'express';
import {
  getFoodDonations, getFoodDonation, getMyDonations,
  createFoodDonation, updateFoodDonation, deleteFoodDonation,
  getProviderStats
} from '../controllers/foodController.js';
import { protect, authorize } from '../middleware/auth.js';
import upload from '../middleware/upload.js';
import { check, validationResult } from 'express-validator';

const router = express.Router();

const validateFoodDonation = [
  check('foodName', 'Food name is required').notEmpty().trim(),
  check('category', 'Category is required').notEmpty(),
  check('quantity', 'Quantity must be a positive number').isFloat({ min: 0.01 }),
  check('unit', 'Unit is required').notEmpty(),
  check('preparedAt', 'Preparation time is required').notEmpty().isISO8601(),
  check('expiryAt', 'Expiry time is required').notEmpty().isISO8601(),
  check('storageLocation', 'Storage location is required').notEmpty(),
  check('pickupLocation', 'Pickup location is required').notEmpty(),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  }
];

// Public routes
router.get('/', getFoodDonations);

// Protected named routes MUST come before /:id to avoid param conflict
router.get('/my/donations', protect, authorize('Food Provider', 'Admin'), getMyDonations);
router.get('/stats/me', protect, authorize('Food Provider', 'Admin'), getProviderStats);

// Public parameterized route
router.get('/:id', getFoodDonation);

router.post(
  '/',
  protect,
  authorize('Food Provider', 'Admin'),
  upload.single('image'),
  ...validateFoodDonation,
  createFoodDonation
);

router.put(
  '/:id',
  protect,
  authorize('Food Provider', 'Admin'),
  upload.single('image'),
  updateFoodDonation
);

router.delete('/:id', protect, authorize('Food Provider', 'Admin'), deleteFoodDonation);

export default router;
