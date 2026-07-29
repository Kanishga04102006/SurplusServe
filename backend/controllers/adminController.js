import User from '../models/User.js';
import FoodDonation from '../models/FoodDonation.js';
import PickupRequest from '../models/PickupRequest.js';
import ActivityLog from '../models/ActivityLog.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess, sendError, sendPaginated } from '../utils/responseHandler.js';
import mongoose from 'mongoose';

// @desc    Get all users (paginated, filterable)
// @route   GET /api/admin/users
// @access  Private/Admin
export const getUsers = asyncHandler(async (req, res) => {
  const { role, isActive, q, page = 1, limit = 15 } = req.query;
  const query = {};

  if (role) query.role = role;
  if (isActive !== undefined) query.isActive = isActive === 'true';
  if (q) query.$or = [
    { name: { $regex: q, $options: 'i' } },
    { email: { $regex: q, $options: 'i' } },
    { organization: { $regex: q, $options: 'i' } }
  ];

  const skip = (Number(page) - 1) * Number(limit);
  const [users, total] = await Promise.all([
    User.find(query).sort('-createdAt').skip(skip).limit(Number(limit)),
    User.countDocuments(query)
  ]);

  return sendPaginated(res, users, total, page, limit);
});

// @desc    Update user (role, active status)
// @route   PUT /api/admin/users/:id
// @access  Private/Admin
export const updateUser = asyncHandler(async (req, res) => {
  const allowed = ['role', 'isActive', 'name', 'phone', 'organization'];
  const updates = {};
  allowed.forEach(f => { if (req.body[f] !== undefined) updates[f] = req.body[f]; });

  const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
  if (!user) return sendError(res, 'User not found', 404);

  await ActivityLog.create({ user: req.user.id, action: `Updated user: ${user.name} (${JSON.stringify(updates)})` });
  return sendSuccess(res, user, 200, { message: 'User updated' });
});

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return sendError(res, 'User not found', 404);
  if (user._id.toString() === req.user.id) return sendError(res, 'Cannot delete yourself', 400);

  await user.deleteOne();
  await ActivityLog.create({ user: req.user.id, action: `Deleted user: ${user.name} <${user.email}>` });
  return sendSuccess(res, null, 200, { message: 'User deleted' });
});

// @desc    Get comprehensive dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getStats = asyncHandler(async (req, res) => {
  const [
    usersCount, providersCount, ngosCount,
    totalDonations, availableCount, reservedCount,
    pickedUpCount, deliveredCount, expiredCount
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: 'Food Provider' }),
    User.countDocuments({ role: 'NGO' }),
    FoodDonation.countDocuments(),
    FoodDonation.countDocuments({ status: 'Available' }),
    FoodDonation.countDocuments({ status: 'Reserved' }),
    FoodDonation.countDocuments({ status: 'Picked Up' }),
    FoodDonation.countDocuments({ status: 'Delivered' }),
    FoodDonation.countDocuments({ status: 'Expired' })
  ]);

  // Monthly donations trend (last 6 months)
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const monthlyTrend = await FoodDonation.aggregate([
    { $match: { createdAt: { $gte: sixMonthsAgo } } },
    { $group: {
        _id: {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' }
        },
        count: { $sum: 1 },
        delivered: { $sum: { $cond: [{ $eq: ['$status', 'Delivered'] }, 1, 0] } }
    }},
    { $sort: { '_id.year': 1, '_id.month': 1 } }
  ]);

  // Category breakdown
  const categoryBreakdown = await FoodDonation.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 8 }
  ]);

  // Status distribution
  const statusDistribution = await FoodDonation.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } }
  ]);

  // Estimated carbon savings (2.5 kg CO2 per kg of food saved = per delivered donation)
  const totalQuantitySaved = await FoodDonation.aggregate([
    { $match: { status: 'Delivered', unit: 'kg' } },
    { $group: { _id: null, total: { $sum: '$quantity' } } }
  ]);
  const carbonSaved = (totalQuantitySaved[0]?.total || 0) * 2.5;

  return sendSuccess(res, {
    usersCount, providersCount, ngosCount,
    totalDonations, availableCount, reservedCount,
    pickedUpCount, deliveredCount, expiredCount,
    carbonSaved: Math.round(carbonSaved),
    successRate: totalDonations > 0 ? Math.round((deliveredCount / totalDonations) * 100) : 0,
    monthlyTrend,
    categoryBreakdown,
    statusDistribution
  });
});

// @desc    Get activity logs
// @route   GET /api/admin/logs
// @access  Private/Admin
export const getLogs = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, userId } = req.query;
  const query = userId ? { user: userId } : {};

  const skip = (Number(page) - 1) * Number(limit);
  const [logs, total] = await Promise.all([
    ActivityLog.find(query).populate('user', 'name role email').sort('-time').skip(skip).limit(Number(limit)),
    ActivityLog.countDocuments(query)
  ]);

  return sendPaginated(res, logs, total, page, limit);
});

// @desc    Get all donations (admin view with all filters)
// @route   GET /api/admin/donations
// @access  Private/Admin
export const getAllDonations = asyncHandler(async (req, res) => {
  const { status, category, page = 1, limit = 15 } = req.query;
  const query = {};
  if (status) query.status = status;
  if (category) query.category = category;

  const skip = (Number(page) - 1) * Number(limit);
  const [donations, total] = await Promise.all([
    FoodDonation.find(query)
      .populate('providerId', 'name organization')
      .populate('assignedNgo', 'name organization')
      .sort('-createdAt')
      .skip(skip)
      .limit(Number(limit))
      .lean({ virtuals: true }),
    FoodDonation.countDocuments(query)
  ]);

  return sendPaginated(res, donations, total, page, limit);
});
