import express from 'express';
import { register, login, logout, getMe, updateMe, changePassword, refreshToken } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import upload from '../middleware/upload.js';
import { check, validationResult } from 'express-validator';

const router = express.Router();

const validateRegistration = [
  check('name', 'Name is required').notEmpty().trim(),
  check('email', 'Please include a valid email').isEmail().normalizeEmail(),
  check('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
  check('phone', 'Please provide a valid 10-digit phone number').matches(/^[6-9]\d{9}$/),
  check('organization', 'Organization name is required').notEmpty(),
  check('address', 'Address is required').notEmpty(),
  check('role', 'Invalid role').optional().isIn(['Food Provider', 'NGO']),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  }
];

router.post('/register', ...validateRegistration, register);
router.post('/login', login);
router.post('/logout', protect, logout);
router.post('/refresh', refreshToken);
router.get('/me', protect, getMe);
router.put('/me', protect, upload.single('profileImage'), updateMe);
router.put('/password', protect, changePassword);

export default router;
