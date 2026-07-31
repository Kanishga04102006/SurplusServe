import mongoose from 'mongoose';
import FoodDonation from '../models/FoodDonation.js';
import ActivityLog from '../models/ActivityLog.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess, sendError, sendPaginated } from '../utils/responseHandler.js';

// @desc    Get all food donations (public, with search/filter/pagination)
// @route   GET /api/food
// @access  Public
export const getFoodDonations = asyncHandler(async (req, res) => {
  const { category, status, location, q, page = 1, limit = 12, sort = '-createdAt' } = req.query;

  const query = {};

  // Full-text search
  if (q) {
    query.$text = { $search: q };
  }

  if (category) query.category = category;
  if (status) {
    query.status = status.includes(',') ? { $in: status.split(',') } : status;
  }
  if (location) query.pickupLocation = { $regex: location, $options: 'i' };

  const skip = (Number(page) - 1) * Number(limit);

  const [donations, total] = await Promise.all([
    FoodDonation.find(query)
      .populate('providerId', 'name organization phone')
      .populate('assignedNgo', 'name organization phone')
      .sort(sort)
      .skip(skip)
      .limit(Number(limit))
      .lean({ virtuals: true }),
    FoodDonation.countDocuments(query)
  ]);

  return sendPaginated(res, donations, total, page, limit);
});

// @desc    Get provider's own donations
// @route   GET /api/food/my
// @access  Private (Food Provider)
export const getMyDonations = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 10 } = req.query;
  const query = { providerId: req.user.id };
  if (status) query.status = status;

  const skip = (Number(page) - 1) * Number(limit);
  const [donations, total] = await Promise.all([
    FoodDonation.find(query)
      .populate('assignedNgo', 'name organization phone')
      .sort('-createdAt')
      .skip(skip)
      .limit(Number(limit))
      .lean({ virtuals: true }),
    FoodDonation.countDocuments(query)
  ]);

  return sendPaginated(res, donations, total, page, limit);
});

// @desc    Get single food donation
// @route   GET /api/food/:id
// @access  Public
export const getFoodDonation = asyncHandler(async (req, res) => {
  const donation = await FoodDonation.findById(req.params.id)
    .populate('providerId', 'name organization phone email address')
    .populate('assignedNgo', 'name organization phone email')
    .populate('statusHistory.changedBy', 'name role')
    .lean({ virtuals: true });

  if (!donation) return sendError(res, 'Food donation not found', 404);
  return sendSuccess(res, donation);
});

// @desc    Create food donation
// @route   POST /api/food
// @access  Private (Food Provider, Admin)
export const createFoodDonation = asyncHandler(async (req, res) => {
  req.body.providerId = req.user.id;

  if (req.file) {
    req.body.foodImage = `/uploads/${req.file.filename}`;
    req.body.images = [{ url: `/uploads/${req.file.filename}`, caption: req.body.foodName }];
  }

  // Handle tags as comma-separated string
  if (req.body.tags && typeof req.body.tags === 'string') {
    req.body.tags = req.body.tags.split(',').map(t => t.trim().toLowerCase()).filter(Boolean);
  }

  // Set initial status history entry
  req.body.statusHistory = [{ status: 'Available', changedBy: req.user.id, note: 'Donation created' }];

  const donation = await FoodDonation.create(req.body);

  await ActivityLog.create({ user: req.user.id, action: `Created food donation: ${donation.foodName}` });

  return sendSuccess(res, donation, 201, { message: 'Donation created successfully' });
});

// @desc    Update food donation
// @route   PUT /api/food/:id
// @access  Private
export const updateFoodDonation = asyncHandler(async (req, res) => {
  let donation = await FoodDonation.findById(req.params.id);
  if (!donation) return sendError(res, 'Food donation not found', 404);

  const isOwner = donation.providerId.toString() === req.user.id;
  if (!isOwner && req.user.role !== 'Admin') {
    return sendError(res, 'Not authorized to update this donation', 403);
  }

  if (req.file) {
    req.body.foodImage = `/uploads/${req.file.filename}`;
  }

  // Track status change
  if (req.body.status && req.body.status !== donation.status) {
    const historyEntry = {
      status: req.body.status,
      changedBy: req.user.id,
      note: req.body.statusNote || `Status changed to ${req.body.status}`
    };
    req.body.statusHistory = [...(donation.statusHistory || []), historyEntry];
  }

  donation = await FoodDonation.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    .lean({ virtuals: true });

  await ActivityLog.create({ user: req.user.id, action: `Updated food donation: ${donation.foodName}` });

  return sendSuccess(res, donation, 200, { message: 'Donation updated' });
});

// @desc    Delete food donation
// @route   DELETE /api/food/:id
// @access  Private
export const deleteFoodDonation = asyncHandler(async (req, res) => {
  const donation = await FoodDonation.findById(req.params.id);
  if (!donation) return sendError(res, 'Food donation not found', 404);

  const isOwner = donation.providerId.toString() === req.user.id;
  if (!isOwner && req.user.role !== 'Admin') {
    return sendError(res, 'Not authorized to delete this donation', 403);
  }

  const foodName = donation.foodName;
  await donation.deleteOne();
  await ActivityLog.create({ user: req.user.id, action: `Deleted food donation: ${foodName}` });

  return sendSuccess(res, null, 200, { message: 'Donation deleted successfully' });
});

// @desc    Get provider stats
// @route   GET /api/food/stats
// @access  Private (Food Provider)
export const getProviderStats = asyncHandler(async (req, res) => {
  const providerId = req.user.id;
  const stats = await FoodDonation.aggregate([
    { $match: { providerId: new mongoose.Types.ObjectId(providerId) } },
    { $group: { _id: '$status', count: { $sum: 1 } } }
  ]);

  const result = { total: 0, Available: 0, Reserved: 0, 'Picked Up': 0, Delivered: 0, Expired: 0, Cancelled: 0 };
  stats.forEach(s => {
    result[s._id] = s.count;
    result.total += s.count;
  });

  return sendSuccess(res, result);
});
