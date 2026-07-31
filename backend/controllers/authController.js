import User from '../models/User.js';
import ActivityLog from '../models/ActivityLog.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess, sendError } from '../utils/responseHandler.js';
import jwt from 'jsonwebtoken';

const generateAccessToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '15m' });

const generateRefreshToken = (id) =>
  jwt.sign({ id }, process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET + '_refresh', { expiresIn: '7d' });

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
};

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
export const register = asyncHandler(async (req, res) => {
  const { name, email, phone, password, role, organization, address } = req.body;

  const userExists = await User.findOne({ email: email.toLowerCase() });
  if (userExists) {
    return sendError(res, 'An account with this email already exists', 400);
  }

  const user = await User.create({ name, email, phone, password, role, organization, address });

  await ActivityLog.create({ user: user._id, action: `Registered as ${role}` });

  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);

  // Save refresh token
  await User.findByIdAndUpdate(user._id, { refreshToken });

  res.cookie('refreshToken', refreshToken, cookieOptions);

  return sendSuccess(res, {
    token: accessToken,
    user: { _id: user._id, name: user.name, email: user.email, role: user.role, organization: user.organization }
  }, 201, { message: 'Account created successfully' });
});

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return sendError(res, 'Please provide email and password', 400);
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password +loginAttempts +lockUntil');
  if (!user) {
    return sendError(res, 'Invalid email or password', 401);
  }

  // Check account lockout
  if (user.isLocked) {
    const minutesLeft = Math.ceil((user.lockUntil - Date.now()) / 60000);
    return sendError(res, `Account is temporarily locked. Try again in ${minutesLeft} minutes.`, 423);
  }

  // Check active status
  if (!user.isActive) {
    return sendError(res, 'Your account has been deactivated. Contact admin.', 403);
  }

  const isMatch = await user.matchPassword(password);
  if (!isMatch) {
    await user.incLoginAttempts();
    const attemptsLeft = 5 - (user.loginAttempts + 1);
    const msg = attemptsLeft > 0
      ? `Invalid email or password. ${attemptsLeft} attempt(s) remaining.`
      : 'Invalid email or password. Account locked for 15 minutes.';
    return sendError(res, msg, 401);
  }

  // Reset on successful login
  await user.resetLoginAttempts();

  await ActivityLog.create({ user: user._id, action: 'Logged in' });

  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);

  await User.findByIdAndUpdate(user._id, { refreshToken });
  res.cookie('refreshToken', refreshToken, cookieOptions);

  return sendSuccess(res, {
    token: accessToken,
    user: { _id: user._id, name: user.name, email: user.email, role: user.role, organization: user.organization, profileImage: user.profileImage }
  }, 200, { message: 'Logged in successfully' });
});

// @desc    Refresh access token
// @route   POST /api/auth/refresh
// @access  Public (requires refreshToken cookie)
export const refreshToken = asyncHandler(async (req, res) => {
  const token = req.cookies?.refreshToken;
  if (!token) return sendError(res, 'No refresh token', 401);

  const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET + '_refresh');
  const user = await User.findById(decoded.id).select('+refreshToken');

  if (!user || user.refreshToken !== token) {
    return sendError(res, 'Invalid refresh token', 401);
  }

  const newAccessToken = generateAccessToken(user._id);
  const newRefreshToken = generateRefreshToken(user._id);

  await User.findByIdAndUpdate(user._id, { refreshToken: newRefreshToken });
  res.cookie('refreshToken', newRefreshToken, cookieOptions);

  return sendSuccess(res, { token: newAccessToken });
});

// @desc    Logout
// @route   POST /api/auth/logout
// @access  Private
export const logout = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(req.user.id, { refreshToken: null });
  res.clearCookie('refreshToken');
  return sendSuccess(res, null, 200, { message: 'Logged out successfully' });
});

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
export const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  return sendSuccess(res, user);
});

// @desc    Update profile
// @route   PUT /api/auth/me
// @access  Private
export const updateMe = asyncHandler(async (req, res) => {
  const allowedFields = ['name', 'phone', 'organization', 'address'];
  const updates = {};
  allowedFields.forEach(f => { if (req.body[f]) updates[f] = req.body[f]; });

  if (req.file) {
    updates.profileImage = `/uploads/${req.file.filename}`;
  }

  const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true, runValidators: true });
  await ActivityLog.create({ user: req.user.id, action: 'Updated profile' });

  return sendSuccess(res, user);
});

// @desc    Change password
// @route   PUT /api/auth/password
// @access  Private
export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return sendError(res, 'Please provide current and new password', 400);
  }
  if (newPassword.length < 6) {
    return sendError(res, 'New password must be at least 6 characters', 400);
  }

  const user = await User.findById(req.user.id).select('+password');
  const isMatch = await user.matchPassword(currentPassword);
  if (!isMatch) {
    return sendError(res, 'Current password is incorrect', 401);
  }

  user.password = newPassword;
  await user.save();
  await ActivityLog.create({ user: req.user.id, action: 'Changed password' });

  return sendSuccess(res, null, 200, { message: 'Password updated successfully' });
});

